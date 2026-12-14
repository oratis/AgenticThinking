(() => {
  const $ = id => document.getElementById(id);
  const slides = [...document.querySelectorAll('.slide')];
  let index = Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));
  let reading = innerWidth < 860;
  let noteOpen = false;
  let printReading = null;
  const toc = $('toc');
  slides.forEach((s, i) => {
    const a = document.createElement('a'); a.className = 'toc-link'; a.href = '#' + s.id;
    const small = document.createElement('small'); small.textContent = s.querySelector('.kicker')?.textContent || 'OPENING';
    const label = document.createElement('span'); label.textContent = String(i + 1).padStart(2,'0') + '　' + (s.querySelector('h2,h1')?.textContent || 'Share your context');
    a.append(small, label); a.addEventListener('click', e => { e.preventDefault(); toggleToc(false); show(i, true); }); toc.append(a);
  });
  const navLinks = [...toc.querySelectorAll('a')];
  function fit() {
    if (reading) return;
    const r = $('viewport').getBoundingClientRect();
    $('stage').style.transform = `scale(${Math.min((r.width-24)/1280,(r.height-20)/720)})`;
  }
  function show(i, scroll=false) {
    index = Math.max(0,Math.min(slides.length-1,i));
    slides.forEach((s,n) => { s.classList.toggle('active',n===index); if(!reading) s.setAttribute('aria-hidden',String(n!==index)); else s.removeAttribute('aria-hidden'); });
    navLinks.forEach((a,n) => { a.classList.toggle('current',n===index); if(n===index)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current'); });
    $('page-label').textContent = `${String(index+1).padStart(2,'0')} / ${slides.length}`;
    $('progress-bar').style.width = `${(index+1)/slides.length*100}%`;
    $('prev').disabled = index===0; $('next').disabled=index===slides.length-1;
    $('notes-copy').innerHTML = slides[index].querySelector('.notes').innerHTML;
    if(location.hash !== '#'+slides[index].id) history.replaceState(null,'','#'+slides[index].id);
    if(reading && scroll) slides[index].scrollIntoView({behavior:'smooth',block:'start'});
  }
  function toggleToc(open) { toc.hidden=!open; $('toc-btn').setAttribute('aria-expanded',String(open)); }
  function setMode(value) {
    reading=value; document.body.classList.toggle('reading',reading);
    if(reading) setNotes(false);
    $('mode-btn').textContent=reading?'演示模式':'连续阅读'; $('mode-btn').setAttribute('aria-pressed',String(reading));
    show(index); fit(); if(reading) requestAnimationFrame(()=>slides[index].scrollIntoView({block:'start'}));
  }
  function setNotes(value) { noteOpen=value && !reading; document.body.classList.toggle('with-notes',noteOpen); $('notes-panel').hidden=!noteOpen; $('notes-btn').setAttribute('aria-pressed',String(noteOpen)); fit(); }
  function fullscreen() { if(document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(()=>{}); }
  $('toc-btn').onclick=()=>toggleToc(toc.hidden);
  $('mode-btn').onclick=()=>setMode(!reading); $('notes-btn').onclick=()=>setNotes(!noteOpen); $('notes-close').onclick=()=>setNotes(false);
  $('prev').onclick=()=>show(index-1,true); $('next').onclick=()=>show(index+1,true);
  $('theme-btn').onclick=()=>{const light=document.body.classList.toggle('light');$('theme-btn').textContent=light?'暗色':'明亮';};
  $('fullscreen-btn').onclick=fullscreen; $('print-btn').onclick=()=>window.print();
  document.querySelector('.wordmark').onclick=e=>{e.preventDefault();show(0,true);};
  addEventListener('resize',fit); addEventListener('hashchange',()=>{const i=slides.findIndex(s=>'#'+s.id===location.hash);if(i>=0)show(i,true);});
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    if(e.key==='Escape'){toggleToc(false);setNotes(false);return;}
    if((e.target.closest('button,a') && (e.key===' '||e.key==='Enter')))return;
    const key=e.key.toLowerCase();
    if(key==='r'){e.preventDefault();setMode(!reading);return;}
    if(key==='n'){e.preventDefault();setNotes(!noteOpen);return;}
    if(key==='f'){e.preventDefault();fullscreen();return;}
    if(reading)return;
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();show(index+1);}
    if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();show(index-1);}
    if(e.key==='Home'){e.preventDefault();show(0);} if(e.key==='End'){e.preventDefault();show(slides.length-1);}
  });
  let scrollPending=false;
  addEventListener('scroll',()=>{if(!reading||scrollPending)return;scrollPending=true;requestAnimationFrame(()=>{scrollPending=false;let best=0;for(let i=0;i<slides.length;i++){if(slides[i].getBoundingClientRect().top<innerHeight*.4)best=i;}if(best!==index)show(best);});},{passive:true});
  function state(name) {
    const [title,copy,result]=STATES[name]; $('state-content').replaceChildren();
    for(const [tag,text] of [['h3',title],['p',copy],['strong',result]]){const el=document.createElement(tag);el.textContent=text;$('state-content').append(el);}
    document.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===name)));
  }
  document.querySelectorAll('[data-state]').forEach(b=>b.onclick=()=>state(b.dataset.state)); state('research');
  const result=$('demo-result');
  function resetDemo() {
    $('demo-campaign').textContent='Campaign · Paused';
    $('demo-mail-state').textContent='Draft · 待批准';
    $('demo-approve').disabled=false; $('demo-activate').disabled=true;
    result.textContent='活动处于 Paused；批准后会留在队列。';
  }
  $('demo-approve').onclick=()=>{
    $('demo-mail-state').textContent='Approved v3 · Held / Paused';
    result.textContent='已批准 v3。活动仍暂停，邮件留在队列，尚未交给邮箱。';
    $('demo-approve').disabled=true; $('demo-activate').disabled=false;
  };
  $('demo-activate').onclick=()=>{
    $('demo-campaign').textContent='Campaign · Active';
    $('demo-mail-state').textContent='Approved v3 · 等待发送条件检查';
    result.textContent='已解除活动暂停造成的 Held。通过其余闸门后才可排期；这不表示已经发送。';
    $('demo-activate').disabled=true;
  };
  $('demo-reset').onclick=resetDemo;
  addEventListener('beforeprint',()=>{printReading=reading;if(reading){document.body.classList.remove('reading');}document.body.classList.remove('with-notes');});
  addEventListener('afterprint',()=>{document.body.classList.toggle('reading',Boolean(printReading));document.body.classList.toggle('with-notes',noteOpen);fit();});
  setMode(reading); show(index); fit();
})();
