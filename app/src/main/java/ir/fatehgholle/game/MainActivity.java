package ir.fatehgholle.game;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private static final int PICK = 7;
    private WebView web;
    private final RelayServer relay = new RelayServer();
    private ValueCallback<Uri[]> files;
    private volatile String scan = "";

    /** what the game page may ask the phone to do */
    public class Bridge {
        @JavascriptInterface public String host(String name) {
            try { relay.start(name, RelayServer.PORT); return ""; } catch (Exception e) { return String.valueOf(e.getMessage()); }
        }
        @JavascriptInterface public void stopHost() { relay.stop(); }
        @JavascriptInterface public String ips() {
            StringBuilder b = new StringBuilder("[");
            for (String ip : RelayServer.addresses()) b.append(b.length() > 1 ? "," : "").append('"').append(ip).append('"');
            return b.append(']').toString();
        }
        @JavascriptInterface public void scan() {
            scan = "";
            new Thread(new Runnable() { public void run() { scan = RelayServer.scan(RelayServer.PORT); } }).start();
        }
        @JavascriptInterface public String scanResult() { return scan; }
    }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // saved progress
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result, FileChooserParams params) {
                if (files != null) files.onReceiveValue(null);
                files = result;
                Intent pick = new Intent(Intent.ACTION_GET_CONTENT);
                pick.addCategory(Intent.CATEGORY_OPENABLE);
                pick.setType("audio/*");
                pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(Intent.createChooser(pick, "انتخاب آهنگ"), PICK); }
                catch (Exception e) { files = null; return false; }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != PICK || files == null) return;
        Uri[] out = null;
        if (result == RESULT_OK && data != null) {
            ClipData many = data.getClipData();
            if (many != null) {
                out = new Uri[many.getItemCount()];
                for (int i = 0; i < out.length; i++) out[i] = many.getItemAt(i).getUri();
            } else if (data.getData() != null) out = new Uri[]{ data.getData() };
        }
        files.onReceiveValue(out);
        files = null;
    }

    @Override
    protected void onDestroy() { relay.stop(); super.onDestroy(); }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); web.pauseTimers(); }

    @Override
    protected void onResume() { super.onResume(); web.resumeTimers(); web.onResume(); }
}
