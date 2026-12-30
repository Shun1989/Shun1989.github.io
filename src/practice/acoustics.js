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
 stopSamples();
 const selected=find('.still[aria-pressed="true"]');
 find('#error').hidden=true;
 find('#screen-title').textContent=isVideo?'分段分析与人工评分':selected.querySelector('b').textContent+' · '+selected.querySelector('time').textContent;
 video.hidden=!isVideo;find('#large').hidden=isVideo;
 if(!isVideo){
    full.src=hero.src;full.alt=hero.alt;
    find('#inspect').setAttribute('aria-pressed','false');
    find('#explain').textContent=["两段合成样音的整体电平都对齐到 −14 dBFS。B 在稳态段叠加了高频啸叫和顿挫。这里比较的是数字音频电平，不代表实车声压级。","片中用另一段合成录音演示分段。启动和停止各占 80 毫秒，稳态占 600 毫秒。分开回听，就能判断异响出现在启动、平稳运行还是停止时。","片中的工程师给启动段打了 6 分、稳态段打了 8 分，停止段保留“未评价”。分数来自人工听辨，团队可以对着同一段录音复核。"][stills.indexOf(selected)]
  }
 screenView.showModal();
 if(isVideo){
   if(!video.hasAttribute('src'))video.src='@BASE@/practice-files/acoustics/segmentation.mp4';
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
find('#ask').onclick=()=>{stopSamples();find('#contact').showModal()};
const heard=new Set();
const sampleKeys=[...document.querySelectorAll('.listen')];
const cue=find('#cue');
function updateHint(){
 cue.textContent=heard.size===2?'B 的稳态段叠加了模拟啸叫':heard.size===1?'再听 '+(heard.has('A')?'B':'A')+'，比较平稳运行时的声音':'每段 1 秒，建议戴耳机试听';
 cue.classList.toggle('revealed',heard.size===2)
}
function stopSamples(){
 for(const key of sampleKeys){
   const media=find('#sound'+key.dataset.name);
   media.pause();
   key.classList.remove('playing');
   key.setAttribute('aria-label','试听 '+key.dataset.name)
 }
}
for(const key of sampleKeys){
 const name=key.dataset.name,media=find('#sound'+name);
 media.addEventListener('ended',()=>{
   heard.add(name);key.classList.remove('playing');key.setAttribute('aria-label','试听 '+name);updateHint();
 });
 key.addEventListener('click',async()=>{
   const playing=!media.paused;
   stopSamples();updateHint();
   if(playing)return;
   media.currentTime=0;
   key.classList.add('playing');
   key.setAttribute('aria-label','停止试听 '+name);
   try{await media.play()}
   catch(err){if(err.name!=='AbortError'){stopSamples();cue.textContent='无法播放，请换用浏览器打开此文件'}}
 })
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSamples();video.pause()}});
