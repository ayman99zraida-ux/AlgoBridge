// Shared course catalog, navigation and independent study sessions.
const catalog = [], lessons = [];
for (const row of courseText.trim().split('\n')) {
  const [id, ...fields] = row.split('~');
  if (id.startsWith('#')) {
    catalog.push({id:id.slice(1), icon:fields[0], title:fields[1], lessons:[]});
  } else {
    const [title, note, example, question, ...options] = fields;
    const course = catalog.at(-1);
    const item = {id, course, title, note, example, question, options};
    course.lessons.push(item);
    lessons.push(item);
  }
}
const courseLabs = {
  ro:['lp'], advanced:['lp'], c:['pointer','list','stack','queue','tree'],
  algo:['bubble','selection','insertion','quick','search'], ai:['bfs','dfs','dijkstra']
};
const labCourse = k => catalog.find(c=>courseLabs[c.id]?.includes(k) && c.id!=='ro');
const textOf = s => s.includes('|') ? L(...s.split('|')) : s;
const localSet = key => {
  try {return new Set(JSON.parse(read(key) || '[]').filter(id=>lessons.some(l=>l.id===id)))}
  catch {return new Set()}
};
let passed, bookmarks, page = '';
const inLab = () => topics.includes(page);
const getName = code => ({
  home:L('Study desk','Accueil','مكتب الدراسة'),
  labs:L('Interactive labs','Laboratoires','المختبرات'),
  practice:L('Practice','Entraînement','تدريب'),
  saved:L('Saved lessons','Favoris','الدروس المحفوظة'),
  subjects:L('Subjects','Matières','المواد'),
  probLab:L('Probability lab','Atelier de probabilités','مختبر الاحتمالات'),
  matrixLab:L('Matrix calculator','Calcul matriciel','حاسبة المصفوفات')
})[code];
const colors = ['#167764','#5651a5','#14699c','#af5826','#2e6f92','#5363b1','#955439','#057f7a','#94612c','#7a51a0','#476796','#28775f','#a34d64','#805487'];
const customPaths = {
  home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
  labs:'M9 3h6M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
  practice:'M8 4H4v17h16V4h-4M8 3h8v4H8zM8 14l3 3 5-6',
  saved:'M6 3h12v18l-6-4-6 4z',check:'m4 12 5 5L20 6',
  database:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  network:'M8 3h8v6H8zM2 16h7v5H2zM15 16h7v5h-7zM12 9v4m-7 3v-3h14v3',
  graphs:'M14 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 8l-4 7m7-7 5 5M8 18l8-2',
  uml:'M2 4h8v6H2zM14 14h8v6h-8zM10 7h8v7M6 10v7h8',
  boxes:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 5l9 5',
  calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h3m3 0h2m-8 3h3',
  matrix:'M7 3H3v18h4M17 3h4v18h-4M8 8h1m6 0h1m-8 8h1m6 0h1',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  feather:'M3 21 16 8M6 18v-7l7-7a5 5 0 1 1 7 7l-3 3h-5l2 2-2 2H6'
};
const jumpLink=(id,title,glyph,active=false)=>`<a href="#${id}" ${active?'aria-current="page"':''}>${icon(glyph)}<span>${escapeHTML(title)}</span></a>`;
const subjectLink=c=>jumpLink('subject/'+c.id,textOf(c.title),c.icon, page==='subject/'+c.id || c.lessons.some(l=>'lesson/'+l.id===page));
function sidebar() {
  const top = ['home','labs','practice','saved'].map(k=>jumpLink(k,getName(k),k,k===page||k==='labs'&&(inLab()||['matrixLab','probLab'].includes(page)))).join('');
  const pos = $('topics').scrollTop;
  $('topics').innerHTML = top+'<h3>'+getName('subjects')+'</h3>'+catalog.map(subjectLink).join('');
  $('topics').scrollTop = pos;
  $('topics').onclick=e=>{if(e.target.closest('a')) document.body.classList.remove('show')};
}
function heading(name, parent) {
  document.title = name+' · Qantra';
  $('crumb').innerHTML=(parent?'<a href="#'+parent[0]+'">'+escapeHTML(parent[1])+'</a>'+icon('down'):'')+
    '<span>'+escapeHTML(name)+'</span>';
}
function svgScene() {
  const arches = Array.from({length:6},(_,i)=>`<path d="M${-4+i*116} 194v-21a47 47 0 0 1 94 0v21z"/>`).join('');
  const fence = Array.from({length:45},(_,i)=>`<path d="M${i*15} 100v10"/>`).join('');
  const waves = Array.from({length:40},(_,i)=>`<path d="M${(i*113)%670} ${202+(i%7)*8}h${12+i%4*12}"/>`).join('');
  return `<svg class="scene" viewBox="0 0 650 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2=".4" y2="1"><stop stop-color="#164d4b"/><stop offset="1" stop-color="#69b0a1"/></linearGradient>
      <linearGradient id="mist"><stop stop-color="#103d3c"/><stop offset=".42" stop-color="#103d3c" stop-opacity="0"/></linearGradient>
      <linearGradient id="river" x2="0" y2="1"><stop stop-color="#59a896"/><stop offset="1" stop-color="#17665f"/></linearGradient>
      <mask id="arc"><rect x="-10" y="110" width="700" height="84" fill="white"/><g fill="black">${arches}</g></mask>
    </defs>
    <path fill="url(#sky)" d="M0 0h650v260H0z"/>
    <circle cx="463" cy="89" r="61" fill="#ffc27c"/>
    <path fill="#95bba2" d="M0 145 90 63 182 94 261 45 331 100 401 75 490 113 566 54 650 112V201H0"/>
    <path fill="#58978c" d="M0 165 134 133 257 78 382 131 458 105 535 72 650 44V200H0"/>
    <path fill="#2a726b" d="M0 155Q144 75 242 130T436 141L650 57V200H0"/>
    <path fill="#114e4b" d="M0 183Q170 99 324 161T650 92V206H0"/>
    <path fill="#0d4743" d="M543 96v-8h19V64h15V34h-2v-5h3v-6h2v6h5v-6h2v6h3v5h-2v39h19V52h14v18h29v35z"/>
    <g fill="none" stroke="#d9e6c9" stroke-linecap="round" stroke-width="2"><path d="M321 35q6-3 12 3 5-8 11-7m-46 20q6-4 12 1 5-7 11-6m210-25q5-4 10 1 4-7 9-6"/></g>
    <path fill="url(#river)" d="M0 192h650v68H0z"/>
    <path fill="#f1b674" mask="url(#arc)" d="M0 110h650v84H0z"/>
    <path fill="#c76d45" mask="url(#arc)" d="M0 119h650v75H0z"/>
    <g stroke="#f4c690" stroke-width="3">${fence}<path d="M0 100H650"/></g>
    <path stroke="#ffd499" stroke-width="7" d="M0 111H650"/>
    <g stroke="#8cd2bc" opacity=".62" stroke-linecap="round" stroke-width="2">${waves}</g>
    <path stroke="#f9cb86" stroke-width="3" d="M427 200h66m-54 8h44m-46 8h58m-43 8h25m-42 8h42" opacity=".8"/>
    <path fill="#0b4342" d="M650 156q-21 8-34 27-39 3-55 28-54 13-71 49h160z"/>
    <path fill="url(#mist)" d="M0 0h650v260H0z"/>
  </svg>`;
}
function countLabel(n) {
  return n+' '+L(n===1?'lesson':'lessons',n===1?'leçon':'leçons',n===1?'درس':'دروس');
}
function subjectTile(c) {
  const done=c.lessons.filter(l=>passed.has(l.id)).length;
  const color=colors[catalog.indexOf(c)];
  return `<a href="#subject/${c.id}" class="subjectTile" style="--hue:${color}">
    <span class="subjectIcon">${icon(c.icon)}</span><span class="tileText"><b>${textOf(c.title)}</b>
    <small>${countLabel(c.lessons.length)} · <bdi dir="ltr">${done}/${c.lessons.length}</bdi> ${L('correct','réussies','صحيحة')}</small></span>
    <span class="meter"><i style="width:${100*done/c.lessons.length}%"></i></span></a>`;
}
function homeView() {
  const last = lessons.find(l=>l.id===read('recent'));
  const feature = last || lessons.find(l=>l.id==='triangle');
  const head = last ? L('Continue studying','Reprendre la révision','تابع الدراسة') : L('Featured lesson','Leçon à découvrir','درس مختار');
  const desc = last ? textOf(last.course.title) : L('Update a simplex tableau with one calculation per cell.','Mettre à jour un tableau du simplexe en un calcul par case.','حدّث جدول السمبلكس بعملية حسابية واحدة لكل خلية.');
  return `<div class="deskHead"><h1>${getName('home')}</h1>
    <a class="progressLink" href="#practice">${icon('practice')}<bdi dir="ltr">${passed.size} / ${lessons.length}</bdi> ${L('checks passed','réponses justes','إجابات صحيحة')}</a></div>
    <section class="hero">${svgScene()}<div class="heroText"><strong>${head}</strong><h2>${textOf(feature.title)}</h2><p>${desc}</p>
    <a class="start" href="#lesson/${feature.id}">${icon('book')}${L('Open lesson','Ouvrir la leçon','افتح الدرس')}</a></div></section>
    <div class="rowTitle"><h2>${getName('subjects')} <small>${catalog.length}</small></h2><a href="#labs">${icon('labs')}${getName('labs')}</a></div>
    <div class="tiles">${catalog.map(subjectTile).join('')}</div>`;
}
function topicList(list) {
  return '<div class="lessonList">'+list.map(l=>`<a href="#lesson/${l.id}">
    <span class="mark ${passed.has(l.id)?'ok':''}">${icon(passed.has(l.id)?'check':'book')}</span><span>${textOf(l.title)}<small>${textOf(l.course.title)}</small></span>${bookmarks.has(l.id)?icon('saved'):''}</a>`).join('')+'</div>';
}
function labName(id) { return ['matrixLab','probLab'].includes(id) ? getName(id) : nameOf(id) }
function labPills(ids) {
  return '<div class="pills">'+ids.map(id=>jumpLink(id,labName(id),'labs',id===page)).join('')+'</div>';
}
function courseView(c) {
  const ids=c.id==='math'?['matrixLab']:c.id==='stats'?['probLab']:courseLabs[c.id];
  return `<div class="deskHead"><h1>${textOf(c.title)}</h1><a class="start" href="#practice/${c.id}">${icon('practice')}${getName('practice')}</a></div>
    ${ids?labPills(ids):''}${c.id==='stats'?probabilityOutline(c):topicList(c.lessons)}`;
}
function labsView() {
  return '<h1>'+getName('labs')+'</h1><div class="tiles labsGrid">'+[...topics,'matrixLab','probLab'].map((id,i)=>
    `<a class="subjectTile" style="--hue:${colors[i%colors.length]}" href="#${id}"><span class="subjectIcon">${icon(id==='matrixLab'?'matrix':id==='probLab'?'bars':labCourse(id).icon)}</span>
    <span class="tileText"><b>${labName(id)}</b><small>${textOf((id==='matrixLab'?catalog.find(c=>c.id==='math'):id==='probLab'?catalog.find(c=>c.id==='stats'):labCourse(id)).title)}</small></span></a>`).join('')+'</div>';
}
let round = null;
function answers(l) {
  const order = [0,1,2];
  for(let i=2;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return `<div class="choices">${order.map(i=>'<button data-answer="'+i+'">'+escapeHTML(textOf(l.options[i]))+'</button>').join('')}</div>
    <div id="feedback" role="status"></div>`;
}
function exercise(l, quiz=false) {
  const answer = quiz ? '' : `<div class="concept"><p>${escapeHTML(textOf(l.note))}</p>
    <h3>${L('Worked example','Exemple corrigé','مثال محلول')}</h3><div dir="auto" class="example">${escapeHTML(textOf(l.example))}</div></div>`;
  return `<article class="sheet card">${answer}
    <section class="question"><h3>${L('Check your understanding','Vérifiez vos acquis','اختبر فهمك')}</h3>
    <h2>${escapeHTML(textOf(l.question))}</h2>${answers(l)}</section></article>`;
}
function wireAnswers(l, quiz=false) {
  const choices = [...document.querySelectorAll('[data-answer]')];
  for(const button of choices) button.onclick=()=>{
    const right = button.dataset.answer==='0';
    if(right) {
      passed.add(l.id);
      save('passed',JSON.stringify([...passed]));
    }
    for(const b of choices) {
      b.disabled=true;
      if(b.dataset.answer==='0') b.classList.add('correct');
    }
    if(!right) button.classList.add('wrong');
    const feedback=$('feedback');
    feedback.innerHTML='<strong>'+(right?L('Correct','Exact','إجابة صحيحة'):L('Review the highlighted answer','Revoyez la réponse indiquée','راجع الإجابة المحددة'))+'</strong>'+
      '<p>'+escapeHTML(textOf(l.note))+'</p>'+(quiz?'<p dir="auto" class="example">'+escapeHTML(textOf(l.example))+'</p>':'');
    if(quiz){
      if(round.answered===undefined){
        if(right) round.score++;
        else round.missed.push(l);
      }
      round.answered=button.dataset.answer;
      feedback.innerHTML+='<button class="primary start" id="advance">'+L('Continue','Continuer','متابعة')+'</button>';
      $('advance').onclick=()=>{delete round.answered;round.index++;renderQuiz();scrollTo(0,0)};
    }else if(!right){
      feedback.innerHTML+='<button id="again">'+L('Try again','Réessayer','إعادة المحاولة')+'</button>';
      $('again').onclick=()=>{feedback.innerHTML='';for(const b of choices){b.disabled=false;b.className=''}choices[0].focus()};
    }
  };
}
function lessonView(l) {
  save('recent',l.id);
  const c=l.course, next=c.lessons[c.lessons.indexOf(l)+1];
  const jump=next?'lesson/'+next.id:'practice/'+c.id;
  const labIds = c.id==='math'&&['casio','product','solve'].includes(l.id)?['matrixLab']:c.id==='stats'?['probLab']:courseLabs[c.id];
  $('study').innerHTML=`<div class="deskHead"><h1>${textOf(l.title)}</h1><button id="bookmark"></button></div>
    ${exercise(l)}<div class="lessonFoot"><a class="start" href="#${jump}">${next?L('Next lesson','Leçon suivante','الدرس التالي'):getName('practice')}</a>
    <a href="#subject/${c.id}">${textOf(c.title)}</a></div>${labIds?labPills(labIds):''}`;
  const mark=()=>{
    const on=bookmarks.has(l.id);
    button('bookmark','saved',on?L('Saved','Enregistré','محفوظ'):L('Save','Enregistrer','حفظ'),true);
    $('bookmark').setAttribute('aria-pressed',on);
  };
  mark();
  $('bookmark').onclick=()=>{
    if(bookmarks.has(l.id))bookmarks.delete(l.id);else bookmarks.add(l.id);
    save('bookmarks',JSON.stringify([...bookmarks]));mark();
  };
  wireAnswers(l);
}
function startRound(pool, limit) {
  const list=pool.slice();
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  round={items:list.slice(0,limit),index:0,missed:[],score:0};
  renderQuiz();
}
function renderQuiz(){
  const {items,index,score,missed}=round, l=items[index];
  const view=$('study');
  if(!l) {
    view.innerHTML=`<h1>${L('Session complete','Séance terminée','انتهى التدريب')}</h1>
      <div class="scoreBox"><strong dir="ltr">${score} / ${items.length}</strong>
      <p>${missed.length?L('Review these lessons and try again.','Relisez ces leçons et réessayez.','راجع هذه الدروس وحاول من جديد.'):L('All answers correct.','Toutes les réponses sont justes.','كل الإجابات صحيحة.')}</p>
      <button class="primary start" id="redo">${missed.length?L('Practice mistakes','Revoir les erreurs','راجع الأخطاء'):L('New round','Nouvelle série','جولة جديدة')}</button></div>
      ${topicList(missed)}`;
    $('redo').onclick=()=>{if(missed.length)startRound(missed,missed.length);else renderPage(true)};
    return;
  }
  view.innerHTML=`<div class="deskHead"><h1>${getName('practice')}</h1><b dir="ltr">${index+1} / ${items.length}</b></div>
    <p class="qCourse">${textOf(l.course.title)}</p>${exercise(l,true)}`;
  wireAnswers(l,true);
}
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').toLowerCase();
function searchCatalog(){
  const key = normalize($('query').value.trim());
  const items = lessons.filter(l=>normalize(l.title+' '+l.course.title+' '+l.note+' '+l.example).includes(key));
  const demos = [...topics,'matrixLab','probLab'].filter(k=>normalize(k+' '+(labels[k]?.join(' ')||getName(k))).includes(key));
  $('matches').innerHTML = items.length||demos.length ? labPills(demos)+topicList(items) : '<p>'+L('No matching lessons','Aucune leçon trouvée','لا توجد نتائج')+'</p>';
  $('matches').scrollTop=0;
}
function renderPage(reset) {
  stop();
  if(document.body.classList.contains('expanded'))$('zoom').click();
  document.body.classList.remove('show');
  if($('modal').open)$('modal').close();
  if($('searchDialog').open)$('searchDialog').close();
  if(!passed){
    passed=localSet('passed');
    bookmarks=localSet('bookmarks');
    Object.assign(paths,customPaths);
  }
  if(reset)round=null;
  if ($('query') && !$('query').dataset.ready) {
    $('query').dataset.ready='true';
    document.addEventListener('keydown', e=>{
      if(e.key==='/' && !e.ctrlKey && !e.altKey && !e.metaKey &&
         !$('modal').open && !$('searchDialog').open && !e.target.matches('input,select,textarea')){
        e.preventDefault();$('finder').click();
      }
    });
  }
  page=location.hash.slice(1)||'home';
  const [section,key]=page.split('/');
  const c=catalog.find(c=>c.id===key);
  const l=lessons.find(l=>l.id===key);
  if(inLab())kind=page;
  $('lab').hidden=!inLab();
  $('study').hidden=inLab();
  layout();sidebar();
  button('finder','search',L('Search','Rechercher','بحث'),true);
  $('finder').onclick=()=>{
    $('query').value='';
    $('findTitle').textContent=L('Search Qantra','Rechercher dans Qantra','البحث في قنطرة');
    $('query').ariaLabel=$('findTitle').textContent;
    $('query').placeholder=L('Try “pivot”, “TCP” or “Bayes”','Essayez « pivot », « TCP » ou « Bayes »','جرّب المحور أو TCP أو بايز');
    button('hideFinder','close',L('Close','Fermer','إغلاق'));
    $('hideFinder').onclick=()=>$('searchDialog').close();
    $('query').oninput=searchCatalog;
    $('matches').onclick=e=>{if(e.target.closest('a'))$('searchDialog').close()};
    searchCatalog();$('searchDialog').showModal();$('query').focus();
  };
  const view=$('study');
  view.className='';
  if(inLab()){
    heading(nameOf(kind),['labs',getName('labs')]);
    $('labLinks').innerHTML=labPills(courseLabs[labCourse(kind).id]);
    build(reset);
  }else if(section==='lesson'&&l){
    heading(textOf(l.title),['subject/'+l.course.id,textOf(l.course.title)]);
    view.className='reading';lessonView(l);
  }else if(section==='subject'&&c){
    heading(textOf(c.title),['home',getName('home')]);view.innerHTML=courseView(c);
  }else if(section==='practice'){
    heading(getName('practice'),c?['subject/'+c.id,textOf(c.title)]:['home',getName('home')]);
    view.className='reading';
    if(round&&!reset){
      // Preserve a marked question and score when changing languages.
      renderQuiz();
      if(round.answered!==undefined)document.querySelector('[data-answer="'+round.answered+'"]').click();
    }else startRound(c?c.lessons:lessons,c?c.lessons.length:5);
  }else if(page==='labs'){
    heading(getName('labs'));view.innerHTML=labsView();
  }else if(page==='probLab'){
    heading(getName('probLab'),['labs',getName('labs')]);probabilityView();
  }else if(page==='matrixLab'){
    heading(getName('matrixLab'),['labs',getName('labs')]);matrixView();
  }else if(page==='saved'){
    heading(getName('saved'));view.innerHTML='<h1>'+getName('saved')+'</h1>'+
      (bookmarks.size?topicList(lessons.filter(l=>bookmarks.has(l.id))):'<div class="scoreBox"><p>'+L('Use the bookmark in a lesson to save it here.','Enregistrez une leçon avec le signet pour la retrouver ici.','احفظ درسًا باستعمال العلامة ليظهر هنا.')+'</p><a class="start" href="#home">'+getName('home')+'</a></div>');
  }else{
    page='home';heading(getName('home'));view.innerHTML=homeView();
  }
  if(reset)scrollTo(0,0);
}

// Small matrices match the 2 × 2 and 3 × 3 examples in the calculator lesson.
function determinant(a) {
  if(a.length===1)return a[0][0];
  return a[0].reduce((sum,x,j)=>sum+(j%2?-1:1)*x*determinant(minor(a,0,j)),0);
}
function minor(a,i,j) {
  return a.filter((_,r)=>r!==i).map(row=>row.filter((_,c)=>c!==j));
}
function transpose(a) {return a[0].map((_,j)=>a.map(row=>row[j]))}
function product(a,b) {
  return a.map(row=>transpose(b).map(col=>row.reduce((sum,x,j)=>sum+x*col[j],0)));
}
function inverse(a,d) {
  return transpose(a.map((row,i)=>row.map((_,j)=>((i+j)%2?-1:1)*determinant(minor(a,i,j))/d)));
}
const matrixState={size:2,mode:'solve',A:[[2,1,0],[1,3,0],[0,0,1]],B:[[5,0,0],[5,1,0],[0,0,1]],scalar:2};
function matrixView() {
  const state=matrixState, n=state.size, mode=state.mode;
  const options={solve:'AX = B',det:'det(A)',inv:'A⁻¹',trans:'Aᵀ',add:'A + B',sub:'A − B',multiply:'A × B',square:'A²',scale:'k × A'};
  const grid=(key,cols)=>'<fieldset><legend>'+key+'</legend><div style="--n:'+cols+'">'+state[key].slice(0,n).map((row,i)=>row.slice(0,cols).map((x,j)=>
    `<input aria-label="${key} ${i+1}, ${j+1}" data-key="${key}" data-row="${i}" data-col="${j}" required type="number" step="1" min="-999" max="999" value="${x}">`).join('')).join('')+'</div></fieldset>';
  $('study').innerHTML=`<div class="deskHead"><h1>${getName('matrixLab')}</h1><a href="#lesson/casio">fx-991ES PLUS</a></div>
    <form class="sheet card matrices" id="calc">
    <div class="pills"><label>${L('Size','Taille','الحجم')} <select id="dimension"><option value="2">2 × 2</option><option value="3">3 × 3</option></select></label>
    <label>${L('Operation','Opération','العملية')} <select id="operation" dir="ltr">${Object.entries(options).map(([k,label])=>'<option value="'+k+'">'+label+'</option>').join('')}</select></label></div>
    <div class="matrixGrids" dir="ltr">${grid('A',n)}${['solve','add','sub','multiply'].includes(mode)?grid('B',mode==='solve'?1:n):''}
    ${mode==='scale'?'<label>k <input id="scalar" type="number" required min="-999" max="999" value="'+state.scalar+'"></label>':''}</div>
    <p>${L('Use integers from −999 to 999. Results are rounded to five decimal places.','Entiers de −999 à 999. Résultats arrondis à cinq décimales.','استعمل أعدادًا صحيحة من −999 إلى 999. تقرّب النتائج إلى خمس منازل عشرية.')}</p>
    <button class="primary start">${L('Calculate','Calculer','احسب')}</button><div id="answer" aria-live="polite"></div></form>`;
  $('dimension').value=n;$('operation').value=mode;
  $('dimension').onchange=e=>{state.size=+e.target.value;matrixView()};
  $('operation').onchange=e=>{state.mode=e.target.value;matrixView()};
  $('calc').oninput=e=>{
    $('answer').replaceChildren();
    const input=e.target;
    if(!input.validity.valid)return;
    const {key,row,col}=input.dataset;
    if(key)state[key][row][col]=+input.value;
    if(input.id==='scalar')state.scalar=+input.value;
  };
  function calculate(){
    const take=(key,w)=>state[key].slice(0,n).map(r=>r.slice(0,w));
    const a=take('A',n), b=take('B',mode==='solve'?1:n), d=determinant(a);
    if(!d && ['solve','inv'].includes(mode)){
      $('answer').textContent=L('det(A) = 0. A has no inverse. AX = B cannot have a unique solution.',
        'det(A) = 0. A n’est pas inversible. AX = B ne peut pas avoir de solution unique.',
        'المحدد يساوي صفرًا. لا معكوس للمصفوفة ولا يوجد حل وحيد للنظام.');return;
    }
    const out=({
      det:()=>[[d]],inv:()=>inverse(a,d),trans:()=>transpose(a),multiply:()=>product(a,b),
      solve:()=>product(inverse(a,d),b),square:()=>product(a,a),
      scale:()=>a.map(r=>r.map(x=>x*state.scalar)),
      add:()=>a.map((r,i)=>r.map((x,j)=>x+b[i][j])),sub:()=>a.map((r,i)=>r.map((x,j)=>x-b[i][j]))
    })[mode]();
    const matrix=m=>'<table>'+m.map(row=>'<tr>'+row.map(x=>'<td>'+fmt(x)+'</td>').join('')+'</tr>').join('')+'</table>';
    $('answer').innerHTML='<div dir="ltr"><b>'+(mode==='solve'?'X = A⁻¹B':options[mode])+'</b>'+matrix(out)+'</div>'+
      (mode==='solve'?'<div dir="ltr">det(A) = '+d+'<br>A⁻¹'+matrix(inverse(a,d))+'</div>':'');
  }
  $('calc').onsubmit=e=>{e.preventDefault();calculate()};
  calculate();
}

function probabilityOutline(course) {
  const chapter = course.lessons.filter(l=>!['binomial','variance'].includes(l.id));
  const supplement = course.lessons.filter(l=>!chapter.includes(l));
  const file = document.querySelector('meta[name="course-pdf"]')?.content;
  const reference = file ? '<a class="start" target="_blank" rel="noopener noreferrer" href="'+file+'">'+icon('book')+L('Open chapter PDF','Ouvrir le chapitre PDF','فتح ملف الفصل PDF')+'</a>' : '';
  return '<div class="rowTitle"><h2>'+L('Chapter 1 · Probability spaces','Chapitre 1 · Espaces probabilisés','الفصل الأول · فضاءات الاحتمال')+'</h2>'+reference+'</div>'+
    topicList(chapter)+'<h2>'+L('Further practice','Pour aller plus loin','تمارين إضافية')+'</h2>'+topicList(supplement);
}

// The four mutually exclusive regions are sufficient for every calculation.
const regions = [3,2,1,4];
function probabilityView(){
  const names = [
    L('A only','A seul','A فقط'), L('Both','Les deux','كلاهما'),
    L('B only','B seul','B فقط'), L('Neither','Aucun','لا أحد')
  ];
  $('study').innerHTML = `<div class="deskHead"><h1>${getName('probLab')}</h1>
    <a href="#subject/stats">${getName('subjects')} · ${textOf(catalog.find(c=>c.id==='stats').title)}</a></div>
    <div class="card sheet probability"><p>${L('Enter the number of equally likely outcomes in each region. The circles show membership, and the numbers show the counts.',
      'Saisissez les effectifs des quatre zones pour des issues équiprobables. Les cercles représentent les ensembles et les nombres donnent les effectifs.',
      'أدخل عدد النتائج المتساوية الاحتمال في كل منطقة. تبين الدوائر الانتماء والأرقام عدد النتائج.')}</p>
    <div class="regionInputs">${names.map((title,i)=>'<label>'+title+'<input type="number" step="1" min="0" max="999" required value="'+regions[i]+'"></label>').join('')}</div>
    <div class="vennSplit"><div id="venn"></div><div id="probOut" aria-live="polite"></div></div>
    <p id="probWhy"></p></div>`;
  const inputs=[...document.querySelectorAll('.regionInputs input')];
  function refresh(){
    const out=$('probOut');
    if(inputs.some(x=>!x.validity.valid)){
      $('probWhy').textContent=L('Use integers from 0 to 999.','Entiers de 0 à 999.','أدخل أعدادًا صحيحة من 0 إلى 999.');
      $('venn').replaceChildren();out.replaceChildren();return;
    }
    inputs.forEach((x,i)=>regions[i]=Number(x.value));
    const [left,both,right,neither]=regions;
    const union=left+both+right, n=union+neither, a=left+both, b=right+both;
    $('venn').innerHTML=`<svg viewBox="0 0 420 285" dir="ltr" role="img" aria-label="${names.map((s,i)=>s+' '+regions[i]).join(', ')}">
      <rect x="3" y="3" width="414" height="279" rx="20" fill="var(--bg)" stroke="var(--line)"/>
      <g fill-opacity=".19" stroke-width="2.5"><circle cx="151" cy="142" r="111" fill="#12a688" stroke="#10997d"/>
      <circle cx="269" cy="142" r="111" fill="#7f7cec" stroke="#8075dc"/></g>
      <g text-anchor="middle" font-size="20" font-weight="600" fill="var(--ink)"><text x="24" y="31">Ω</text>
      <text x="145" y="74">A</text><text x="275" y="74">B</text><text x="103" y="151">${left}</text>
      <text x="210" y="151">${both}</text><text x="317" y="151">${right}</text><text x="380" y="265">${neither}</text></g></svg>`;
    const ratio=(k,m)=>m?k+' / '+m+' ≈ '+fmt(k/m):L('Undefined','Non définie','غير معرّف');
    out.innerHTML=[['P(A)',a,n],['P(B)',b,n],['P(A ∩ B)',both,n],['P(A ∪ B)',union,n],['P(Aᶜ)',n-a,n],['P(A | B)',both,b],['P(B | A)',both,a]]
      .map(([label,k,m])=>'<div dir="ltr"><b>'+label+'</b><span>'+ratio(k,m)+'</span></div>').join('');
    const verdict = !n?L('Add at least one outcome.','Ajoutez au moins une issue.','أضف نتيجة واحدة على الأقل.'):
      both*n===a*b?L('Independent events','Événements indépendants','حدثان مستقلان'):L('Dependent events','Événements dépendants','حدثان غير مستقلين');
    $('probWhy').innerHTML='<strong>'+verdict+'</strong>'+(n?'<br><bdi dir="ltr">P(A ∩ B) = '+both+'/'+n+(both*n===a*b?' = ':' ≠ ')+a+'/'+n+' × '+b+'/'+n+' = P(A) × P(B)</bdi>':'');
  }
  inputs.forEach(x=>x.oninput=refresh);refresh();
}
