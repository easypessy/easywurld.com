const fs=require('fs');
const {createCanvas}=require('@napi-rs/canvas');
(async()=>{
  const pdfjs=await import('pdfjs-dist/legacy/build/pdf.mjs');
  const data=new Uint8Array(fs.readFileSync('../../docs/brain/07_CASE_STUDIES/easywurld-site-v2-the-ledger.pdf'));
  const doc=await pdfjs.getDocument({data, useSystemFonts:false, isEvalSupported:false}).promise;
  console.log('pages',doc.numPages);
  for(let i=1;i<=doc.numPages;i++){
    const page=await doc.getPage(i);
    const vp=page.getViewport({scale:0.55});
    const canvas=createCanvas(Math.ceil(vp.width),Math.ceil(vp.height));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,vp.width,vp.height);
    await page.render({canvasContext:ctx, viewport:vp}).promise;
    fs.writeFileSync(`/tmp/p${String(i).padStart(2,'0')}.png`, canvas.toBuffer('image/png'));
    console.log('page',i,canvas.width+'x'+canvas.height);
  }
})().catch(e=>{console.error('ERR',e.message)});
