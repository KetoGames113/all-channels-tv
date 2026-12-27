const {app,BrowserWindow,ipcMain}=require('electron'),path=require('path'),fs=require('fs');
app.whenReady().then(()=>{const base=path.join(__dirname,'web'),U=app.getPath('userData'),cur=path.join(U,'web'),next=path.join(U,'next'),flag=path.join(U,'pending');
 const ver=d=>{try{return+fs.readFileSync(path.join(d,'ver.js'),'utf8').split('=')[1]}catch(e){return 0}},safe=n=>/^[a-z.]+\.(js|css|html)$/.test(n);
 const w=new BrowserWindow({width:1200,height:800,autoHideMenuBar:true,backgroundColor:'#0c1220',webPreferences:{webSecurity:false,preload:path.join(__dirname,'preload.js')}});
 const start=()=>{const use=ver(cur)>ver(base)&&!fs.existsSync(flag);if(use)fs.writeFileSync(flag,'1');w.loadFile(path.join(use?cur:base,'index.html'))};
 ipcMain.on('u',(e,n,t)=>{fs.mkdirSync(next,{recursive:true});if(safe(n))fs.writeFileSync(path.join(next,n),t);e.returnValue=1});
 ipcMain.on('a',()=>{fs.mkdirSync(path.join(next,'flags'),{recursive:true});for(const n of fs.readdirSync(path.join(base,'flags')))fs.writeFileSync(path.join(next,'flags',n),fs.readFileSync(path.join(base,'flags',n)));for(const n of fs.readdirSync(base))if(safe(n)&&!fs.existsSync(path.join(next,n)))fs.writeFileSync(path.join(next,n),fs.readFileSync(path.join(base,n)));fs.rmSync(cur,{recursive:true,force:true});fs.rmSync(flag,{force:true});fs.renameSync(next,cur);start()});
 ipcMain.on('ok',()=>fs.rmSync(flag,{force:true}));start()});
app.on('window-all-closed',()=>app.quit());
