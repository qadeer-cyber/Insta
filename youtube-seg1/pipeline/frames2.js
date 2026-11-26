const {chromium}=require('playwright'); const {spawn}=require('child_process');
(async()=>{
 const [i0,i1,out]=[+process.argv[2],+process.argv[3],process.argv[4]]; const FPS=30;
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-i','-',
   '-c:v','libx264','-preset','medium','-crf','13','-pix_fmt','yuv420p','-g','60',out,'-loglevel','error'],
   {stdio:['pipe','inherit','inherit']});
 const b=await chromium.launch({args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
 await p.goto('file://'+__dirname+'/seg1.html');
 await p.waitForFunction('window.READY===true',{timeout:40000});
 const cv=p.locator('#c');
 for(let i=i0;i<i1;i++){
  await p.evaluate(t=>SEEK(t), i/FPS);
  const buf=await cv.screenshot({type:'png'});
  if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
  if((i-i0)%100===0) console.log(out,i-i0,'/',i1-i0);
 }
 ff.stdin.end(); await b.close(); await new Promise(r=>ff.on('close',r));
 console.log('DONE',out);
})();
