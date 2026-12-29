const {app, BrowserWindow, session} = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const smoke = process.env.YENIKOY_SMOKE === '1';
const profile = /^\d{17}$/.test(process.env.SteamID) ? process.env.SteamID : 'local';
const data = smoke ? fs.mkdtempSync(path.join(app.getPath('temp'),'yenikoy-test-'))
  : path.join(app.getPath('appData'),'Yenikoy','profiles',profile);
fs.mkdirSync(data,{recursive:true});
app.setPath('userData',data);
const index = path.join(__dirname,'dist/index.html');
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(async()=>{
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((_w,_p,done)=>done(false));
  ses.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(_r,done)=>done({cancel:true}));
  if(smoke) await ses.enableNetworkEmulation({offline:true});
  const win = new BrowserWindow({
    width:1366,height:800,minWidth:640,minHeight:480,show:!smoke,
    icon:path.join(__dirname,'icon.png'),backgroundColor:'#144d55',
    webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,webSecurity:true}
  });
  win.removeMenu();
  app.on('second-instance',()=>{if(win.isMinimized()) win.restore();win.focus()});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  win.webContents.on('will-navigate',(event,url)=>{
    if(![pathToFileURL(index).href,pathToFileURL(index).href+'?mode=2d'].includes(url)) event.preventDefault();
  });
  win.webContents.on('before-input-event',(_,key)=>{
    if(key.type==='keyDown' && !key.isAutoRepeat && key.key==='F11') win.setFullScreen(!win.isFullScreen());
  });
  await win.loadFile(index,process.argv.includes('--2d') ? {query:{mode:'2d'}} : {});
});
app.on('window-all-closed',()=>app.quit());

