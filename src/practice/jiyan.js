const find=s=>document.querySelector(s);
const hero=find('#hero'), stills=[...document.querySelectorAll('.still')];
function showStill(el){
  for(const b of stills)b.setAttribute('aria-pressed',String(el===b));
  hero.alt=el.dataset.desc;
  hero.src=el.querySelector('img').src;
  find('#zoom').setAttribute('aria-label','放大查看。'+hero.alt)
}
stills.forEach(el=>el.onclick=()=>showStill(el));showStill(stills[1]);

const screenView=find('#screen'),video=find('video'),full=find('#full');
function showMedia(isVideo){
 const selected=find('.still[aria-pressed="true"]');
 find('#error').hidden=true;
 find('#screen-title').textContent=isVideo?'机研工作台 · 越界检查片段':selected.querySelector('b').textContent+' · '+selected.querySelector('time').textContent;
 video.hidden=!isVideo;find('#large').hidden=isVideo;
 if(!isVideo){
    full.src=hero.src;full.alt=hero.alt;
    find('#inspect').setAttribute('aria-pressed','false');
    find('#explain').textContent=[
      '板长 60 mm，孔距 55 mm。两个孔的直径都是 5.5 mm，工作台提示孔边越界，暂停建模。',
      '两孔外缘跨度为 55 + 5.5 = 60.5 mm，比板长多 0.5 mm。两孔对称布置，每侧超出 0.25 mm。',
      '孔距改为 48 mm 后，两侧各留出 3.25 mm。四个孔都在板内，承载能力仍需另外验证。'
    ][stills.indexOf(selected)]
  }
 screenView.showModal();
 if(isVideo){
   if(!video.hasAttribute('src'))video.src='@BASE@/practice-files/jiyan/review-b-clip.mp4';
   video.currentTime=0;video.play().catch(err=>{if(err.name==='NotSupportedError')find('#error').hidden=false})
 }
}
find('#inspect').onclick=()=>{
  const btn=find('#inspect'),wrap=btn.parentNode;
  const enlarge=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(enlarge));
  wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)/2;wrap.scrollTop=(wrap.scrollHeight-wrap.clientHeight)/2
};
video.addEventListener('error',()=>{find('#error').hidden=false});
screenView.addEventListener('close',()=>video.pause());
find('#watch').onclick=()=>showMedia(true);find('#zoom').onclick=()=>showMedia(false);
find('#ask').onclick=()=>find('#contact').showModal();
