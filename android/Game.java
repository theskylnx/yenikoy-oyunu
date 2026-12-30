package com.theskylnx.yenikoy;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;

public class Game extends Activity {
    private static final String PAGE="https://appassets.androidplatform.net/index.html";
    private WebView game;
    private ValueCallback<Uri[]> picker;
    private String output;
    private volatile boolean landscapeLocked;

    private void message(String s) { Toast.makeText(this,s,Toast.LENGTH_LONG).show(); }
    private boolean local(String s) { return PAGE.equals(s) || (PAGE+"?mode=2d").equals(s); }

    public class Backup {
        @JavascriptInterface public boolean isLandscapeLocked() { return landscapeLocked; }
        @JavascriptInterface public void landscape(boolean enabled) {
            runOnUiThread(()->{
                if (!local(game.getUrl())) return;
                landscapeLocked=enabled;
                setRequestedOrientation(enabled
                    ? android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                    : android.content.pm.ActivityInfo.SCREEN_ORIENTATION_FULL_USER);
            });
        }
        @JavascriptInterface public void save(String json) {
            if (json==null || json.length()>262144) return;
            runOnUiThread(()->{
                if (output!=null || !local(game.getUrl())) return;
                output=json;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
                        .putExtra(Intent.EXTRA_TITLE,"Yenikoy-"+System.currentTimeMillis()+".json"),1);
                } catch (Exception e) { output=null; message("Dosya yöneticisi açılamadı."); }
            });
        }
    }
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        game=new WebView(this);
        setContentView(game);
        game.setBackgroundColor(0xff134343);
        WebSettings settings=game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        game.addJavascriptInterface(new Backup(),"YenikoyAndroid");
        game.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest r) {
                if(local(r.getUrl().toString())) return false;
                message("Dış bağlantılar çevrimdışı sürümde kapalı.");
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest r) {
                if(r.isForMainFrame() && local(r.getUrl().toString())) {
                    try {return new WebResourceResponse("text/html","UTF-8",getAssets().open("index.html"));}
                    catch(IOException ignored) {}
                }
                return new WebResourceResponse("text/plain","UTF-8",null);
            }
            @Override public void onPageFinished(WebView v,String url) {
                if(local(url))getPreferences(0).edit().putString("last",url).apply();
            }
        });
        game.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams params) {
                if(picker!=null) picker.onReceiveValue(null);
                picker=cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),2);
                    return true;
                } catch(Exception e) {picker=null;return false;}
            }
        });
        String last=getPreferences(0).getString("last",PAGE);
        game.loadUrl(local(last)?last:PAGE);
    }
    @Override public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if(focus)getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
    @Override protected void onActivityResult(int id,int result,Intent intent) {
        super.onActivityResult(id,result,intent);
        Uri uri=result==RESULT_OK && intent!=null?intent.getData():null;
        if(uri!=null && !"content".equals(uri.getScheme())) uri=null;
        if(id==2 && picker!=null) {
            picker.onReceiveValue(uri==null?null:new Uri[]{uri});picker=null;
        }
        if(id==1 && output!=null) {
            if(uri!=null)try(OutputStream stream=getContentResolver().openOutputStream(uri,"wt")) {
                stream.write(output.getBytes(StandardCharsets.UTF_8));
                message("Çiftlik yedeklendi.");
            } catch(Exception e) {message("Yedek kaydedilemedi.");}
            output=null;
        }
    }
    @Override public void onBackPressed() {
        game.evaluateJavascript("document.querySelector('#intro:not([hidden])') && document.querySelector('#overlay[hidden]') ? true : (window.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape'})),false)",
            result->{if("true".equals(result))finish();});
    }
    @Override protected void onPause(){game.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();game.onResume();}
    @Override protected void onDestroy(){game.destroy();super.onDestroy();}
}
