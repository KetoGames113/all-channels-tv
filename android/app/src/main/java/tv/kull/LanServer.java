package tv.kull;
import java.io.*;import java.net.*;import java.util.*;import java.util.zip.GZIPOutputStream;
/* خادم مشاركة مؤقت على الشبكة المحلية: /ping للاكتشاف و /list?code=XXXX لملف M3U مضغوط */
class LanServer{
 static final int PORT=8766;
 private ServerSocket server;private int wrong;
 private ByteArrayOutputStream buf;private Writer zip;
 /* الملف يوصل على دفعات وينضغط أول بأول حتى ما تمتلي الذاكرة */
 synchronized void begin()throws IOException{stop();buf=new ByteArrayOutputStream();zip=new OutputStreamWriter(new GZIPOutputStream(buf),"UTF-8");}
 synchronized void add(String chunk)throws IOException{zip.write(chunk);}
 synchronized void start(String code)throws IOException{
  zip.close();final byte[] body=buf.toByteArray();buf=null;zip=null;final String want="GET /list?code="+code+" ";wrong=0;
  final ServerSocket s=new ServerSocket();s.setReuseAddress(true);s.bind(new InetSocketAddress(PORT));server=s;
  new Thread(()->{while(!s.isClosed()){try{final Socket c=s.accept();new Thread(()->serve(c,want,body)).start();}catch(IOException e){}}}).start();}
 synchronized void stop(){if(server!=null){try{server.close();}catch(IOException e){}server=null;}}
 private void serve(Socket c,String want,byte[] body){try(Socket k=c){k.setSoTimeout(5000);
  String line=new BufferedReader(new InputStreamReader(k.getInputStream(),"ISO-8859-1")).readLine();if(line==null)return;
  OutputStream o=k.getOutputStream();
  if(line.startsWith("GET /ping "))send(o,"200 OK","",("all-channels").getBytes("UTF-8"));
  else if(line.startsWith(want))send(o,"200 OK","Content-Encoding: gzip\r\n",body);
  else{if(line.startsWith("GET /list?")){synchronized(this){if(++wrong>=10)stop();}}send(o,"403 Forbidden","",new byte[0]);}
 }catch(IOException e){}}
 private static void send(OutputStream o,String status,String extra,byte[] body)throws IOException{
  o.write(("HTTP/1.1 "+status+"\r\nContent-Type: text/plain; charset=utf-8\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-store\r\n"+extra+"Content-Length: "+body.length+"\r\nConnection: close\r\n\r\n").getBytes("ISO-8859-1"));o.write(body);o.flush();}
 static List<String> ips(){List<String> r=new ArrayList<>();try{for(NetworkInterface n:Collections.list(NetworkInterface.getNetworkInterfaces())){if(!n.isUp()||n.isLoopback())continue;
   for(InetAddress a:Collections.list(n.getInetAddresses()))if(a instanceof Inet4Address&&a.isSiteLocalAddress())r.add(a.getHostAddress());}}catch(SocketException e){}return r;}
}
