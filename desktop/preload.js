const {contextBridge:c,ipcRenderer:i}=require('electron');
c.exposeInMainWorld('Up',{update:(n,t)=>i.sendSync('u',n,t),apply:v=>i.send('a',v),ok:()=>i.send('ok'),embed:u=>i.send('e',u)});
