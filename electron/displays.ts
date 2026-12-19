import { BrowserWindow, screen } from 'electron';
import type { EventEmitter } from 'node:events';
import type { OutputStatus } from '../src/model';
export class DisplayManager {
 output:BrowserWindow|null=null; target:number|null=null;private opened=false;private pending:Promise<unknown>=Promise.resolve();private outputReady:Promise<void>|null=null;
 private capture=false;
 constructor(private create:(capture:boolean)=>BrowserWindow,private notify:(notice?:string)=>void){
  screen.on('display-added',()=>this.notify());
  screen.on('display-metrics-changed',(_event,display)=>{if(this.output?.isFullScreen()&&display.id===this.target)void this.open(this.target).catch(e=>this.notify(String(e)));this.notify();});
  screen.on('display-removed',(_,display)=>{if(this.target===display.id){this.target=null;if(this.output)void this.open(null).then(()=>this.notify('Output screen disconnected. Presentation recovered in a window.')).catch(e=>this.notify(String(e)));else this.notify();}else this.notify();});
 }
 list(){return screen.getAllDisplays().map(d=>({id:d.id,label:d.label||`Display ${d.id}`,width:d.bounds.width,height:d.bounds.height,primary:d.id===screen.getPrimaryDisplay().id,scale:d.scaleFactor}));}
 status(notice?:string):OutputStatus{return {open:this.opened,fullscreen:this.output?.isFullScreen()??false,displayId:this.target,notice};}
 private ensureOutput(capture=false){if(!this.output){this.capture=capture;const w=this.create(capture);this.output=w;this.outputReady=new Promise(resolve=>{const ready=()=>resolve();w.once('ready-to-show',ready);w.once('closed',ready);w.webContents.once('did-fail-load',ready);});w.on('closed',()=>{if(this.output===w){this.output=null;this.opened=false;this.outputReady=null;this.notify();}});w.on('enter-full-screen',()=>this.notify());w.on('leave-full-screen',()=>this.notify());}return this.output;}
 prepare(){this.ensureOutput();}
 private enqueue<T>(fn:()=>Promise<T>):Promise<T>{const task=this.pending.catch(()=>{}).then(fn);this.pending=task;return task;}
 private async fullscreen(w:BrowserWindow,value:boolean){if(w.isDestroyed()||w.isFullScreen()===value)return;await new Promise<void>((resolve,reject)=>{const event=value?'enter-full-screen':'leave-full-screen';const events:EventEmitter=w;const finish=()=>{clearTimeout(timer);events.removeListener(event,finish);w.removeListener('closed',finish);resolve();};const timer=setTimeout(()=>{events.removeListener(event,finish);w.removeListener('closed',finish);reject(Error('Fullscreen transition did not complete. Try windowed preview.'));},6000);events.once(event,finish);w.once('closed',finish);w.setFullScreen(value);});}
 open(id:number|null|'vmix'){return this.enqueue(async()=>{
  const capture=id==='vmix';
  if(this.output&&this.capture!==capture){
   await this.fullscreen(this.output,false);
   this.output?.destroy();
  }
  if(id==='vmix'){
   const w=this.ensureOutput(true);
   await this.outputReady;
   if(w.isDestroyed())return this.status();
   this.target=null;
   if(w.isMinimized())w.restore();
   if(!w.isVisible())w.showInactive();
   this.opened=true;
   this.notify();
   return this.status();
  }
  if(id!==null&&!screen.getAllDisplays().some(d=>d.id===id))throw Error('That screen is no longer connected.');
  const w=this.ensureOutput();if(this.outputReady)await this.outputReady;if(w.isDestroyed())return this.status();const unchanged=this.target===id&&w.isFullScreen();this.target=id;
  if(!unchanged){await this.fullscreen(w,false);if(w.isDestroyed())return this.status();const display=screen.getAllDisplays().find(d=>d.id===id);if(id!==null&&display){w.setBounds(display.bounds);w.showInactive();this.opened=true;await this.fullscreen(w,true);}else{this.target=null;const a=screen.getPrimaryDisplay().workArea;w.setBounds({x:a.x+40,y:a.y+40,width:Math.min(1000,a.width-80),height:Math.min(650,a.height-80)});w.showInactive();this.opened=true;}}
  this.notify();return this.status();
 });}
 close(){return this.enqueue(async()=>{const w=this.output;if(w&&!w.isDestroyed()){this.opened=false;await new Promise<void>(resolve=>{if(w.isDestroyed()){resolve();return;}w.once('closed',()=>resolve());w.close();});}this.opened=false;this.notify();return this.status();});}
 escape(){return this.enqueue(async()=>{if(this.output)await this.fullscreen(this.output,false);this.notify();});}
}
