const find=s=>document.querySelector(s);

const lessons=[
 {
  "label": "做简报",
  "title": [
   "用 AI 读三份周报，",
   "一页看清<em>交付风险</em>"
  ],
  "intro": "我教你用 AI 写经营简报、核对关键数字，再为团队选一项试点，写清怎样验收。",
  "key": "降低误判交期的风险",
  "value": "开会前看清还有多少货没放行、谁去核实，销售就能避免过早承诺交期。",
  "output": "一页简报模板和可复用的 AI 指令",
  "subject": "经营简报",
  "message": "你好，我想为管理层安排 AI 实战课。我们每周要汇总多个部门的报告，想用脱敏周报练习做一页决策简报、核实关键数字。能否聊聊课程安排？"
 },
 {
  "label": "查证据",
  "title": [
   "生产说全部完工，",
   "就能<em>承诺发货</em>吗？"
  ],
  "intro": "我教你把 AI 的结论拆成事实和推断，回查原文，再给出能向客户承诺的条件。",
  "key": "对外答复有据可查",
  "value": "请质量负责人核实放行记录。销售有了依据，再和客户讨论一次发齐还是分批发。",
  "output": "一份关键结论复核清单",
  "subject": "复核判断",
  "message": "你好，我看了周五发货的试学例子。想让管理层练习回查 AI 结论、识别证据缺口，明确哪些决定需要人来确认。能否围绕我们的业务场景安排内训？"
 },
 {
  "label": "定试点",
  "title": [
   "AI 出稿很快，",
   "值得<em>全公司推广</em>吗？"
  ],
  "intro": "我带你选一项重复工作，先定质量标准，再把准备、出稿和复核的总用时与原流程比较。",
  "key": "判断是否值得继续投入",
  "value": "换一位同事，用新材料再做一次。对比质量和总用时，再决定是否扩大试点。",
  "output": "一张带计算公式的试点验收表",
  "subject": "试点验收",
  "message": "你好，我们想选一个部门先试 AI，管理层需要学会选场景、定验收标准、判断是否值得推广。可以用一项脱敏业务任务安排实战课吗？"
 }
];
const tabs=[...document.querySelectorAll('[role=tab]')],panels=[...document.querySelectorAll('[role=tabpanel]')];
let active=0;
function showLesson(index,focus=false){
 const lesson=lessons[index];active=index;
 tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;panels[i].hidden=i!==index});
 find('#question').innerHTML=lesson.title.map(t=>'<span>'+t+'</span>').join('');
 for(const id of ['intro','key','value','output'])find('#'+id).textContent=lesson[id];
 if(focus)tabs[index].focus({preventScroll:true})
}
tabs.forEach((t,i)=>{
 t.onclick=()=>showLesson(i);
 t.onkeydown=e=>{const nx={Home:0,End:2,ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3}[e.key];if(typeof nx==='number'){e.preventDefault();showLesson(nx,true)}}
});
function selectPair(a,b,idx){[a,b].forEach((s,i)=>find(s).setAttribute('aria-pressed',String(i===idx)))}
function query(better){
 selectPair('#plain','#better',+better);
 find('#prompt').textContent=better?'对照完工量和放行量，指出缺口和核实人。':'帮我把三个部门的周报总结一下。';
 find('#resultTitle').textContent=better?'简报示例':'普通摘要';
 find('#answer').textContent=better?'质量周报显示，180 件待复检。请质量负责人确认时间，再答复销售。':'订单已全部完工，质量部门还有复检任务，销售正在跟进发货。';
}
find('#plain').onclick=()=>query(false);find('#better').onclick=()=>query(true);
function judge(ok){
 selectPair('#accept','#pause',+ok);find('#decision').classList.toggle('negative',!ok);
 find('#decision').innerHTML=ok?'<b>先确认剩余 180 件。</b> 请质量负责人说明何时完成复检，再由销售确认是否分批发货。':'<b>完工数据不足以支撑承诺。</b> 只有 820 件已放行，另有 180 件复检时间未定。';
}
find('#accept').onclick=()=>judge(false);find('#pause').onclick=()=>judge(true);
const mins=find('#mins'),verified=find('#verified');
function calculate(){
 const m=Number(mins.value),saving=60-10-m;
 find('#duration').textContent=m+' 分钟';mins.setAttribute('aria-valuetext',m+' 分钟');
 find('#metric').textContent=saving<0?'额外用时':'净省时间';
 find('#gain').textContent=Math.abs(saving)+' 分钟';find('#gain').classList.toggle('over',saving<0);
 find('#formula').textContent='60 − 10 − '+m+' = '+(saving<0?'−'+Math.abs(saving):saving)+' 分钟';
 const msg=find('#check'),ok=verified.checked&&saving>0;
 msg.classList.toggle('negative',!ok);
 msg.innerHTML=!verified.checked?'<b>先补证据。</b> 关键数字的来源还没核实，暂缓推广。':saving<=0?'<b>先改流程。</b> 算上复核时间后没有节时，先找出哪一步最费时。':'<b>可以扩大验证。</b> 本次净省 '+saving+' 分钟。请另一位同事换一份材料复做，再决定是否推广。';
}
mins.oninput=calculate;verified.onchange=calculate;calculate();
const contact=find('#contact'),kit=find('#resources'),message=find('#message'),drafts=lessons.map(d=>d.message),topics=[...document.querySelectorAll('[data-theme-index]')];
let intent=0;
function topic(index){
 intent=index;
 topics.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===index)));
 message.value=drafts[index];message.setSelectionRange(0,0);message.scrollTop=0
}
topics.forEach((b,i)=>b.onclick=()=>topic(i));message.oninput=()=>drafts[intent]=message.value;
function ask(){topic(active);contact.showModal();contact.scrollTop=0}
find('#ask').onclick=ask;
find('#tools').onclick=()=>{kit.showModal();kit.scrollTop=0};
find('#talk').onclick=()=>{kit.close();ask()};
