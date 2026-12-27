package tv.kull;
import android.app.Activity;import android.os.Bundle;import android.os.Build;import android.webkit.*;
public class MainActivity extends Activity{
 WebView w;
 @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(128);w=new WebView(this);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowUniversalAccessFromFileURLs(true);s.setMediaPlaybackRequiresUserGesture(false);s.setMixedContentMode(0);
  w.addJavascriptInterface(this,"App");setContentView(w);w.loadUrl("file:///android_asset/index.html");w.requestFocus();}
 @JavascriptInterface public void pip(){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=26&&getPackageManager().hasSystemFeature("android.software.picture_in_picture"))enterPictureInPictureMode();});}
 @JavascriptInterface public void rotate(){runOnUiThread(()->setRequestedOrientation(getResources().getConfiguration().orientation==2?1:0));}
 @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f)getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onBackPressed(){w.evaluateJavascript("window.goBack&&goBack()",r->{if(!"true".equals(r))finish();});}
}
