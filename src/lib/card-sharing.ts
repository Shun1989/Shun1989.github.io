// Share a public, stable link only. Never put a local URL or a visitor's answers in the payload.
export function bindCardSharing() {
 const en=document.documentElement.lang==='en';
 const native=typeof navigator.share==='function';
 for (const block of document.querySelectorAll<HTMLElement>('[data-share-group]')){
  const url=block.dataset.url!;
  const title=block.dataset.subject!;
  const output=block.querySelector<HTMLOutputElement>('output')!;
  const copy=block.querySelector<HTMLButtonElement>('[data-copy-url]')!;
  let timer=0;
  function say(text:string){
    clearTimeout(timer);output.textContent=text;
    timer=window.setTimeout(()=>output.replaceChildren(),3000);
  }
  async function copyLink(){
   try {await navigator.clipboard.writeText(url);}
   catch {
    const field=document.createElement('input');
    field.type='text';field.readOnly=true;field.value=url;
    field.setAttribute('aria-label',en?'Select link to copy':'长按复制链接');
    clearTimeout(timer);output.replaceChildren(field);field.focus();field.select();
    let done=false;try{done=document.execCommand('copy')}catch{}
    if(!done)return;
    copy.focus({preventScroll:true});
   }
   say(en?'Link copied':'已复制链接');
  }
  copy.hidden=false;copy.onclick=copyLink;
  const forward=block.querySelector<HTMLButtonElement>('[data-forward]');
  if(!forward||!native)continue;
  forward.hidden=false;
  forward.onclick=async()=>{
   if(forward.disabled)return;
   forward.disabled=true;
   try {
    const pic=block.dataset.file;
    if(pic&&typeof navigator.canShare==='function'){
     const response=await fetch(pic,{cache:'force-cache'});
     if(!response.ok)throw new Error('Missing image');
     const file=new File([await response.blob()],pic.split('/').pop()!,{type:'image/jpeg'});
     const payload={files:[file]};
     if(navigator.canShare(payload)){await navigator.share(payload);return}
    }
    await navigator.share({title,url});
   }catch(e){
    if(!(e instanceof DOMException&&e.name==='AbortError')) {
     say(en?'Use Copy link or save the file.':'请复制链接或下载后转发');
    }
   }finally{forward.disabled=false}
  };
 }
}
