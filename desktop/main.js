const {app,BrowserWindow}=require('electron'),path=require('path');
app.whenReady().then(()=>{new BrowserWindow({width:1200,height:800,autoHideMenuBar:true,backgroundColor:'#14122b',webPreferences:{webSecurity:false}}).loadFile(path.join(__dirname,'web/index.html'))});
app.on('window-all-closed',()=>app.quit());
