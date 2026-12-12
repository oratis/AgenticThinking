import {createRequire} from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.dirname(here);
const modules=process.env.ARTIFACT_NODE_MODULES;
const require=createRequire(modules ? path.resolve(modules,'_entry.cjs') : import.meta.url);
const {chromium}=require('playwright');
const sharp=require('sharp');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const page=await browser.newPage({viewport:{width:1304,height:847},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const qa=path.join(here,'.build','qa');await fs.mkdir(qa,{recursive:true});
const url=pathToFileURL(path.join(root,'EP5-Share-your-context.html')).href;
await page.goto(url);await page.evaluate(()=>document.fonts.ready);
const count=await page.locator('.slide').count();
const issues=[];
for(let i=1;i<=count;i++){
  await page.evaluate(n=>{location.hash='#s'+String(n).padStart(2,'0');},i);
  await page.waitForFunction(n=>document.querySelector('.slide.active')?.id==='s'+String(n).padStart(2,'0'),i);
  const issue=await page.locator('.slide.active').evaluate(el=>{
    const body=el.querySelector('.slide-body').getBoundingClientRect(), foot=el.querySelector('footer').getBoundingClientRect();
    const b=el.getBoundingClientRect();
    const overflow=[];
    for(const n of el.querySelectorAll('.slide-body p,.slide-body h3,.slide-body pre,.slide-body td,.slide-body strong')){
      if(n.closest('.demo'))continue;
      const r=n.getBoundingClientRect();
      if(r.right>b.right-30 || r.left<b.left+20 || r.bottom>foot.top-3)overflow.push({text:n.textContent.slice(0,65),bounds:[r.left-b.left,r.top-b.top,r.right-b.left,r.bottom-b.top]});
    }
    return {id:el.id,bodyBottom:body.bottom-b.top,footerTop:foot.top-b.top,overflow};
  });
  if(issue.overflow.length)issues.push(issue);
  await page.locator('.slide.active').screenshot({path:path.join(qa,`slide-${String(i).padStart(2,'0')}.png`)});
}
// Interaction checks use real buttons and keyboard navigation.
await page.goto(url+'#s11');
if(!await page.locator('#demo-activate').isDisabled())throw new Error('Activation must follow approval in the demo');
await page.getByRole('button',{name:'批准此版本',exact:true}).click();
if(!await page.locator('#demo-mail-state').textContent().then(t=>t.includes('Held / Paused')))throw new Error('Paused approval must remain Held');
await page.locator('#s11').screenshot({path:path.join(qa,'kol-held.png')});
await page.getByRole('button',{name:'恢复活动为 Active',exact:true}).click();
if(!await page.locator('#demo-result').textContent().then(t=>t.includes('不表示已经发送')))throw new Error('Active is not sent');
await page.locator('#s11').screenshot({path:path.join(qa,'kol-active.png')});
await page.getByRole('button',{name:'重置演示',exact:true}).click();
if(!await page.locator('#demo-mail-state').textContent().then(t=>t.includes('待批准')))throw new Error('Demo reset failed');
await page.goto(url+'#s18');
await page.getByRole('button',{name:'效果',exact:true}).click();
if(!await page.locator('#state-content').textContent().then(t=>t.includes('业务目标')))throw new Error('State tabs failed');
await page.keyboard.press('ArrowRight');
if(!await page.locator('#s19').isVisible())throw new Error('Keyboard navigation failed');
await page.getByRole('button',{name:'讲稿 N'}).click();
if(!await page.locator('#notes-panel').isVisible())throw new Error('Notes panel failed');
await page.getByRole('button',{name:'关闭讲稿'}).click();
await page.getByRole('button',{name:'目录',exact:true}).click();
await page.locator('#toc a').nth(6).click();
if(!await page.locator('#s07').isVisible())throw new Error('Contents navigation failed');
await page.locator('#theme-btn').click();
await page.locator('#s07').screenshot({path:path.join(qa,'light-theme.png')});
await page.locator('#theme-btn').click();
await page.getByRole('button',{name:'连续阅读',exact:true}).click();
if(await page.locator('.slide:visible').count()!==count)throw new Error('Reading mode missing slides');
// Static source and offline image checks.
const integrity=await page.evaluate(()=>({
  imageFailures:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.alt),
  emptyLinks:[...document.links].filter(a=>!a.getAttribute('href')).length,
  duplicateIds:[...document.querySelectorAll('[id]')].map(e=>e.id).filter((id,i,a)=>a.indexOf(id)!==i),
  missingHashTargets:[...document.links].filter(a=>a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)
}));
await page.setViewportSize({width:390,height:844});await page.goto(url);await page.evaluate(()=>document.fonts.ready);
const mobile=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,slides:document.querySelectorAll('.slide').length}));
await page.screenshot({path:path.join(qa,'mobile-cover.png')});
await page.locator('#s25').scrollIntoViewIfNeeded();await page.locator('#s25').screenshot({path:path.join(qa,'mobile-api.png')});
const poster=await browser.newPage({viewport:{width:1440,height:2560},deviceScaleFactor:1});
await poster.goto(pathToFileURL(path.join(here,'poster','cover.html')).href);await poster.evaluate(()=>document.fonts.ready);
await poster.screenshot({path:path.join(root,'cover.png')});
await sharp(path.join(root,'cover.png')).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile(path.join(root,'cover.jpg'));
const posterOverflow=await poster.evaluate(()=>[...document.querySelectorAll('.head,.title,.sub,.info,.v,.zh,.sig,.kicker')].map(e=>({text:e.textContent,rect:e.getBoundingClientRect().toJSON()})).filter(x=>x.rect.right>1440||x.rect.bottom>2560));
const report={slides:count,layoutIssues:issues,pageErrors:errors,integrity,mobile,posterOverflow,interactions:'navigation, contents, notes, theme, reading, mockup, state tabs passed'};
await fs.writeFile(path.join(qa,'validation.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
await browser.close();
if(issues.length||errors.length||integrity.imageFailures.length||integrity.duplicateIds.length||integrity.missingHashTargets.length||mobile.scrollWidth>mobile.width||posterOverflow.length)process.exitCode=1;
