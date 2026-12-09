// Run in the target project so its own Playwright installation resolves.
import {createRequire} from 'node:module'
import {join,resolve} from 'node:path'
import {mkdir,writeFile} from 'node:fs/promises'
const args = process.argv.slice(2)
const matrix = args.includes('--matrix')
const [folder,...urls] = args.filter(x=>x!=='--matrix')
if (!folder || !urls.length || urls.some(x=>!['http:','https:'].includes(new URL(x).protocol))) {
  throw Error('Usage: node capture.mjs NEW_FOLDER [--matrix] http://localhost:4173/ ...')
}
const require = createRequire(resolve('package.json'))
const {chromium} = require('playwright')
const sizes = [[1440,900],[390,844]]
if (matrix) sizes.push([320,660],[430,932],[660,780],[768,1024],[810,1080],[1024,768],[1280,720],[1920,1080],[2560,1080])
await mkdir(folder)
const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,args:['--mute-audio']})
const records = []
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean = s=>{const u=new URL(s);u.username='';u.password='';u.search='';u.hash='';return u.href}
try {
  for(const [i,url] of urls.entries()) for(const [width,height] of sizes) {
    const id = String(i+1).padStart(2,'0')+'-'+width
    const rec = {id,url:clean(url),width,height,time:new Date().toISOString(),issues:[]}
    records.push(rec)
    const page = await browser.newPage({viewport:{width,height},hasTouch:width<800,isMobile:width<800,reducedMotion:'reduce'})
    page.setDefaultTimeout(12000)
    page.on('pageerror',e=>rec.issues.push('Script error: '+e.name))
    try {
      const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000})
      rec.status = response?.status()
      if(!response?.ok())rec.issues.push('HTTP '+rec.status)
      rec.finalUrl = clean(page.url())
      const settle = async()=>page.evaluate(async()=>{
        const ready = Promise.allSettled([document.fonts.ready,...Array.from(document.images).filter(im=>im.loading!=='lazy'||im.complete||im.getBoundingClientRect().top<innerHeight).map(im=>im.decode())])
        await Promise.race([ready,new Promise(done=>setTimeout(done,3500))])
      })
      const shot = async(kind,fullPage=false)=>{
        const name=id+'-'+kind+'.jpg'
        await page.screenshot({path:join(folder,name),type:'jpeg',quality:88,fullPage,animations:'disabled',timeout:20000})
        rec[kind]=name
      }
      await settle()
      await shot('fold')
      await page.evaluate(async()=>{
        const root=document.scrollingElement
        for(let step=0;step<55;step++){
          window.scrollBy({top:innerHeight*.83,behavior:'instant'})
          await new Promise(done=>setTimeout(done,110))
          if (root.scrollTop+innerHeight>=root.scrollHeight-2) break
        }
        window.scrollTo({top:0,behavior:'instant'})
        for(const image of document.images) if(image.loading==='lazy')image.loading='eager'
      })
      await settle()
      const info=await page.evaluate(()=>({
        pageHeight:document.scrollingElement.scrollHeight,
        overflow:Math.max(0,document.scrollingElement.scrollWidth-innerWidth),
        broken:Array.from(document.images).filter(im=>im.complete&&!im.naturalWidth&&im.currentSrc).length,
        pending:Array.from(document.images).filter(im=>!im.complete).length
      }))
      Object.assign(rec,info)
      for(const key of ['overflow','broken','pending'])if(info[key])rec.issues.push(key+' '+info[key])
      if (info.pageHeight>height*45) rec.issues.push('Long page, review lazy content manually')
      if (info.pageHeight>32000 || info.pageHeight*width>65000000)rec.issues.push('Too large for one capture, take overlapping viewports')
      else await shot('full',true)
    } catch(e) {
      rec.issues.push('Capture failed: '+e.name+' '+(e.message.split('\n')[0].split('http')[0]).slice(0,120))
    } finally { await page.close() }
    console.log(id,rec.status,rec.issues.join(', ')||'captured')
  }
} finally {
  await browser.close()
  await writeFile(join(folder,'captures.json'),JSON.stringify(records,null,2))
  const tiles=records.map(r=>'<section><h2>'+r.id+' · '+r.width+' × '+r.height+'</h2><p>'+esc(r.url)+'</p><p>'+esc(r.issues.join(' · '))+'</p>'+['fold','full'].filter(k=>r[k]).map(k=>'<a href="'+r[k]+'"><img loading="lazy" alt="'+k+' screenshot '+r.id+'" src="'+r[k]+'"></a>').join('')+'</section>').join('')
  await writeFile(join(folder,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Capture review</title><style>body{background:#f6f5ef;color:#182827;font:16px system-ui;margin:4vw}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,350px),1fr));gap:2em}section{overflow-wrap:anywhere}img{width:100%;display:block;margin:1em 0}a:focus-visible{outline:4px solid orange}</style><h1>Capture review</h1><main>'+tiles+'</main></html>')
}
if(records.some(r=>r.issues.length))process.exitCode=1
