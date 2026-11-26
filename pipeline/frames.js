const {chromium}=require('playwright'); const {spawn}=require('child_process');
(async()=>{
 const [i0,i1,out]=[+process.argv[2],+process.argv[3],process.argv[4]];
 const FPS=30;
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-i','-',
   '-c:v','libx264','-preset','slow','-crf','14','-pix_fmt','yuv420p','-g','60',out,'-loglevel','error'],
   {stdio:['pipe','inherit','inherit']});
 const b=await chromium.launch({args:['--no-sandbox','--hide-scrollbars','--disable-lcd-text']});
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 await p.goto('file://'+__dirname+'/render.html');
 await p.waitForFunction('window.READY===true',{timeout:30000});
 const cv=p.locator('#c');
 for(let i=i0;i<i1;i++){
  await p.evaluate(t=>window.SEEK(t), i/FPS);
  const buf=await cv.screenshot({type:'png'});
  if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
 }
 ff.stdin.end(); await b.close();
 await new Promise(r=>ff.on('close',r));
 console.log('done',out,i0,i1);
})();
