package ir.fatehgholle.game;

import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.*;

/** A tiny WebSocket relay for up to four players on one Wi-Fi or hotspot. Plain Java, no libraries. */
public class RelayServer {
    public static final int PORT = 47111, MAX = 4, LIMIT = 8192;
    private ServerSocket server;
    private final Client[] slots = new Client[MAX];
    private volatile boolean running;
    private String room = "";

    private static final class Client {
        Socket sock; OutputStream out; int id;
        final BlockingQueue<byte[]> queue = new ArrayBlockingQueue<>(64);
    }

    public synchronized void start(String name, int port) throws IOException {
        stop();
        room = clean(name);
        server = new ServerSocket();
        server.setReuseAddress(true);
        server.bind(new InetSocketAddress(port));
        running = true;
        final ServerSocket s = server;
        thread(new Runnable() { public void run() {
            while (running && !s.isClosed()) {
                try {
                    final Socket c = s.accept();
                    thread(new Runnable() { public void run() { serve(c); } });
                } catch (IOException e) { break; }
            }
        }});
    }

    public synchronized void stop() {
        running = false;
        if (server != null) try { server.close(); } catch (IOException ignored) { }
        server = null;
        for (int i = 0; i < MAX; i++) if (slots[i] != null) { close(slots[i].sock); slots[i] = null; }
    }

    private static void thread(Runnable r) { Thread t = new Thread(r); t.setDaemon(true); t.start(); }
    private static void close(Socket s) { try { s.close(); } catch (IOException ignored) { } }

    private static String clean(String s) {
        StringBuilder b = new StringBuilder();
        for (int i = 0; s != null && i < s.length() && b.length() < 24; i++) {
            char c = s.charAt(i);
            if (c >= ' ' && c != '"' && c != '\\' && c != '<' && c != '>') b.append(c);
        }
        return b.toString();
    }

    private synchronized int count() { int n = 0; for (Client c : slots) if (c != null) n++; return n; }

    private static String line(InputStream in) throws IOException {
        StringBuilder b = new StringBuilder();
        int c;
        while ((c = in.read()) != -1 && c != '\n') { if (c != '\r') b.append((char) c); if (b.length() > 2000) throw new IOException("long header"); }
        if (c == -1) throw new EOFException();
        return b.toString();
    }

    private void serve(Socket sock) {
        Client me = null;
        try {
            sock.setSoTimeout(5000);
            sock.setTcpNoDelay(true);
            InputStream in = new BufferedInputStream(sock.getInputStream());
            OutputStream out = sock.getOutputStream();
            String first = line(in), key = null, h;
            int headers = 0;
            while (!(h = line(in)).isEmpty()) {
                if (++headers > 60) return;
                if (h.toLowerCase(Locale.ROOT).startsWith("sec-websocket-key:")) key = h.substring(18).trim();
            }
            if (key == null) {                       // room discovery: a plain GET /info
                byte[] body = ("{\"game\":\"fateh\",\"room\":\"" + room + "\",\"players\":" + count() + ",\"max\":" + MAX + "}").getBytes("UTF-8");
                out.write(("HTTP/1.1 200 OK\r\nContent-Type: application/json; charset=utf-8\r\nAccess-Control-Allow-Origin: *\r\nContent-Length: " + body.length + "\r\nConnection: close\r\n\r\n").getBytes("US-ASCII"));
                out.write(body);
                out.flush();
                return;
            }
            byte[] sha = MessageDigest.getInstance("SHA-1").digest((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes("US-ASCII"));
            out.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + base64(sha) + "\r\n\r\n").getBytes("US-ASCII"));
            out.flush();

            me = new Client();
            me.sock = sock;
            me.out = out;
            synchronized (this) {
                for (int i = 0; i < MAX && me.id == 0; i++) if (slots[i] == null) { slots[i] = me; me.id = i + 1; }
            }
            if (me.id == 0) { out.write(frame(1, "{\"t\":\"full\"}".getBytes("UTF-8"))); out.flush(); me = null; return; }
            writer(me);
            synchronized (this) {
                StringBuilder peers = new StringBuilder();
                for (Client c : slots) if (c != null && c != me) peers.append(peers.length() > 0 ? "," : "").append(c.id);
                send(me, "{\"t\":\"welcome\",\"id\":" + me.id + ",\"room\":\"" + room + "\",\"peers\":[" + peers + "]}");
                others(me, "{\"t\":\"join\",\"id\":" + me.id + "}");
            }
            sock.setSoTimeout(12000);                // the writer pings every 4 s, so silence means gone
            read(me, in);
        } catch (Exception ignored) {
        } finally {
            if (me != null) synchronized (this) {
                if (slots[me.id - 1] == me) { slots[me.id - 1] = null; others(me, "{\"t\":\"leave\",\"id\":" + me.id + "}"); }
            }
            close(sock);
        }
    }

    private void writer(final Client c) {
        thread(new Runnable() { public void run() {
            long ping = System.currentTimeMillis();
            try {
                while (!c.sock.isClosed()) {
                    byte[] f = c.queue.poll(500, TimeUnit.MILLISECONDS);
                    if (f != null) c.out.write(f);
                    if (System.currentTimeMillis() - ping > 4000) { c.out.write(frame(9, new byte[0])); ping = System.currentTimeMillis(); }
                    c.out.flush();
                }
            } catch (Exception e) { close(c.sock); }
        }});
    }

    private void read(Client me, InputStream raw) throws IOException {
        DataInputStream in = new DataInputStream(raw);
        ByteArrayOutputStream whole = new ByteArrayOutputStream();
        while (running) {
            int a = in.readUnsignedByte(), b = in.readUnsignedByte();
            long len = b & 127;
            if (len == 126) len = in.readUnsignedShort(); else if (len == 127) len = in.readLong();
            if ((b & 128) == 0 || len < 0 || len > LIMIT) return;
            byte[] mask = new byte[4], data = new byte[(int) len];
            in.readFully(mask);
            in.readFully(data);
            for (int i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
            int op = a & 15;
            if (op == 8) return;
            if (op == 9) { me.queue.offer(frame(10, data)); continue; }
            if (op != 1 && op != 0) continue;
            whole.write(data);
            if (whole.size() > LIMIT) return;
            if ((a & 128) == 0) continue;
            String text = whole.toString("UTF-8");
            whole.reset();
            synchronized (this) { others(me, "{\"t\":\"m\",\"id\":" + me.id + ",\"d\":" + text + "}"); }
        }
    }

    private void others(Client from, String text) { for (Client c : slots) if (c != null && c != from) send(c, text); }

    private void send(Client c, String text) {
        try {
            byte[] f = frame(1, text.getBytes("UTF-8"));
            if (!c.queue.offer(f)) { c.queue.poll(); c.queue.offer(f); }   // a slow phone loses old positions, not the game
        } catch (IOException ignored) { }
    }

    private static byte[] frame(int op, byte[] d) {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        o.write(128 | op);
        if (d.length < 126) o.write(d.length);
        else if (d.length < 65536) { o.write(126); o.write(d.length >> 8); o.write(d.length & 255); }
        else { o.write(127); for (int i = 7; i >= 0; i--) o.write((int) (((long) d.length >> (8 * i)) & 255)); }
        o.write(d, 0, d.length);
        return o.toByteArray();
    }

    private static String base64(byte[] d) {
        String t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < d.length; i += 3) {
            int n = (d[i] & 255) << 16 | (i + 1 < d.length ? (d[i + 1] & 255) << 8 : 0) | (i + 2 < d.length ? d[i + 2] & 255 : 0);
            b.append(t.charAt(n >> 18)).append(t.charAt(n >> 12 & 63)).append(i + 1 < d.length ? t.charAt(n >> 6 & 63) : '=').append(i + 2 < d.length ? t.charAt(n & 63) : '=');
        }
        return b.toString();
    }

    /** every IPv4 address this device has on a local network */
    public static List<String> addresses() {
        List<String> out = new ArrayList<>();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!n.isUp() || n.isLoopback()) continue;
                String name = n.getName();
                if (name.startsWith("rmnet") || name.startsWith("ccmni") || name.startsWith("tun")) continue;  // mobile data, VPN
                for (InetAddress a : Collections.list(n.getInetAddresses()))
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) out.add(a.getHostAddress());
            }
        } catch (SocketException ignored) { }
        return out;
    }

    /** looks for rooms on the same /24 networks; returns a JSON array */
    public static String scan(int port) {
        final List<String> found = Collections.synchronizedList(new ArrayList<String>());
        ExecutorService pool = Executors.newFixedThreadPool(48);
        for (String mine : addresses()) {
            String base = mine.substring(0, mine.lastIndexOf('.') + 1);
            for (int i = 1; i < 255; i++) {
                final String ip = base + i;
                final int p = port;
                if (!ip.equals(mine)) pool.execute(new Runnable() { public void run() { probe(ip, p, found); } });
            }
        }
        pool.shutdown();
        try { pool.awaitTermination(12, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
        pool.shutdownNow();
        synchronized (found) {
            StringBuilder b = new StringBuilder("[");
            for (String f : found) b.append(b.length() > 1 ? "," : "").append(f);
            return b.append(']').toString();
        }
    }

    static void probe(String ip, int port, List<String> found) {
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress(ip, port), 450);
            s.setSoTimeout(1500);
            s.getOutputStream().write("GET /info HTTP/1.1\r\nHost: x\r\n\r\n".getBytes("US-ASCII"));
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] buf = new byte[512];
            int n;
            while (o.size() < 1500 && (n = s.getInputStream().read(buf)) > 0) o.write(buf, 0, n);
            String r = o.toString("UTF-8");
            int at = r.indexOf("{\"game\":\"fateh\"");
            if (at >= 0 && r.endsWith("}")) found.add("{\"ip\":\"" + ip + "\",\"info\":" + r.substring(at) + "}");
        } catch (IOException ignored) { }
    }

    /** desktop test entry point */
    public static void main(String[] a) throws Exception {
        new RelayServer().start(a.length > 1 ? a[1] : "test", a.length > 0 ? Integer.parseInt(a[0]) : PORT);
        Thread.sleep(Long.MAX_VALUE);
    }
}
