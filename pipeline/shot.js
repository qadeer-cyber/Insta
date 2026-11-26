const {chromium}=require('playwright');
(async()=>{
 const ts=process.argv.slice(2).map(Number);
 const b=await chromium.launch({args:['--no-sandbox','--force-device-scale-factor=1','--hide-scrollbars']});
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 await p.goto('file://'+__dirname+'/render.html');
 await p.waitForFunction('window.READY===true',{timeout:20000});
 for(const t of ts){await p.evaluate(t=>window.SEEK(t),t);
  await p.locator('#c').screenshot({path:`shots/t${String(t).replace('.','_')}.png`});}
 await b.close();
})();
