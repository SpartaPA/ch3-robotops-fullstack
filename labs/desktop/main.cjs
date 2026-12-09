const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{
  const win=new BrowserWindow({width:900,height:650,
    webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false}});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  win.webContents.on('will-navigate',(e,url)=>{
    if(new URL(url).origin!=='http://127.0.0.1:3000')e.preventDefault();
  });
  win.loadURL('http://127.0.0.1:3000');
});
