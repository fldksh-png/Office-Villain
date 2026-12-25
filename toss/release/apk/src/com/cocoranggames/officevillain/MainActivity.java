package com.cocoranggames.officevillain;
import android.app.Activity;import android.os.Bundle;import android.webkit.WebView;import android.webkit.WebSettings;import android.webkit.WebViewClient;
public class MainActivity extends Activity {
  private WebView w;
  @Override protected void onCreate(Bundle b){super.onCreate(b);w=new WebView(this);WebSettings s=w.getSettings();
    s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccessFromFileURLs(true);w.setWebViewClient(new WebViewClient());setContentView(w);w.loadUrl("file:///android_asset/www/index.html");}
  @Override protected void onPause(){super.onPause();if(w!=null)w.onPause();}
  @Override protected void onResume(){super.onResume();if(w!=null)w.onResume();}
  @Override public void onBackPressed(){if(w!=null&&w.canGoBack())w.goBack();else super.onBackPressed();}
}
