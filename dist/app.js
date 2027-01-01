'use strict';
const $=id=>document.getElementById(id);
const paths={
  menu:'M3 4h18v16H3zM9 4v16',
  sorting:'M4 19V9M10 19V4M16 19v-6M22 19V7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  list:'M3 8h6v8H3zM15 8h6v8h-6zM9 12h6',stack:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  queue:'M3 5h18M3 19h18M4 10h2v4H4zM11 10h2v4h-2zM18 10h2v4h-2z',
  tree:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM5 16v-4h14v4M12 8v4',
  pointer:'m4 3 16 7-7 3-3 7zM13 13l7 7',lp:'M3 3v18h18M6 15l5-6 4 3 6-8',
  down:'m6 9 6 6 6-6',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.1',
  shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
  edit:'m15 5 4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  chart:'M4 20V10h3v10zm7 0V4h3v16zm7 0V7h3v13z',
  zoom:'M9 4H4v5M15 4h5v5M9 20H4v-5m11 5h5v-5',close:'M5 5l14 14M5 19 19 5',
  code:'m7 6-6 6 6 6m10-12 6 6-6 6M14 4l-4 16',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  play:'M6 4v16l13-8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',prev:'M6 5v14M18 5 9 12l9 7z',next:'M18 5v14M6 5l9 7-9 7z',
  bulb:'M9 18h6M10 21h4M9 15C9 13 5 12 5 8a7 7 0 1 1 14 0c0 4-4 5-4 7z',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  bars:'M4 19v-4M11 19V9M18 19V4'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="ic '+k+'"><path d="'+paths[k]+'"/></svg>';
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function button(id,k,label,show=false){
 const el=$(id); el.innerHTML=icon(k)+(show?'<span>'+label+'</span>':''); el.title=label;el.setAttribute('aria-label',label);
}
function read(key){try{return localStorage.getItem('ab-'+key)}catch{return null}}
function save(key,value){try{localStorage.setItem('ab-'+key,value)}catch{}}
let lang=['fr','ar'].includes(read('lang'))?read('lang'):'en';
let dark=read('theme')==='dark';
const L=(...text)=>text[['en','fr','ar'].indexOf(lang)];
const nameOf=k=>L(...labels[k]);
const sorts=['bubble','selection','insertion','quick'], structures=['list','stack','queue','tree'];
const topics=[...sorts,'search',...structures,'pointer','lp','bfs','dfs','dijkstra'];
const current=()=>topics.includes(location.hash.slice(1))?location.hash.slice(1):'bubble';
let kind=current(),frames=[],pos=0,timer=null;
const isSort=()=>sorts.includes(kind), bars=()=>isSort()||kind==='search';
const initial=[64,38,82,46,95,27,73,52,87,35];
const inputs={quick:[33,71,16,82,40,25,60,54],bubble:[...initial],selection:[...initial],insertion:[...initial],search:[10,16,24,31,39,48,55,69,76,88],list:[12,35,48,62],queue:[14,22,31,48,67],stack:[12,25,38,51],tree:[50,28,76,14,39,61,87],pointer:[12,25]};
let target=55;
const examples=[
 {goal:'max',c:[3,2],rows:[[1,1,'<=',4],[1,0,'<=',2],[0,1,'<=',3]]},
 {goal:'min',c:[2,3],rows:[[1,1,'>=',4],[1,2,'>=',6]]}
];
let model=examples[0],sample=0;
const fmt=n=>Number.isFinite(n)?String(+n.toFixed(5)):'–';
const resultText=f=>'x₁ = '+fmt(f.solution[0])+', x₂ = '+fmt(f.solution[1])+', Z = '+fmt(f.z);
function build(reset=true){
 stop();
 const input=inputs[kind];
 frames=isGraph()?graphTrace(kind,graph):isSort()?sortTrace(kind,input):kind==='search'?searchTrace(input,target):kind==='pointer'?pointerTrace(input):kind==='lp'?simplex(model):structureTrace(kind,input);
 pos=reset?0:Math.min(pos,frames.length-1);
 $('seek').max=frames.length-1;
 renderCode(); draw();
}
function layout(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('lang').value=lang; $('lang').ariaLabel=L('Language','Langue','اللغة');
 theme();
 button('menu','menu',L('Toggle menu','Afficher ou masquer le menu','القائمة'));
 button('closeSide','close',L('Close','Fermer','إغلاق'));
 button('help','help',L('Quick guide','Guide rapide','دليل سريع'),true);
 if (!inLab()) return;
 $('labTitle').textContent=nameOf(kind);
 const hard=['lp','pointer','tree','quick','dijkstra'].includes(kind);
 $('level').innerHTML=icon('bars')+(hard?L('Intermediate','Intermédiaire','متوسط'):L('Easy','Facile','سهل'));
 $('level').className=hard?'medium':'';
 $('description').textContent=L(...descriptions[kind]);
 button('shuffle','shuffle',isGraph()?L('New graph','Autre graphe','رسم جديد'):kind==='lp'?L('Example','Exemple','مثال'):L('Shuffle','Mélanger','خلط'),true);
 button('edit','edit',isGraph()?L('Edit graph','Modifier','تعديل الرسم'):bars()?L('Edit array','Modifier','تعديل المصفوفة'):kind==='lp'?L('Edit model','Modifier','تعديل النموذج'):L('Edit values','Modifier','تعديل القيم'),true);
 $('visualTitle').innerHTML=icon('chart')+L('Visualization','Visualisation','التمثيل المرئي');
 button('zoom','zoom',L('Expand','Agrandir','تكبير'));
 $('codeTitle').innerHTML=icon('code')+L('Code','Code','الكود');
 const old=$('syntax').value;
 $('syntax').innerHTML=Object.keys(snippets[kind]).map(k=>'<option value="'+k+'">'+(k==='Pseudo'?L('Pseudocode','Pseudo-code','شبه كود'):k)+'</option>').join('');
 if(Object.hasOwn(snippets[kind],old)) $('syntax').value=old;
 $('syntax').ariaLabel=L('Code language','Langage','لغة البرمجة');
 button('copy','copy',L('Copy code','Copier le code','نسخ الكود'));
 button('prev','prev',L('Previous step','Étape précédente','الخطوة السابقة'));
 button('next','next',L('Next step','Étape suivante','الخطوة التالية'));
 button('reset','reset',L('Restart','Recommencer','إعادة'));
 $('seek').ariaLabel=L('Step','Étape','الخطوة'); $('speed').ariaLabel=L('Speed','Vitesse','السرعة');
 $('stepTitle').innerHTML=icon('bulb')+L('Step explanation','Explication de l’étape','شرح الخطوة');
 $('metricsTitle').innerHTML=icon('clock')+(kind==='lp'?L('Model','Modèle','النموذج'):L('Complexity','Complexité','التعقيد'));
}
function theme(){
 document.documentElement.classList.toggle('dark',dark);
 button('theme',dark?'sun':'moon',dark?L('Light mode','Mode clair','المظهر الفاتح'):L('Dark mode','Mode sombre','المظهر الداكن'));
}
function sourceText(){
 return snippets[kind][$('syntax').value].replace('A_VAL',inputs.pointer[0]).replace('B_VAL',inputs.pointer[1]);
}
function renderCode(){
 $('code').innerHTML=sourceText().split('\n').map((s,i)=>{
 const html=escapeHTML(s).replace(/\b(int|let|void|def|function|if|in|for|else|while|and|not|break|return|True|False|true|false|NULL|[0-9]+)\b|\b\w+(?=\()/g,t=>'<b class="'+(/^\d/.test(t)?'num':/^(int|void|let)$/.test(t)?'type':/^(for|in|def|if|function|else|while|and|not|break|return|True|False|true|false|NULL)$/.test(t)?'key':'fn')+'">'+t+'</b>');
 return '<div class="line"><span>'+(i+1)+'</span>'+html+'</div>';
 }).join('');
}
const legendItem=(color,s)=>'<span><i style="background:var(--'+color+')"></i>'+s+'</span>';
function drawBars(f){
 const max=Math.max(...f.a),n=f.a.length;
 const comparing=L('Comparing','Comparaison','مقارنة'),sorted=L('Sorted','Trié','مرتب');
 $('legend').innerHTML=legendItem('orange',comparing)+(isSort()?legendItem('pink',L('Swapping','Échange','تبديل'))+legendItem('green',sorted):legendItem('green',L('Found','Trouvé','موجود'))+'<strong>'+L('Target','Cible','الهدف')+' '+target+'</strong>');
 if (kind==='quick') $('legend').innerHTML += legendItem('accent',L('Pivot','Pivot','المحور'));
 const chart=$('canvas');
 if(!chart.querySelector('.plot')||chart.querySelector('.plot').children.length!==n)chart.innerHTML='<div class="plot" dir="ltr">'+f.a.map((_,i)=>'<div><div class="bar"><b></b></div><small>'+i+'</small></div>').join('')+'</div>';
 [...chart.firstChild.children].forEach((cell,i)=>{
  const active=f.i===i||f.j===i;
  const pivot=kind==='quick'&&f.hi===i&&f.action!=='placePivot';
  const color=f.action==='hit'?'green':f.action==='swap'?'pink':'orange';
  const bar=cell.firstChild;
  bar.className='bar '+(pivot?'pivotBar':f.action==='placePivot'&&f.i===i?'green':active?color:f.done?.includes(i)?'green':i<f.low||i>f.high||i<f.lo||i>f.hi?'faded':'');
  bar.style.height=(f.a[i]/max*94+6)+'%';
  bar.firstChild.textContent=f.a[i];
 });
}
function drawModel(f){
 const term=(m,d)=>(Math.abs(m)>1e-9?(m===1?'':m===-1?'−':fmt(m))+'M'+(Math.abs(d)>1e-9?(d>0?'+':'')+fmt(d):''):fmt(d));
 const cell=(value,i,j)=>f.action==='pivot'
   ? '<button class="calcCell" data-r="'+i+'" data-c="'+j+'" aria-label="'+f.names[f.basis[i]]+' / '+(f.names[j]||'b')+' = '+fmt(value)+'">'+fmt(value)+'</button>'
   : fmt(value);
 const body=f.table.map((r,i)=>'<tr class="'+(i===f.row?'pivotRow':'')+'"><th>'+f.names[f.basis[i]]+'</th>'+r.map((v,j)=>'<td class="'+(j===f.col?(i===f.row?'pivot':'pivotCol'):'')+'">'+cell(v,i,j)+'</td>').join('')+'<td>'+fmt(f.ratios?.[i])+'</td></tr>').join('');
 const header=[L('Basis','Base','الأساس'),...f.names,'b','θ'];
 $('canvas').innerHTML='<div class="tableWrap" dir="ltr"><table><thead><tr>'+header.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'<tr><th>Cj−Zj</th>'+f.names.map((_,j)=>'<td>'+term(f.m[j],f.d[j])+'</td>').join('')+'<td colspan="2"></td></tr></tbody></table></div>';
 $('legend').textContent=f.action==='pivot'?L('θ = ratio · Select a cell to see its calculation','θ = rapport · Cliquez sur une case pour voir le calcul','θ = النسبة · اختر خلية لعرض حسابها'):explain(f);
 for(const btn of $('canvas').querySelectorAll('.calcCell')){
   btn.onclick=()=>{
     stop();playLabel();
     $('canvas').querySelectorAll('.calcCell').forEach(b=>b.setAttribute('aria-pressed',b===btn));
     const i=+btn.dataset.r, j=+btn.dataset.c, r=f.row, c=f.col, t=f.table;
     const a=t[i][j], b=t[i][c], d=t[r][j], p=t[r][c];
     const normal=i===r;
     const value=normal?a/p:a-b*(d/p);
     const label=normal?L('Normalize the pivot row','Normaliser la ligne pivot','توحيد صف المحور'):L('Triangle method','Méthode du triangle','طريقة المثلث');
     const formula=normal?'a ÷ p':'a − (b × c) ÷ p';
     const number=x=>x<0?'('+fmt(x)+')':fmt(x);
     const calc=normal?number(a)+' ÷ '+number(p):number(a)+' − ('+number(b)+' × '+number(d)+') ÷ '+number(p);
     $('triangleWork').innerHTML='<strong>'+label+'</strong> · <bdi dir="ltr">'+formula+'</bdi><bdi dir="ltr">'+calc+' ≈ '+fmt(value)+'</bdi><small>'+
       L('Calculated with unrounded entries.','Calcul effectué avant arrondi.','حُسبت النتيجة قبل التقريب.')+'</small>';
   };
 }
}
function drawStructure(f){
 const a=f.a;
 $('legend').textContent=kind==='pointer'?L('Simulated memory','Mémoire simulée','ذاكرة افتراضية'):inputs[kind].join('   ·   ');
 $('legend').dir='ltr';
 let content='';
 if(kind==='pointer'){
  content='<div class="mem"><div>int *p<b>'+(f.p===0?'0x1000':f.p===1?'0x1004':pos?'NULL':'—')+'</b></div><div class="'+(f.p===0?'active':'')+'">a<b>'+a+'</b>0x1000</div><div class="'+(f.p===1?'active':'')+'">b<b>'+f.b+'</b>0x1004</div></div>';
 }else if(!a.length)content='<strong>∅</strong>';
 else if(kind==='tree'){
  const nodes=treeLayout(a);
  const h=Math.max(...nodes.map(n=>n.depth))*62+58,width=58*a.length;
  const x=n=>29+n.rank*58,y=n=>29+n.depth*62;
  content='<svg class="bst" viewBox="0 0 '+width+' '+h+'" style="width:'+width+'px;min-height:'+Math.min(h,215)+'px">'+nodes.slice(1).map(n=>'<line x1="'+x(nodes[n.parent])+'" y1="'+y(nodes[n.parent])+'" x2="'+x(n)+'" y2="'+y(n)+'"/>').join('')+nodes.map((n,i)=>'<g transform="translate('+x(n)+' '+y(n)+')" class="'+(i===f.i?'on':'')+'"><circle r="23"/><text y="5" text-anchor="middle">'+n.value+'</text></g>').join('')+'</svg>';
 }else{
  content='<div class="nodes '+kind+'">'+a.map((v,i)=>'<b class="'+(i===f.i?'active':'')+'">'+v+'</b>'+(kind==='list'?' → ':'')).join('')+(kind==='list'?'NULL':'')+'</div>';
 }
 $('canvas').innerHTML='<div class="struct" dir="ltr">'+content+'</div>';
}
function equation(r){
 return r[0]+'x₁ '+(r[1]<0?'− ':'+ ')+Math.abs(r[1])+'x₂'+(r.length>2?' '+({'<=':'≤','>=':'≥','=':'='}[r[2]])+' '+r[3]:'');
}
function draw(){
 const f=frames[pos], last=frames.length-1;
 $('legend').removeAttribute('dir');
 $('triangleWork').replaceChildren();
 if(isGraph())drawGraph(f);else if(bars())drawBars(f);else if(kind==='lp')drawModel(f);else drawStructure(f);
 $('detail').textContent=explainNew(f)??explain(f);
 $('seek').value=pos; $('seek').style.setProperty('--progress',(last?pos/last*100:100)+'%');
 $('steps').innerHTML=L('Step','Étape','الخطوة')+' <bdi dir="ltr">'+(pos+1)+' / '+frames.length+'</bdi>';
 $('prev').disabled=pos===0;$('next').disabled=pos===last;$('play').disabled=!last;
 playLabel();
 const lines=$('code').children;
 let line=f.action==='fixed'&&kind==='bubble'?({C:12,Python:8,JavaScript:10}[$('syntax').value]):f.line;
 if (kind==='quick' && $('syntax').value==='C') line++;
 if(f.action==='sorted')line=-1;
 const lineCount=f.action==='swap'&&kind!=='quick'&&$('syntax').value==='C'?3:1;
 [...lines].forEach((l,i)=>l.classList.toggle('highlight',i+1>=line&&i+1<line+lineCount));
 const active=lines[line-1],box=$('code');
 if(active&&(active.offsetTop<box.scrollTop||active.offsetTop+32>box.scrollTop+box.clientHeight))box.scrollTop=active.offsetTop-box.clientHeight/2;
 const time=isGraph()?(kind==='dijkstra'?'O(V² + E)':'O(V + E)'):isSort()?'O(n²)':kind==='search'?'O(log n)':kind==='tree'?'O(n)':'O(1)';
 const space=isGraph()?'O(V)':kind==='quick'?'O(n)':structures.includes(kind)?'O(n)':'O(1)';
 const metric=(k,v)=>'<div>'+k+'<b dir="ltr">'+v+'</b></div>';
 $('metrics').innerHTML=kind==='lp'?'<div dir="ltr"><b>'+model.goal+' Z = '+equation(model.c)+'</b>'+model.rows.map(equation).join(' · ')+'<br>x₁, x₂ ≥ 0</div>':metric(structures.includes(kind)?L('Per insertion','Par insertion','لكل إدراج'):L('Time (worst)','Temps (pire cas)','الزمن في أسوأ حالة'),time)+metric(structures.includes(kind)?L('Storage','Stockage','التخزين'):L('Extra space','Espace auxiliaire','مساحة إضافية'),space);
}
function playLabel(){
 const replay=pos===frames.length-1&&pos>0;
 button('play',timer?'pause':replay?'reset':'play',timer?L('Pause','Pause','إيقاف'):replay?L('Replay','Rejouer','إعادة'):L('Play','Lire','تشغيل'),true);
}
function stop(){clearInterval(timer);timer=null}
function jump(p){stop();pos=Math.max(0,Math.min(frames.length-1,p));draw()}
function toggle(){
 if(timer){stop();playLabel();return}
 if(frames.length<2)return;
 if(pos===frames.length-1)pos=0;
 timer=setInterval(()=>{pos++;if(pos===frames.length-1)stop();draw()},1100/Number($('speed').value));
 draw();
}
function notify(msg){
 $('toast').textContent=msg;clearTimeout(notify.timeout);
 notify.timeout=setTimeout(()=>$('toast').textContent='',2300);
}
function lpRow(r){
 const number=(v,t)=>'<input type="number" required min="-999" max="999" step="0.01" aria-label="'+t+'" value="'+v+'">';
 return '<div class="lpRow">'+number(r[0],'x₁')+' x₁ + '+number(r[1],'x₂')+' x₂ '+(r.length>2?'<select aria-label="≤ ≥ =">'+['≤','≥','='].map((s,i)=>'<option '+(['<=','>=','='][i]===r[2]?'selected':'')+'>'+s+'</option>').join('')+'</select>'+number(r[3],'b')+'<button type="button" class="remove" aria-label="'+L('Remove','Retirer','حذف')+'">×</button>':'')+'</div>';
}
function dialog(guide){
 stop();playLabel();
 $('error').textContent='';
 $('dialogTitle').textContent=$(guide?'help':'edit').title;
 button('close','close',L('Close','Fermer','إغلاق'));
 $('foot').innerHTML=guide?'':'<button class="primary">'+L('Apply','Appliquer','تطبيق')+'</button>';
 const fields=$('fields');
 if(guide){
 fields.innerHTML='<p>'+L('Open a subject for examples and questions. Practice offers five mixed questions or a full topic. The bookmark and correct answers are stored in this browser. Press / to search.',
 'Ouvrez une matière pour accéder aux exemples et aux questions. Révisez avec cinq questions mixtes ou une matière entière. Favoris et réussites restent dans ce navigateur. Appuyez sur / pour chercher.',
 'افتح مادة للأمثلة والأسئلة. تدرّب على خمسة أسئلة متنوعة أو مادة كاملة. تبقى العلامات والنتائج في هذا المتصفح. اضغط / للبحث.')+'</p><p>'+L('Choose a topic in the sidebar. Edit the input, then play or drag the timeline to inspect a step. The highlighted code follows your position.','Choisissez un thème, modifiez les données et lancez la lecture. Déplacez le curseur pour revoir une étape et la ligne correspondante.','اختر موضوعًا وعدّل المدخلات ثم شغّل العرض. حرّك شريط التقدم لمراجعة خطوة وسطر الكود الموافق لها.')+'</p><p>'+L('Space to play or pause · Left and right to step · R to reset · Esc to exit expanded view.','Espace pour démarrer ou suspendre · Flèches gauche et droite pour naviguer · R pour recommencer · Échap pour quitter le mode agrandi.','المسافة للتشغيل أو الإيقاف · السهمان للتنقل · R للإعادة · Esc للخروج من التكبير.')+'</p><p>'+L('Complexity describes the algorithm, excluding saved frames. Binary search assumes sorted input. Tree insertion shows the worst case. The list keeps a tail pointer.','La complexité exclut les étapes enregistrées. La recherche suppose un tableau trié. L’insertion dans l’arbre indique le pire cas. La liste conserve un pointeur de queue.','التعقيد لا يشمل تخزين الخطوات. البحث يفترض مصفوفة مرتبة. إدراج الشجرة في أسوأ حالة. للقائمة مؤشر لنهايتها.')+'</p><p>'+L('Simplex uses nonnegative variables, signed reduced costs and a symbolic M penalty. For minimization, costs are negated internally. Values are rounded to five decimal places.','Le simplexe utilise des variables positives ou nulles, les coûts réduits signés et une pénalité M symbolique. En minimisation, les coûts sont inversés en interne. Affichage à cinq décimales au maximum.','يفترض السمبلكس متغيرات غير سالبة مع عقوبة M رمزية. عند التصغير تُعكس إشارة التكاليف داخليًا. تُعرض القيم حتى خمس منازل عشرية.')+'</p>';
 }else if(isGraph()){
 graphEditor(fields);
 }else if(kind==='lp'){
 fields.innerHTML='<select id="goal" aria-label="Z"><option value="max">Max Z</option><option value="min">Min Z</option></select>'+lpRow(model.c)+'<p>'+L('Constraints','Contraintes','القيود')+' · x₁, x₂ ≥ 0</p><div id="rows">'+model.rows.map(lpRow).join('')+'</div><button id="add" type="button">+ '+L('Add constraint','Ajouter une contrainte','إضافة قيد')+'</button>';
 $('goal').value=model.goal;
 const limit=()=>{$('add').disabled=$('rows').children.length>=5;fields.querySelectorAll('.remove').forEach(b=>b.disabled=$('rows').children.length===1)};
 $('add').onclick=()=>{$('rows').insertAdjacentHTML('beforeend',lpRow([1,1,'<=',5]));limit()};
 $('rows').onclick=e=>{if(e.target.matches('.remove')){e.target.parentElement.remove();limit()}};
 limit();
 }else{
 const n=bars()?12:kind==='pointer'?2:kind==='tree'?9:6;
 const hint=kind==='pointer'?'a, b':L('2 to '+n+' numbers','2 à '+n+' nombres','عدد العناصر من 2 إلى '+n);
 fields.innerHTML='<label>'+hint+' (1–99)<input id="values" required dir="ltr" value="'+inputs[kind].join(', ')+'"></label>'+(kind==='search'?'<label>'+L('Target (the array is sorted automatically)','Cible (tri automatique du tableau)','الهدف (تُرتب المصفوفة تلقائيًا)')+'<input required type="number" min="1" max="99" id="target" value="'+target+'"></label>':'');
 $('values').dataset.max=n;
 }
 $('modal').showModal();
}
$('form').onsubmit=e=>{
 e.preventDefault();
 if(isGraph()){readGraph()}
 else if(kind==='lp'){
 const values=r=>[...r.querySelectorAll('input')].map(el=>Number(el.value));
 const rows=[...$('rows').children].map(r=>{const [a,b,c]=values(r);return [a,b,['<=','>=','='][r.querySelector('select').selectedIndex],c]});
 model={goal:$('goal').value,c:values(document.querySelector('.lpRow')),rows};
 }else{
 const input=$('values'),a=input.value.trim().split(/[,،\s]+/).map(Number);
 if(a.length<2||a.length>Number(input.dataset.max)||a.some(x=>!Number.isInteger(x)||x<1||x>99)){
 $('error').textContent=L('Check the count and use whole numbers from 1 to 99.','Vérifiez le nombre de valeurs et utilisez des entiers de 1 à 99.','تحقق من عدد العناصر واستخدم أعدادًا صحيحة من 1 إلى 99.');return}
 inputs[kind]=a;
 if(kind==='search')target=Number($('target').value);
 }
 $('modal').close();build();if(structures.includes(kind))jump(0);
};
$('help').onclick=()=>dialog(true);$('edit').onclick=()=>dialog(false);
$('close').onclick=()=>$('modal').close();
$('shuffle').onclick=()=>{
 if(isGraph()){
   graph={...graph,edges:originalEdges.map(([a,b])=>[a,b,1+Math.floor(Math.random()*9)]),
     start:graph.vertices[(graph.vertices.indexOf(graph.start)+1)%6]};
   if(graph.start===graph.end)graph.end=graph.vertices[(graph.vertices.indexOf(graph.start)+3)%6];
 }else if(kind==='lp')model=examples[sample=1-sample];
 else{
 const a=inputs[kind].map(()=>Math.floor(Math.random()*90)+10);
 inputs[kind]=a;
 if(kind==='search')target=a[Math.floor(Math.random()*a.length)];
 }
 build();if(structures.includes(kind))jump(0);
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(sourceText());notify(L('Code copied','Code copié','تم النسخ'))}
 catch{const t=document.createElement('textarea');t.value=sourceText();document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();notify(ok?L('Copied','Copié','نُسخ'):L('Select code to copy','Sélectionnez le code à copier','حدد الكود للنسخ'))}
};
$('theme').onclick=()=>{dark=!dark;save('theme',dark?'dark':'light');theme()};
$('lang').onchange=e=>{lang=e.target.value;save('lang',lang);renderPage(false)};
$('syntax').onchange=()=>{renderCode();draw()};
$('seek').oninput=e=>jump(+e.target.value);
$('play').onclick=toggle;
$('reset').onclick=()=>jump(0);$('prev').onclick=()=>jump(pos-1);$('next').onclick=()=>jump(pos+1);
$('speed').onchange=()=>{if(timer){stop();toggle()}};
$('menu').onclick=()=>document.body.classList.toggle(matchMedia('(max-width: 960px)').matches?'show':'collapsed');
$('shade').onclick=$('closeSide').onclick=()=>document.body.classList.remove('show');
$('zoom').onclick=()=>{
 const full=document.body.classList.toggle('expanded');
 button('zoom',full?'close':'zoom',full?L('Close','Fermer','إغلاق'):L('Expand','Agrandir','تكبير'));
};
window.onhashchange=()=>renderPage(true);
document.addEventListener('keydown',e=>{
 if($('searchDialog').open||$('modal').open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'){
 document.body.classList.remove('show');if(document.body.classList.contains('expanded'))$('zoom').click();return}
 if(!inLab())return;
 if(e.target.matches('input,select,textarea')||e.code==='Space'&&e.target.matches('button,a'))return;
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.key==='ArrowLeft')jump(pos-1);if(e.key==='ArrowRight')jump(pos+1);
 if(e.key.toLowerCase()==='r')jump(0);
});
$('langBox').insertAdjacentHTML('afterbegin',icon('globe'));
document.querySelectorAll('.select').forEach(el=>el.insertAdjacentHTML('beforeend',icon('down')));
renderPage(true);

