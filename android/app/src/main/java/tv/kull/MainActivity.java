package tv.kull;
import android.app.Activity;import android.content.Intent;import android.net.Uri;import android.app.PendingIntent;import android.content.*;import android.content.pm.PackageInstaller;import java.net.*;import android.os.Bundle;import android.os.Build;import android.webkit.*;import java.io.*;
public class MainActivity extends Activity{
 WebView w;
 ValueCallback<Uri[]> picked;
 volatile boolean installing;
 final BroadcastReceiver installed=new BroadcastReceiver(){@Override public void onReceive(Context c,Intent i){int st=i.getIntExtra(PackageInstaller.EXTRA_STATUS,-99);
  if(st==PackageInstaller.STATUS_PENDING_USER_ACTION)startActivity((Intent)i.getParcelableExtra(Intent.EXTRA_INTENT));
  else if(st!=PackageInstaller.STATUS_SUCCESS)say("ما اكتمل تثبيت التحديث");}};
 void say(String m){runOnUiThread(()->w.evaluateJavascript("window.apkStatus&&apkStatus('"+m+"')",null));}
 @JavascriptInterface public int apkVersion(){try{return getPackageManager().getPackageInfo(getPackageName(),0).versionCode;}catch(Exception e){return 0;}}
 /* يقبل فقط ملف APK من مستودع التنزيل الرسمي، وأندرويد يرفض أي توقيع مختلف */
 @JavascriptInterface public void installApk(String url,String k){
  if(!key.equals(k)||installing||!url.startsWith("https://raw.githubusercontent.com/KetoGames113/all-channels-tv-download/")||url.contains(".."))return;installing=true;
  new Thread(()->{PackageInstaller pi=getPackageManager().getPackageInstaller();int id=-1;
   try{HttpURLConnection c=(HttpURLConnection)new URL(url).openConnection();c.setConnectTimeout(15000);c.setReadTimeout(30000);
    if(c.getResponseCode()!=200)throw new IOException();long total=c.getContentLength(),done=0;int last=-1;
    PackageInstaller.SessionParams sp=new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);sp.setAppPackageName(getPackageName());
    id=pi.createSession(sp);
    try(PackageInstaller.Session s=pi.openSession(id)){
     try(InputStream in=c.getInputStream();OutputStream o=s.openWrite("apk",0,-1)){byte[] b=new byte[65536];int n;
      while((n=in.read(b))>0){o.write(b,0,n);done+=n;if(total>0){int p=(int)(done*100/total);if(p!=last){last=p;say("جاري تنزيل التحديث "+p+"%");}}}
      if(total>0&&done!=total)throw new IOException();s.fsync(o);}
     s.commit(PendingIntent.getBroadcast(this,id,new Intent("tv.kull.I."+key).setPackage(getPackageName()),Build.VERSION.SDK_INT>=31?PendingIntent.FLAG_MUTABLE:0).getIntentSender());}
   }catch(Exception e){if(id>=0)try{pi.abandonSession(id);}catch(Exception x){}say("تعذر تنزيل التحديث");}
   installing=false;}).start();}
 @Override public void onDestroy(){lan.stop();unregisterReceiver(installed);super.onDestroy();}
 final String key=java.util.UUID.randomUUID().toString();
 @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(128);
  IntentFilter fi=new IntentFilter("tv.kull.I."+key);if(Build.VERSION.SDK_INT>=33)registerReceiver(installed,fi,Context.RECEIVER_NOT_EXPORTED);else registerReceiver(installed,fi);
  w=new WebView(this);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowUniversalAccessFromFileURLs(true);s.setMediaPlaybackRequiresUserGesture(false);s.setMixedContentMode(0);
  w.addJavascriptInterface(this,"App");w.setWebViewClient(new WebViewClient(){
   @Override public boolean onRenderProcessGone(WebView v,android.webkit.RenderProcessGoneDetail d){recreate();return true;}
   @Override public boolean shouldOverrideUrlLoading(WebView v,String u){return !u.startsWith("file:");}
   @Override public void onPageCommitVisible(WebView v,String u){if(u.startsWith("file:"))v.evaluateJavascript("window.KEY='"+key+"'",null);}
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
 /* يحفظ نسخة M3U على دفعات حتى ما تمتلي الذاكرة: في التنزيلات على أندرويد 10+، وإلا في مجلد التطبيق */
 private OutputStream out;
 @JavascriptInterface public String exportStart(String k){if(!key.equals(k))return "";try{if(out!=null)out.close();
  if(Build.VERSION.SDK_INT>=29){ContentValues v=new ContentValues();v.put("_display_name","all-channels.m3u");v.put("mime_type","audio/x-mpegurl");
   Uri u=getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI,v);out=getContentResolver().openOutputStream(u);return "Download";}
  File f=new File(getExternalFilesDir(null),"all-channels.m3u");out=new FileOutputStream(f);return f.getPath();}catch(Throwable e){out=null;return "";}}
 @JavascriptInterface public String exportZipStart(String k){if(!key.equals(k))return "";try{if(out!=null)out.close();OutputStream raw;String where="Download";
  if(Build.VERSION.SDK_INT>=29){ContentValues v=new ContentValues();v.put("_display_name","all-channels.zip");v.put("mime_type","application/zip");
   raw=getContentResolver().openOutputStream(getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI,v));}
  else{File f=new File(getExternalFilesDir(null),"all-channels.zip");raw=new FileOutputStream(f);where=f.getPath();}
  java.util.zip.ZipOutputStream z=new java.util.zip.ZipOutputStream(raw);z.putNextEntry(new java.util.zip.ZipEntry("all-channels.m3u"));out=z;return where;}catch(Throwable e){out=null;return "";}}
 @JavascriptInterface public boolean exportWrite(String text,String k){if(!key.equals(k)||out==null)return false;try{out.write(text.getBytes("UTF-8"));return true;}catch(Throwable e){return false;}}
 @JavascriptInterface public boolean exportEnd(String k){if(!key.equals(k)||out==null)return false;try{out.close();return true;}catch(Throwable e){return false;}finally{out=null;}}
 final LanServer lan=new LanServer();
 /* ترجع نص فاضي عند النجاح، وإلا سبب الخطأ */
 @JavascriptInterface public String shareBegin(String k){if(!key.equals(k))return "key";try{lan.begin();return "";}catch(Throwable e){return e.toString();}}
 @JavascriptInterface public String shareAdd(String text,String k){if(!key.equals(k))return "key";try{lan.add(text);return "";}catch(Throwable e){return e.toString();}}
 @JavascriptInterface public String shareServe(String code,String k){if(!key.equals(k))return "key";try{if(!code.matches("\\d{4}"))return "code";lan.start(code);return "";}catch(Throwable e){return e.toString();}}
 @JavascriptInterface public void shareStop(String k){if(key.equals(k))lan.stop();}
 @JavascriptInterface public String localIps(String k){if(!key.equals(k))return "[]";StringBuilder b=new StringBuilder("[");for(String a:LanServer.ips()){if(b.length()>1)b.append(',');b.append('"').append(a).append('"');}return b.append(']').toString();}
 @JavascriptInterface public boolean isTv(){return(getResources().getConfiguration().uiMode&15)==4||getPackageManager().hasSystemFeature("android.software.leanback");}
 /* أزرار الريموت اللي ما توصل للصفحة لوحدها */
 @Override public boolean dispatchKeyEvent(android.view.KeyEvent e){String k=null;switch(e.getKeyCode()){case 166:k="chup";break;case 167:k="chdown";break;case 172:k="guide";break;case 165:k="info";break;case 82:k="menu";break;case 229:k="last";break;case 183:k="red";break;}
  if(k==null)return super.dispatchKeyEvent(e);if(e.getAction()==android.view.KeyEvent.ACTION_DOWN&&e.getRepeatCount()==0)w.evaluateJavascript("window.tvKey&&tvKey('"+k+"')",null);return true;}
 @JavascriptInterface public void ok(){getPreferences(0).edit().putInt("t",0).apply();}
 @JavascriptInterface public void pip(){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=26&&getPackageManager().hasSystemFeature("android.software.picture_in_picture"))enterPictureInPictureMode();});}
 @JavascriptInterface public void rotate(){runOnUiThread(()->setRequestedOrientation(getResources().getConfiguration().orientation==2?7:6));}
@JavascriptInterface public void unrotate(){runOnUiThread(()->setRequestedOrientation(-1));}
 @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f)getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onBackPressed(){w.evaluateJavascript("window.goBack&&goBack()",r->{if(!"true".equals(r))finish();});}
}
