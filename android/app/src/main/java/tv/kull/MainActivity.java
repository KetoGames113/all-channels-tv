package tv.kull;
import android.app.Activity;import android.content.Intent;import android.net.Uri;import android.os.Bundle;import android.os.Build;import android.webkit.*;import java.io.*;
public class MainActivity extends Activity{
 WebView w;
 ValueCallback<Uri[]> picked;
 final String key=java.util.UUID.randomUUID().toString();
 @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(128);w=new WebView(this);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowUniversalAccessFromFileURLs(true);s.setMediaPlaybackRequiresUserGesture(false);s.setMixedContentMode(0);
  w.addJavascriptInterface(this,"App");w.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,String u){return !u.startsWith("file:");}
   @Override public void onPageFinished(WebView v,String u){if(u.startsWith("file:"))v.evaluateJavascript("window.KEY='"+key+"'",null);}});
  w.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams params){if(picked!=null)picked.onReceiveValue(null);picked=cb;
    try{startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),1);return true;}catch(android.content.ActivityNotFoundException e){picked=null;android.widget.Toast.makeText(MainActivity.this,"ماكو تطبيق ملفات بهذا الجهاز",1).show();return false;}}});
  w.setVerticalScrollBarEnabled(false);w.setHorizontalScrollBarEnabled(false);setContentView(w);start();w.requestFocus();}
 void start(){android.content.SharedPreferences p=getPreferences(0);int code=0,t=p.getInt("t",0);try{code=getPackageManager().getPackageInfo(getPackageName(),0).versionCode;}catch(Exception e){}
  File f=new File(getFilesDir(),"web/index.html");boolean use=p.getInt("v",0)>code&&t<2&&f.exists();if(use)p.edit().putInt("t",t+1).apply();
  w.getSettings().setCacheMode(WebSettings.LOAD_NO_CACHE);w.clearCache(true);
  w.loadUrl(use?"file://"+f.getPath():"file:///android_asset/index.html");}
 boolean safe(String n){return n.matches("[a-z.]+\\.(js|css|html)");}
 void write(File f,InputStream in)throws IOException{try(OutputStream o=new FileOutputStream(f)){byte[] b=new byte[8192];int n;while((n=in.read(b))>0)o.write(b,0,n);}in.close();}
 @JavascriptInterface public void update(String n,String text,String k){if(!key.equals(k))return;try{File d=new File(getFilesDir(),"next");d.mkdirs();if(safe(n))write(new File(d,n),new ByteArrayInputStream(text.getBytes("UTF-8")));}catch(IOException e){}}
 @JavascriptInterface public void apply(int v,String k){if(!key.equals(k))return;try{File d=new File(getFilesDir(),"next"),old=new File(getFilesDir(),"web");
  for(String n:getAssets().list(""))if(safe(n)&&!new File(d,n).exists())write(new File(d,n),getAssets().open(n));
  File[] l=old.listFiles();if(l!=null)for(File x:l)x.delete();old.delete();if(!d.renameTo(old))return;
  getPreferences(0).edit().putInt("v",v).putInt("t",0).apply();runOnUiThread(this::start);}catch(IOException e){}}
 @Override protected void onActivityResult(int req,int res,Intent d){super.onActivityResult(req,res,d);if(req!=1||picked==null)return;picked.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res,d));picked=null;}
 @JavascriptInterface public boolean files(){return true;}
 @JavascriptInterface public void ok(){getPreferences(0).edit().putInt("t",0).apply();}
 @JavascriptInterface public void pip(){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=26&&getPackageManager().hasSystemFeature("android.software.picture_in_picture"))enterPictureInPictureMode();});}
 @JavascriptInterface public void rotate(){runOnUiThread(()->setRequestedOrientation(getResources().getConfiguration().orientation==2?1:0));}
 @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f)getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onBackPressed(){w.evaluateJavascript("window.goBack&&goBack()",r->{if(!"true".equals(r))finish();});}
}
