// Exercises the real production renderer and main process in an isolated userData folder.
const {app,BrowserWindow,dialog,screen,nativeImage}=require('electron');
const fs=require('node:fs');const path=require('node:path');const os=require('node:os');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const data=fs.mkdtempSync(path.join(os.tmpdir(),'scripture-desktop-'));
app.setPath('userData',data);
dialog.showErrorBox=(title,message)=>{console.error(title,message);app.exit(1);};
dialog.showOpenDialog=async()=>({canceled:false,filePaths:[path.join(__dirname,'fixtures/Book8.html')]});
require('../dist-electron/main.cjs');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){for(let i=0;i<100;i++){if(await fn())return;await delay(100);}throw Error('Timed out: '+label);}
(async()=>{await app.whenReady();await wait(()=>BrowserWindow.getAllWindows().length,'control creation');const control=BrowserWindow.getAllWindows().find(w=>w.isVisible());const js=code=>control.webContents.executeJavaScript(code,true);
 await wait(async()=>{try{return await js('!!window.desktop && !!document.querySelector(".app") && !document.querySelector("header button").disabled');}catch{return false;}},'renderer ready');
 const open=()=>js("window.desktop.openOutput('vmix')");
 await js("window.desktop.openOutput(null)");
 await open();
 const capture=BrowserWindow.getAllWindows().find(w=>w!==control);
 await wait(()=>capture.webContents.executeJavaScript('!!document.querySelector(".output")'),'capture ready');
 assert.equal(capture.getTitle(),'Scripture Projector - vMix');
 assert.deepEqual(capture.getContentSize(),[1280,720]);
 await open();
 assert.ok(!capture.isDestroyed()&&capture.isVisible());
 await js("window.desktop.command('blackout')");
 await wait(()=>capture.webContents.executeJavaScript('document.querySelector(".output").innerText.trim()===""'),'blackout');
 await js("window.desktop.openOutput(null)");
 assert.ok(capture.isDestroyed());
 console.log('vMix window PASS');app.exit(0);
})().catch(e=>{console.error(e);app.exit(1);});
setTimeout(()=>app.exit(1),30000);
