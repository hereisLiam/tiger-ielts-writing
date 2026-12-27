const modules=['审题训练','观点生成','立场与提纲','五步逻辑链','让步与反驳','逻辑找错','同义替换','题目改写','独立写作'],desc=['圈出关键词，读懂题目要求','从不同角度寻找论证思路','确定立场，安排段落分工','句子排序、例证辨析与自主展开','承认合理之处，再回应局限','找出论证中的漏洞并修正','辨析词义与语境搭配','保留原意，改变表达方式','整合提纲，完成英文作文'],colors=['ffe0de,c73e4f','fff0cc,b87309','d8f0e9,197e70','e3e8ff,4f5eba','f2e3fc,834db1','ffead8,b95a21','ddf1fb,247199','ffe1ea,c24270','e6f1d7,52782a'],paths=['M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M7 10h6M10 7v6','M9 18h6M10 21h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7z','M5 4h14v17H5zM9 2h6v4H9zM8 11h8M8 15h5','M9 6V2h6v5H9zM12 7v5M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z','M3 4h14v11H9l-5 4v-4H3zM20 8h2v13l-5-3h-5M7 9h6','M12 2l10 18H2zM12 9v4M12 16v.2','M3 7h17l-4-4M21 17H4l4 4','M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8','M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h7']
let state={id:0,m:0,logs:{}},local=true
try{state=JSON.parse(localStorage.tigerlab1||"null")||state}catch{local=false}
if(!bank[state.id])state.id=0
for(const key of Object.keys(state.logs))if(!/^\d+$/.test(key)||!bank[key])delete state.logs[key]
let page=0,filter=0,id,m,q,d,timer
const $=s=>document.getElementById(s),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),promptOf=x=>x[3].replaceAll('/',''),num=n=>String(n+1).padStart(2,'0'),count=i=>Object.keys(state.logs[i]?.done||{}).length,btn=(label,action,c='soft')=>'<button class="'+c+'" onclick="'+action+'">'+label+'</button>',primary=(l,a)=>btn(l,a,'primary'),icon=i=>{let [bg,c]=colors[i].split(',');return '<span class=ico style="background:#'+bg+'"><svg width=28 height=28 viewBox="0 0 24 24" fill=none stroke="#'+c+'" stroke-width=1.85 stroke-linecap=round stroke-linejoin=round><path d="'+paths[i]+'"/></svg></span>'}
function toast(msg){$('alert').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('alert').textContent='',3000)}
function save(){try{localStorage.tigerlab1=JSON.stringify(state);local=true}catch{local=false;toast('存储不可用，请及时导出练习记录')}}
function go(p){page=p;render();scrollTo(0,0)}
function start(i=state.id,j=state.m){if(!Number.isInteger(i)||!bank[i])i=state.id;state.id=i;state.m=j;state.logs[i]??={done:{},wrong:{},marks:[]};save();go(3)}
function render(){
id=state.id;m=state.m;q=bank[id];d=state.logs[id]
$('nav').innerHTML=['训练首页','写作题库','学习记录'].map((v,i)=>btn(v,'go('+i+')',page===i?'active':'')).join('')+btn('写作台','start(state.id,8)',page===3&&m===8?'active':'')
$('app').innerHTML=[home,library,historyView,practice][page]()+'<footer>TIGER IELTS　 /　 '+(local?'进度保存在当前浏览器':'存储不可用，请导出备份')+'</footer>'
}
function unitName(i,j){return coached(i)&&meta[i].kind>=4&&+j===4?'条件与补充':modules[j]}
function home(){return `<div class=hero><div class=art><svg viewBox="0 0 420 260" fill=none stroke="#ef6577" stroke-linecap=round stroke-width=3><path d="M53 56l5 17 16 5-16 4-5 17-4-17-17-4 17-5zM361 144l5 16 14 4-14 4-5 16-4-16-15-4 15-4z" fill="#fff7dc"/><path d="M63 196Q12 186 28 169T45 196Q29 225 2 217M355 63l15-16M364 76l22-4M341 51l4-15"/></svg><img src=logo.jpg alt="Tiger IELTS 虎虎雅思"></div><div class=eyebrow>IELTS WRITING　 /　 TASK 2</div><h1>大作文训练室</h1><p>${d?q[0]+' · 已完成 '+count(id)+' / 9 项训练':'先想清楚，再写明白。'}</p><div class=line>${primary(d?'继续训练　→':'开始训练　→','start()')}${btn('题库 · '+bank.length+' 题','go(1)')}</div></div>
<div class="row wrap section"><h3>机经精讲 · 共 26 批</h3><div class="line wrap"><select aria-label="选择精讲批次" id=lessonBatch>${batches().map((v,i)=>'<option value='+(i+1)+(filters.source===v?' selected':'')+'>'+v+' · '+(i*10+1)+'–'+Math.min(i*10+10,extra.length)+'</option>').join('')}</select>${primary('进入精讲 →',"openBatch(+$(&quot;lessonBatch&quot;).value)")}</div></div><div class="quick row"><div><small>当前练习　</small><strong>${q[0]}</strong>　<span class=muted>${q[1]}</span></div><div class="line wrap">${btn('换一题 ↻','swapTopic()','subtle')}${btn('练五步逻辑链 →','start(state.id,3)','jump')}</div></div>
<div class="row section"><h2>专项训练</h2><div class=tabs>${['全部','思维','逻辑','语言','实战'].map((x,i)=>btn(x,'filter='+i+';render()',filter===i?'active':'')).join('')}</div></div>
<div class=grid>${modules.map((x,i)=>filter&&filter!==[1,1,1,2,2,2,3,3,4][i]?'':btn(icon(i)+'<div><div class=num>TRAINING　'+num(i)+'</div><h3>'+unitName(id,i)+'</h3><p>'+(i===4&&coached(id)&&meta[id].kind>=4?'检验适用情境，补足题目要求':desc[i])+'</p></div><span class=arrow>'+(d?.done[i]?'✓':'↗')+'</span>','start(state.id,'+i+')','card')).join('')}</div>`}
function swapTopic(){if(following()===id)return toast('当前筛选仅一题，可返回题库调整');state.id=following();state.m=state.logs[state.id]?.last||0;save();render()}
function entry(x,i){return btn('<div class="row wrap"><h3>'+x[0]+'</h3><small>'+(coached(i)?'机经 '+(i-baseSize+1)+' · ':'')+x[1]+' · '+kinds[meta[i].kind]+' · '+meta[i].topic+' · '+meta[i].level+'</small></div><p>'+promptOf(x)+'</p><div class=row><small>已完成 '+count(i)+' / 9</small><b>进入训练 →</b></div>','start('+i+','+(state.logs[i]?.last||0)+')','entry')}
function retry(i,j){
 let x=state.logs[i]
 if(coached(i))delete x[({0:"scope",5:"fault",6:"lex"})[j]]
 if(j===3){x.level=x.sortError?0:1;if(x.sortError){x.seq=[];x.shuffle=newOrder(5);delete x.sorted}else delete x.example}
 if(j===4)delete x.rebut
 if(j===5)delete x.detect
 if(j===0){delete x.task;delete x.answer0;delete x.check;x.marks=[]}
 if(j===6)delete x.answer6
 delete x['mixQuiz'+j];start(i,j)
}
function historyView(){let ids=Object.keys(state.logs),errors=ids.flatMap(i=>Object.keys(state.logs[i].wrong).filter(j=>state.logs[i].wrong[j]).map(j=>btn(bank[i][0]+' · '+unitName(i,j)+' ↗','retry('+i+','+j+')')))
return '<div class="row wrap"><h2>学习记录</h2>'+btn('导出全部练习','download()')+'</div>'+review()+'<div class=panel><h3>待复习 · '+errors.length+'</h3><div class="line wrap">'+(errors.join('')||'暂时没有待复习的题目。答错后重新答对即可移出。')+'</div></div>'+(ids.map(i=>entry(bank[i],+i)).join('')||'<div class=panel>'+primary('开启第一次训练 →','start()')+'</div>')}
function download(){
 const lines=Object.entries(state.logs).map(([i,x])=>[bank[i][0]+' · '+bank[i][1],promptOf(bank[i]),'完成项目　'+Object.keys(x.done).map(j=>unitName(i,j)).join('、'),'待复习　'+Object.keys(x.wrong).filter(j=>x.wrong[j]).map(j=>unitName(i,j)).join('、'),...(x.draft?['五步初稿\n'+x.draft.join('\n')]:[]),...(i>=baseSize?['题干标注　'+x.marks.slice().sort((a,b)=>a-b).map(k=>promptOf(bank[i]).split(/\s+/)[k]).join(' ')]:[]),...['审题提醒','原文短语','替换表达','思路一','思路二','stance',...outline,...chain,'让步','反驳','适用范围','补充论证','修改后的论证','造句练习','英文改写','英文作文'].filter(k=>x[k]).map(k=>(k==='stance'?'表态':k)+'　'+x[k])].join('\n\n'))
 if(!lines.length)return toast('先试着完成一项练习吧')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n\n──────────────\n\n')],{type:'text/plain'}));a.download='Tiger-IELTS-练习记录.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)
}
const chain=['立场','论点','解释','举例','总结'],outline=['开头回应','第一段要点','第二段要点','结尾判断']
function put(k,v){d[k]=v;if(typeof v==='string'&&!v.trim())delete d.done[m];if(m===3&&d.draft&&chain.includes(k))updateDraft(k);save()}
function field(k,h='',n=2){return '<label>'+k+'<textarea rows='+n+' placeholder="'+h+'" oninput="put(this.parentNode.firstChild.textContent,this.value);words()">'+esc(d[k])+'</textarea></label>'}
function words(){if($('wc'))$('wc').textContent=(d['英文作文']?.match(/[a-zA-Z]+(?:[-’'][a-zA-Z]+)*/g)||[]).length+' words'}
function details(l,s){return '<details><summary>'+l+'</summary>'+s+'</details>'}
function mark(i){d.marks=d.marks.includes(i)?d.marks.filter(x=>x!==i):d.marks.concat(i);delete d.check;delete d.done[0];save();render()}
function grade(ok){
 if(m===3){
 d.sortError??=false
 if(d.sorted)d.sortError=d.seq.some((x,i)=>x!==i)
 d.wrong[m]=d.sortError||d.example>0
 }else d.wrong[m]=!ok;
 if(!ok||d.wrong[m])delete d.done[m];save();render()}
function checkMarks(){if(!d.marks.length||!d.answer0)return toast('请先标注题干并选择写作任务');d.check=true;grade(q[3].split('/').every((x,i)=>d.marks.includes(i)===(i%2===1))&&d.answer0===q[4])}
function choose(i){d['answer'+m]=choices()[i];if(!m){delete d.check;delete d.done[m];save();render()}else grade(d['answer'+m]===correct())}
function correct(){return m===0?q[4]:q[13]}
function choices(){let a=m===0?[q[4],q[5],['比较线上和线下购物的优缺点。','说明教育年限越长是否越好。','讨论政府如何限制职场冒险。','分析手机带来的好处，再提出解决办法。','只需说明出国工作对本国经济是否有利。','分析人们改用替代疗法的成因并提出对策。','讨论是否应该完全取消课后作业。','比较火车与汽车哪种出行体验更好。'][id]]:[q[13],q[14]];return order('mixQuiz'+m,a.length).map(i=>a[i])}
function quiz(){let ans=d['answer'+m],show=m?!!ans:d.check;return choices().map((v,i)=>btn('ABC'[i]+'　'+v,'choose('+i+')','choice '+(ans===v?'selected':''))).join('')+(m?'':btn('核对关键词和任务','checkMarks()'))+(show?'<div class="note '+(d.wrong[m]?'bad':'good')+'">'+(d.wrong[m]?'再试一次。':'回答正确。')+(m===0?(d.answer0===q[4]?'写作任务判断正确。':'再读题尾，看看是否漏了比较或第二问。'):'“'+q[12]+'” 在这里可用 “'+q[13]+'” 表达。另一个选项 “'+q[14]+'” 改变了原意。')+'</div>':'')}
function hint(){put('hint',Math.min(2,(d.hint||0)+1));render()}
function work(){return previous(['英文改写',...outline,...chain,'让步','反驳','适用范围','补充论证'])+'<div class=row><span id=wc></span><span id=clock></span>'+btn(d.end?'暂停':'开始计时','toggleClock()')+'</div>'+field('英文作文','建议至少 250 词，段落间空行。',15)+details('交卷前检查','是否回答了全部问题？\n每段是否有具体理由和相符的例子？\n是否保留了题目中的限定词？\n检查主谓一致、冠词和句子边界。')+btn('导出练习','download()')
}
function previous(keys){let t=keys.filter(k=>d[k]).map(k=>k+' · '+esc(d[k])).join('\n');return t?details('查看我的思路',t):''}
function setStance(i){put('stance',['同意','部分同意','不同意'][i]);render()}
function remain(){return d.end?Math.max(0,Math.ceil((d.end-Date.now())/1000)):d.left??2400}
function tick(){if(!$('clock'))return;let s=remain();$('clock').textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'时间到';if(!s&&d.end){d.left=0;put('end',0);render()}}
function toggleClock(){if(d.end){d.left=remain();put('end',0)}else put('end',Date.now()+(d.left||2400)*1000);render()}
setInterval(tick,1000)
function finish(){
if(id<baseSize&&[0,6].includes(m)&&(d.wrong[m]!==false||(!m&&!d.check)))return toast('请先核对并答对选择题')
if([...document.querySelectorAll('textarea')].some(t=>!t.value.trim()))return toast('请先填写本项的练习内容')
d.done[m]=true;if(m===8&&d.end){d.left=remain();d.end=0}save();if(m<8)start(id,m+1);else go(2)}
function practice(){const titles=modules.slice();if(coached(id)&&meta[id].kind>=4)titles[4]='条件与补充';d.last=m;save();return `<div class="row wrap">${btn('← 写作题库','go(1)','')}<select aria-label="切换题目" onchange="start(+this.value,m)">${bank.map((x,i)=>'<option value='+i+(id===i?' selected':'')+'>'+(i<baseSize?'原有 '+(i+1):'机经 '+(i-baseSize+1))+' · '+x[0]+'</option>').join('')}</select></div><div class=workspace><div class="panel left"><div class="row wrap"><span class=pill>${q[1]}</span><small>${id>=baseSize?(m===0?meta[id].topic:kinds[meta[id].kind])+' · '+meta[id].level:q[2]}</small></div>${m===0?'<h3>'+q[0]+'</h3><p class=muted>先圈出关键词，再判断题目要求。</p>':'<div class=english>'+promptOf(q)+'</div>'}${id>=baseSize&&(meta[id].editNote||meta[id].type!==q[2])?details(meta[id].editNote?.startsWith('原文')?'题意待核 · 查看说明':'查看平台原文与教学调整',meta[id].type+' · '+meta[id].sourcePrompt+'\n'+(meta[id].editNote||'按英文设问重新分类。')):""}<small>本题进度　${count(id)} / 9</small><div class=track><i style="width:${count(id)/9*100}%"></i></div><div class=steps>${titles.map((v,i)=>btn((d.done[i]?'✓ ':num(i)+' ')+v,'start(state.id,'+i+')',i===m?'active':d.done[i]?'done':'')).join('')}</div></div>
<section class="panel training"><div class=row><div class=line>${icon(m)}<div><small>TRAINING　${num(m)}</small><h3>${titles[m]}</h3></div></div>${btn(d.saved?.[m]?'★ 已收藏':'☆ 收藏','pin()','savebtn')}</div>${coached(id)?coach():lesson()}<div class=actions>${primary(m===8?'完成写作':(id<baseSize||coached(id))&&m===3&&d.level!==2?'下一步 →':'完成并继续 →',coached(id)?'coachNext()':'proceed()')}${m<8?btn('跳过本项','start(state.id,m+1)'):''}${btn('换题练同一项 ↗','nextTopic()','subtle')}</div><p class=muted>${[1,2,7,8].includes(m)||m===4&&coached(id)||m===3&&d.level===2?'开放题仅记录完成进度。写完后，试着向同学解释自己的选择。':'选择题自动核对，可重复作答。'}</p></section></div>`}
const initialRender=render
render=()=>{initialRender();words();tick();let el=document.querySelector('.steps .active');if(el)el.parentNode.scrollLeft=Math.max(0,el.offsetLeft-el.parentNode.offsetLeft-38)}
render()
