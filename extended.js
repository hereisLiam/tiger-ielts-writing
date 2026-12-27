const baseSize=bank.length, kinds=['观点型','好坏型','比较型','讨论型','报告型','混搭型']
extra.forEach(r=>bank.push([r.title,'九分学长 · '+r.id,kinds[r.kind],r.prompt]))
const baseKinds=[0,0,2,5,3,1,4,0], baseTopics=['消费与广告','教育与学习','工作与经济','家庭与成长','工作与经济','健康与运动','教育与学习','城市与交通']
const meta=bank.map((x,i)=>extra[i-baseSize]||{kind:baseKinds[i],topic:baseTopics[i],level:['进阶','挑战','进阶','进阶','挑战','基础','基础','进阶'][i]})
const filters={search:'',source:'',type:'',topic:'',level:'',progress:''}
let sheet=0
function matches(){
 const f=filters
 return bank.map((x,i)=>i).filter(i=>{
 const r=meta[i],x=bank[i]
 return (!f.source||coached(i)&&f.source==='精讲第'+batchNo(i)+'批'||f.source===(i>=baseSize?'九分学长':'原有精讲'))&&(!f.type||f.type===kinds[r.kind])&&(!f.topic||f.topic===r.topic)&&(!f.level||f.level===r.level)&&(!f.progress||f.progress===(count(i)===9?'已完成':state.logs[i]?'练习中':'未开始'))&&[x[0],x[1],promptOf(x),r.topic,...r.angles||[]].join(' ').toLowerCase().includes(f.search.trim().toLowerCase())
 })
}
function picker(key,name,values){
 return '<select aria-label="'+name+'" onchange="filters.'+key+'=this.value;searchBank(0)"><option value="">全部'+name+'</option>'+values.map(v=>'<option '+(filters[key]===v?'selected':'')+'>'+v+'</option>').join('')+'</select>'
}
function library(){
 return '<div class="row wrap"><h2>写作题库</h2><small>252 道机经（已精讲 '+Object.keys(deep).length+' 道） · 原有 8 道</small></div><div class="browse section"><input type=search aria-label="搜索题库" placeholder="搜索标题、英文或编号" value="'+esc(filters.search).replaceAll('"','&quot;')+'" oninput="filters.search=this.value;searchBank(0)">'+picker('source','来源',['九分学长','原有精讲',...batches()])+picker('type','题型',kinds)+picker('topic','话题',[...new Set(meta.map(r=>r.topic))])+picker('level','难度',['基础','进阶','挑战'])+picker('progress','进度',['未开始','练习中','已完成'])+'</div><p class=muted>机经按英文设问分类，未核实具体考期。难度参考题长、限定词和任务数量。</p><div id=results>'+resultList()+'</div>'
}
function resultList(){
 const ids=matches(),pages=Math.ceil(ids.length/12)
 sheet=Math.max(0,Math.min(sheet,pages-1))
 return '<div class="row wrap"><strong>'+ids.length+' 道题</strong><div class=line>'+btn('清空筛选','clearFilters()','subtle')+(ids.length?primary('随机练习','drawOne()'):'')+'</div></div>'+(ids.length?ids.slice(sheet*12,sheet*12+12).map(i=>entry(bank[i],i)).join(''):'<div class=panel>没有符合条件的题目，试试减少筛选条件。</div>')+(pages>1?'<div class="line section wrap">'+(sheet?btn('上一页','turn(-1)'):'')+'<select aria-label="跳页" onchange="turn(+this.value-sheet)">'+Array.from({length:pages},(_,i)=>'<option value='+i+(i===sheet?' selected':'')+'>第 '+(i+1)+' / '+pages+' 页</option>').join('')+'</select>'+(sheet+1<pages?btn('下一页','turn(1)'):'')+'</div>':'')
}
function clearFilters(){Object.keys(filters).forEach(k=>filters[k]='');sheet=0;render()}
function searchBank(p){sheet=p;$('results').innerHTML=resultList()}
function turn(n){searchBank(sheet+n);scrollTo(0,0)}
function drawOne(){const a=matches();if(a.length)start(a[Math.floor(Math.random()*a.length)],0)}
function following(){
 const ids=matches(),at=ids.indexOf(id)
 if(at<0||!ids.length)return (id+1)%bank.length
 return ids[(at+1)%ids.length]
}
