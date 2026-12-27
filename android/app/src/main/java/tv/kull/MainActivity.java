package tv.kull;
import android.app.Activity;import android.os.Bundle;import android.webkit.*;
public class MainActivity extends Activity{
 WebView w;
 @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(128);w=new WebView(this);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowUniversalAccessFromFileURLs(true);s.setMediaPlaybackRequiresUserGesture(false);
  if(android.os.Build.VERSION.SDK_INT>=21)s.setMixedContentMode(0);
  w.setWebChromeClient(new WebChromeClient());setContentView(w);w.loadUrl("file:///android_asset/index.html");w.requestFocus();}
 @Override public void onBackPressed(){w.evaluateJavascript("window.goBack&&goBack()",r->{if(!"true".equals(r))finish();});}
}
