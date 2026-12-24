// node render.js → ../../assets/tochibi/kv/kv-<id>.webp（1600x900）・kv-<id>-sp.webp（1100x1430）と確認用の out/<id>.jpg
const pc=require('/Users/ohsugachiaki/Projects/cobble-static/node_modules/puppeteer-core');
const path=require('path'),fs=require('fs');
(async()=>{
  fs.mkdirSync('out',{recursive:true}); fs.mkdirSync('../../assets/tochibi/kv',{recursive:true});
  const b=await pc.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--allow-file-access-from-files','--no-first-run','--disable-gpu'],userDataDir:require('os').tmpdir()+'/tochibi-kv-render',timeout:60000});
  const ids=['entry','campus','contest','graduates','career','housing','ocentry'];
  for(const id of ids){
    const p=await b.newPage(); await p.setViewport({width:1600,height:900});
    await p.goto('file://'+path.resolve('banners.html')+'?id='+id,{waitUntil:'networkidle0'});
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:`../../assets/tochibi/kv/kv-${id}.webp`,type:'webp',quality:84});
    await p.setViewport({width:1600,height:900,deviceScaleFactor:.5});
    await p.screenshot({path:`out/${id}.jpg`,type:'jpeg',quality:80});
    // SP 1100x1430
    await p.setViewport({width:1100,height:1430});
    await p.goto('file://'+path.resolve('banners.html')+'?sp&id='+id,{waitUntil:'networkidle0'});
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:`../../assets/tochibi/kv/kv-${id}-sp.webp`,type:'webp',quality:84});
    await p.setViewport({width:1100,height:1430,deviceScaleFactor:.4});
    await p.screenshot({path:`out/${id}-sp.jpg`,type:'jpeg',quality:80});
    await p.close();
  }
  await b.close();
})();
