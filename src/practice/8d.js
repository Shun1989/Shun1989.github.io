const find=s=>document.querySelector(s);

const reports=[
 {id:'8D_03',headline:['报告写着<em>“已关闭”</em>，','为什么还要追问？'],question:'如果由你验收，会先做什么？',choices:['接受关闭结论','追问失效原因'],correct:1,
  issue:'连接器插拔力超上限 12%',
  pages:[
  ['整改报告摘录',['根因','加强管理，规范操作'],['纠正措施','培训操作员'],['验证状态','<span class="stamp ok"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>已关闭</span>']],
  ['AI 初稿 · 按文中记录还原',['提取的根因','加强管理，规范操作'],['根因归类','体系 / 管理类'],['归并结果','<span class="quote">重复出现</span>']],
  ['我的复核 · 追溯原文',['原验证状态','已关闭'],['复核标记','<span class="stamp flag">根因待补</span>'],['会上追问','插拔力为什么超限？请出示验证数据。']]],
  notes:[
  ['我给 AI 的复核规则','保留原始状态，另列证据缺口。质量负责人再对照原文和验证记录，判断整改是否有效。'],
  ['初稿把管理要求当成了失效原因','AI 把“加强管理”归入管理类，还把它计入了重复问题。这样的归类解释不了插拔力为什么超限。'],
  ['保留“已关闭”，另标“根因待补”','我让 AI 单列这类笼统表述，排除在重复根因统计之外。工程师再核对原因验证记录和整改前后的测试数据。']],
  answers:[
  ['原文可以照录，验收还缺依据','“培训操作员”说明做了什么，却没解释插拔力为何超限。请责任人补充失效原因和整改前后的测试记录。'],
  ['保留原状态，单列“根因待补”','“加强管理”解释不了插拔力为何超限。请工程师找出具体原因，用整改前后的测试数据验证。']]},
 {id:'8D_07',headline:['验证状态<em>空着</em>，','能算作“验证中”吗？'],question:'汇报进度时，你会怎样处理？',choices:['单列为缺项','归入验证中'],correct:0,
  issue:'线束针脚歪斜，装配干涉',
  pages:[
  ['跟踪表摘录',['根因','注塑镶件松动'],['纠正措施','加防松胶，每 200 件抽检'],['验证状态','<span class="blank">原栏空白</span>']],
  ['AI 初稿 · 按文中记录还原',['原验证状态','空白'],['初稿处理','跳过空白字段'],['汇报遗漏','<span class="quote">未列出这份缺项报告</span>']],
  ['我的复核 · 追溯原文',['原验证状态','空白'],['复核标记','<span class="stamp flag">状态缺项</span>'],['会上追问','验证做了吗？抽检结果和批次记录在哪里？']]],
  notes:[
  ['我怎样用 AI 核对进度','我让 AI 把每份报告的编号和状态原文一起列出来，再逐份核对，避免汇报时漏掉空白项。'],
  ['状态没填，初稿也没提醒','AI 跳过了空白字段，汇总时看不出这份报告还缺信息。管理者无法从空白判断验证进度。'],
  ['空白状态要在汇报中单列','我让 AI 保留空白原值，再加上“状态缺项”标记。由责任人补充验证进度和对应记录。']],
  answers:[
  ['单列缺项，才能跟进','我让 AI 把这份报告列入待核清单。质量负责人查到验证记录后，再更新进度。'],
  ['空白不能证明验证已经开始','把它算进“验证中”会让汇报多出一项未经证实的进度。应先标记缺项，再请责任人核对。']]}
];
let current=0,choice=-1;
const tabs=Array.from(document.querySelectorAll('[role=tab]')),options=Array.from(document.querySelectorAll('.choice')),panels=Array.from(document.querySelectorAll('[role=tabpanel]'));
const report=()=>reports[current];
function stage(index,focus=false){
  const r=report();
  tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(index===i));t.tabIndex=i===index?0:-1;panels[i].hidden=i!==index});
  if(focus)tabs[index].focus({preventScroll:true});
  const message=index===2&&choice>=0?r.answers[choice]:r.notes[index];
  find('#feedback-title').textContent=message[0];
  find('#feedback').textContent=message[1];
}
function start(){
 const r=report();choice=-1;
 find('#number').textContent=r.id;
 find('#question').innerHTML=r.headline.map(x=>'<span>'+x+'</span>').join('');
 find('#vote').textContent=r.question;
 options.forEach((o,i)=>{o.textContent=r.choices[i];o.setAttribute('aria-pressed','false')});
 panels.forEach((panel,i)=>{
  const [label,...rows]=r.pages[i];
  panel.innerHTML='<div class="inside">'+label+'</div><h2 class="issue">'+r.issue+'</h2><dl>'+rows.map(([k,v])=>'<div class="row"><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
 });
 stage(0);
}
options.forEach((o,i)=>o.addEventListener('click',()=>{
 choice=i;options.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));stage(2)
}));
tabs.forEach((t,i)=>{
 t.addEventListener('click',()=>stage(i));
 t.addEventListener('keydown',e=>{
 const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
 if(typeof next==='number'){e.preventDefault();stage(next,true)}
 });
});
find('#swap').onclick=()=>{current=1-current;start()};
const promptBase=find('#prompt').value;
const exercise="【以下两条是教学样例，请按上述规则复核】\n\n报告编号 8D_03\n问题描述　连接器插拔力超上限 12%\n根因　加强管理，规范操作\n纠正措施　培训操作员\n验证状态　已关闭\n\n报告编号 8D_07\n问题描述　线束针脚歪斜装配干涉\n根因　注塑镶件松动\n纠正措施　加防松胶，每 200 件抽检\n验证状态　";
find('#examples').onchange=e=>{
  const prompt=find('#prompt');
  prompt.value=promptBase+(e.target.checked?'\n\n'+exercise:'');
  find('[data-copy=prompt]').textContent=e.target.checked?'复制指令和样例':'复制复核指令';
  prompt.scrollTop=e.target.checked?prompt.scrollHeight:0
};
find('#tools').onclick=()=>find('#kit').showModal();
find('#ask').onclick=()=>find('#contact').showModal();
start();
