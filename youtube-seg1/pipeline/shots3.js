const {chromium}=require('playwright');
(async()=>{const fr=process.argv.slice(2).map(Number);
 const b=await chromium.launch({args:['--no-sandbox','--hide-scrollbars']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
 await p.goto('file://'+__dirname+'/seg1.html');
 await p.waitForFunction('window.READY===true',{timeout:30000});
 for(const i of fr){await p.evaluate(i=>window.SEEKF(i),i);
  await p.locator('#c').screenshot({path:'shots3_'+String(i).padStart(5,'0')+'.png'});}
 await b.close();console.log('shot');})();
