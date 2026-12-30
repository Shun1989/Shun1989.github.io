const find=s=>document.querySelector(s);

const cases=[
 {
  "label": "辅导成果",
  "title": [
   "多年积累的经验，",
   "能做成<em>自己的软件</em>吗？"
  ],
  "intro": "一位资深专家带着一批自用计算工具来找我。<span class=next>辅导后，他用 AI 把 <strong>十余个工具</strong> 做成了网页版。</span>",
  "noteTitle": "我教他怎样指挥 AI 开发",
  "note": "先让 AI 问清规则和例外，再拆分开发任务。多个智能体并行开发，他用标准算例验收。",
  "message": "你好，我看了业务专家一对一辅导的案例。我也有一套反复使用的计算方法，想学会自己带 AI 做成软件。能否从一个小工具开始？"
 },
 {
  "label": "亲手验算",
  "title": [
   "AI 写的程序能跑，",
   "就一定<em>算对了</em>吗？"
  ],
  "intro": "我教他用已知答案的算例验收程序。<span class=next>这道练习里，99 件和 101 件都算对了，<strong>刚好 100 件</strong> 却会多收钱。</span>",
  "noteTitle": "我教他怎样测试",
  "note": "先写出预期结果，再交给 AI 开发。分别测比门槛少一件、刚好达标和多一件的情况。",
  "message": "你好，我试了计价规则的边界测试。我有自己的专业算法，想学会把规则交给 AI 开发，再用熟悉的算例验收。应该怎样准备？"
 },
 {
  "label": "产品交付",
  "title": [
   "做出了网页版，",
   "为什么还要<em>改方向</em>？"
  ],
  "intro": "复盘时，他发现工具需要在个人电脑上离线运行。<span class=next>他随即调整任务，让 AI 转向开发<strong>本地客户端</strong>。</span>",
  "noteTitle": "我和他一起核对的三个问题",
  "note": "谁来用？数据放在哪？以后怎么更新？保留计算逻辑和验收样例，换了界面也能核对结果。",
  "message": "你好，我也想把自己的工具做成能交给别人用的产品。想请你帮我判断使用场景、数据保存方式和交付形式，再教我怎样带 AI 开发。"
 }
];
const tabs=[...document.querySelectorAll('[role=tab]')];
const panels=[...document.querySelectorAll('[role=tabpanel]')];
const drafts=cases.map(d=>d.message);
let active=0,contactIndex=0;
const showCase=(index,focus=false)=>{
  const d=cases[index];
  tabs.forEach((tab,i)=>{
    tab.setAttribute('aria-selected',String(index===i));tab.tabIndex=index===i?0:-1;panels[i].hidden=index!==i;
  });
  active=index;
  find('#question').innerHTML=d.title.map(t=>'<span>'+t+'</span>').join('');
  find('#intro').innerHTML=d.intro;find('#noteTitle').textContent=d.noteTitle;find('#note').textContent=d.note.replace(index===2?'更新？':'。',index===2?'更新？\n':'。\n');

  if(focus)tabs[index].focus({preventScroll:true});
};
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>showCase(i));
  t.addEventListener('keydown',event=>{
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[event.key];
    if(typeof next==='number'){event.preventDefault();showCase(next,true)}
  })
});

const qtyButtons=[...document.querySelectorAll('[data-qty]')];
let quantity=100, fixed=false;
const money=n=>n.toLocaleString('zh-CN')+' 元';
function calculate(){
 const standard=quantity*(quantity>=100?9:10);
 const amount=quantity*((fixed?quantity>=100:quantity>100)?9:10);
 const distance=amount-standard;
 find('#actual').dataset.bad=String(distance!==0);
 find('#expected').textContent=money(standard);
 find('#actual').textContent=money(amount);
 find('#condition').textContent='程序条件　件数 '+(fixed?'≥':'>')+' 100';
 find('#verdict').textContent=distance?'刚好 100 件时，多收了 '+money(distance)+'。':fixed?'本次算对了。换个数量再试试。':'这次相符，再试试刚好 100 件。';
 find('#fix').textContent=fixed?'还原条件':'补上等号';
 qtyButtons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.qty===quantity)))
}
for(const b of qtyButtons)b.onclick=()=>{quantity=+b.dataset.qty;calculate()};
find('#fix').onclick=()=>{fixed=!fixed;calculate()};
const contact=find('#contact'),message=find('#message'),brief=find('#brief'),planner=find('#planner'),result=find('#saved'),work=find('#work'),use=find('#use'),rule=find('#rule'),test=find('#test'),draft=find('#draft'),example=find('#example');
function ask(index,text){
 contactIndex=index;
 message.value=text===undefined?drafts[index]:text;
 contact.showModal();message.setSelectionRange(0,0);contact.scrollTop=0;
}
message.addEventListener('input',()=>{if(contactIndex>=0)drafts[contactIndex]=message.value});
find('#ask').onclick=()=>ask(active);
find('#tools').onclick=()=>{brief.showModal();brief.scrollTop=0};
let cache=null;
example.onclick=()=>{
 if(!cache){
  cache=[work.value,use.value,rule.value,test.value];
  work.value='输入订单数量，按折扣规则计算应收金额';use.value='0';
  rule.value='每件 10 元，满 100 件整单打九折。数量必须是正整数。';
  test.value='99 件收 990 元，100 件收 900 元，101 件收 909 元。输入 0 或 1.5 件时提示更正。';
  example.textContent='恢复我的填写';
 }else{
  [work.value,use.value,rule.value,test.value]=cache;cache=null;example.textContent='试填计价示例';
 }
 work.setCustomValidity('');
};
const considerations=['确认本机保存位置、离线使用和更新方式。','确认安装环境、授权、升级与旧数据兼容方式。','确认哪些数据共享、谁能修改，以及权限和备份策略。','先确认使用人数、联网条件、数据位置与维护方式。'];
function createDraft(){
 return ['我的工具需求单','','我想解决的任务',work.value.trim(),'','使用对象与交付',use.selectedOptions[0].textContent+'。'+considerations[+use.value],'','核心规则',rule.value.trim()||'待确认。请先问我输入、输出和例外条件。','','验收样例',test.value.trim()||'待确认。请先和我约定一组正常、边界和异常样例的预期结果。','','我希望 AI 先做的事','先追问缺失的信息。等我确认后，再分步开发一个可试用的版本。','将业务规则与界面分开保存。逐项运行验收样例，列出预期值、实际结果和差异，交给我逐一核对。'].join('\n')
}
let url;
function updateFile(){
 if(url)URL.revokeObjectURL(url);
 url=URL.createObjectURL(new Blob(['\uFEFF',draft.value],{type:'text/plain;charset=utf-8'}));
 find('#save').href=url;
}
work.oninput=()=>work.setCustomValidity('');
planner.onsubmit=event=>{
 event.preventDefault();
 if(!work.value.trim()){work.setCustomValidity('请先写下想解决的任务。');work.reportValidity();return}
 draft.value=createDraft();updateFile();planner.hidden=true;result.hidden=false;brief.scrollTop=0;draft.focus({preventScroll:true});draft.setSelectionRange(0,0);draft.scrollTop=0;
};
draft.addEventListener('input',updateFile);
find('#again').onclick=()=>{result.hidden=true;planner.hidden=false;work.focus({preventScroll:true});brief.scrollTop=0};
find('#follow').onclick=()=>{
 const text='你好，我想请教怎样用 AI 做一个自己的工具。我的想法是“'+work.value.trim()+'”。'+use.selectedOptions[0].textContent+'。能否从一个可验证的小版本开始辅导？';
 brief.close();ask(-1,text);
};
showCase(0);calculate();
