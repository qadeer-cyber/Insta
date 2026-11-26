const {chromium}=require('playwright');
(async()=>{const ts=process.argv.slice(2).map(Number);
 const b=await chromium.launch({args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
 await p.goto('file://'+__dirname+'/seg1.html');
 await p.waitForFunction('window.READY===true',{timeout:30000});
 for(const t of ts){await p.evaluate(t=>SEEK(t),t);
  await p.locator('#c').screenshot({path:'a1_'+String(t).replace('.','_')+'.png'});}
 await b.close();console.log('shot');})();
