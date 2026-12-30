const find=s=>document.querySelector(s);

const cases=[
 {
  "label": "项目应用",
  "heading": "配置表自动生成",
  "title": [
   "客户改了配置，",
   "还要<em>逐项填表</em>吗？"
  ],
  "intro": "我辅导一家制造企业把 AI 用进日常研发。团队开发的配置表工具已在 <strong>10 个以上项目</strong> 中使用。",
  "noteTitle": "我的辅导重点",
  "note": "我和团队从配置变更入手，逐项明确分工。AI 辅助梳理需求，程序制表，工程师复核。",
  "before": [
   "过去逐项录入",
   "查零件号，填用量"
  ],
  "after": [
   "现在批量生成",
   "工程师复核生成结果"
  ],
  "status": "已投入使用",
  "result": "项目数由使用团队填报。",
  "cta": "咨询企业 AI 落地",
  "message": "你好，我看了配置表批量生成的案例。我们团队也有反复填表、核对数据的工作，想选一个环节试试。需要准备什么脱敏样例，怎样判断结果能用？",
  "option": "重复填表与核对",
  "worksheet": [
   "选一份重复整理的配置表，检查能否批量生成并复核。",
   "准备一份脱敏输入清单、一份人工确认的参考表，再留一组新样本复测。",
   "逐行比对件号、用量和缺项，记录差异及原因。让另一位同事用新样本复做。",
   "业务工程师核对关键字段，使用部门确认结果能否进入下一环节。",
   "生成表、差异清单、复测记录和人工确认意见。"
  ]
 },
 {
  "label": "工程复核",
  "heading": "AI 辅助划分网格",
  "title": [
   "单元检查通过了，",
   "网格为何<em>还要重划</em>？"
  ],
  "intro": "在仿真试点中，AI 辅助生成的网格通过了单元检查，却没有贴合零件表面。工程师对照原始模型，<strong>重划了网格</strong>。",
  "noteTitle": "我的验收原则",
  "note": "既要检查单元形状，也要对照零件轮廓。只看软件的通过提示，就会漏掉图中的偏差。",
  "before": [
   "单元检查通过",
   "局部网格偏离表面"
  ],
  "after": [
   "工程师重划",
   "对照原始几何复核"
  ],
  "status": "完成复核",
  "result": "本次仅确认网格质量，未据此判定仿真结果。",
  "cta": "聊聊 AI 成果验收",
  "message": "你好，我看了网格复核的案例。我们也遇到过软件检查通过、工程师仍不放心的情况。想请你帮我们梳理哪些环节可以用 AI，哪些结果需要人工验收。",
  "option": "AI 工程结果复核",
  "worksheet": [
   "选一项已有人工参考结果的工程任务，明确 AI 可以参与的步骤。",
   "准备脱敏输入、参考模型和适用的工程检查规则，包含一个已知异常。",
   "分别核对软件检查结果和实际工程约束。用已知异常检查能否识别偏差，保留修正前后记录。",
   "工程师按约定检查项复核，专业负责人确认验收范围和仍未验证的部分。",
   "检查清单、偏差说明、修正记录和签发意见。"
  ]
 },
 {
  "label": "内部带教",
  "heading": "工程师带教与工具共享",
  "title": [
   "工具做出来了，",
   "谁来<em>带同事上手</em>？"
  ],
  "intro": "我辅导的研发团队把 <strong>数十款工具和技能</strong> 放进共享库。一位工程师演示了自己的工具，后来还给同事上了课。",
  "noteTitle": "我怎样辅导内部讲师",
  "note": "用同事的难题选题，让工具作者现场演示。课前审课件，课后答疑并提供跟练视频。",
  "before": [
   "工程师演示",
   "用实际任务演示工具"
  ],
  "after": [
   "同事能跟练",
   "内部授课，视频可回看"
  ],
  "status": "已开展带教",
  "result": "同事提出的工具需求已有交付记录。",
  "cta": "咨询企业 AI 内训",
  "message": "你好，我看了工程师带教的案例。团队里已有几位同事会用 AI，但其他人还难以复用。能否围绕一项真实工作设计内训，让骨干学会示范、同事能够独立复做？",
  "option": "内训后的独立复用",
  "worksheet": [
   "选择一项由业务骨干掌握、同事也需要完成的重复工作。",
   "准备一份脱敏示例、一份新任务、操作说明及合格结果样例。",
   "骨干先演示，再由另一位同事用新材料独立完成。记录卡住的步骤、需要求助的地方和结果差异。",
   "由使用者试用，业务专家复核关键结果，培训负责人跟踪独立复做情况。",
   "操作指引、学员独立成果、问题清单和复核记录。"
  ]
 }
];
const headings=["选哪一步","准备什么","如何检查","谁来确认","留下什么"];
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
  find('#intro').innerHTML=d.intro;find('#noteTitle').textContent=d.noteTitle;find('#note').textContent=d.note.replace('。','。\n');
  find('#ask span').textContent=d.cta;
  if(focus)tabs[index].focus({preventScroll:true});
};
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>showCase(i));
  t.addEventListener('keydown',event=>{
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[event.key];
    if(typeof next==='number'){event.preventDefault();showCase(next,true)}
  })
});
const kit=find('#kit'),sel=find('#scenario'),contact=find('#contact'),message=find('#message');
function sheet(){
  const cells=cases[+sel.value].worksheet;
  find('#sheet').innerHTML=cells.map((v,i)=>'<div><dt>'+headings[i]+'</dt><dd>'+v+'</dd></div>').join('');
}
find('#tools').onclick=()=>{sel.value=String(active);sheet();kit.showModal();kit.scrollTop=0};
sel.addEventListener('change',sheet);
function ask(index){
  contactIndex=index;
  find('#ask-title').textContent=cases[index].cta;
  message.value=drafts[index];contact.showModal();message.setSelectionRange(0,0);contact.scrollTop=0;
}
message.addEventListener('input',()=>drafts[contactIndex]=message.value);
showCase(0);
find('#ask').onclick=()=>ask(active);
find('#kitAsk').onclick=()=>{const index=+sel.value;kit.close();showCase(index);ask(index)};
