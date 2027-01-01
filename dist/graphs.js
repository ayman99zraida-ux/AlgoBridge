// These labels resolve at display time so a language change keeps the current step.
Object.assign(labels, {
  quick: ['Quick Sort','Tri rapide','الترتيب السريع'],
  graphs: ['Graphs','Graphes','الرسوم البيانية'],
  bfs: ['Breadth-first search','Parcours en largeur','البحث بالعرض'],
  dfs: ['Depth-first search','Parcours en profondeur','البحث بالعمق'],
  dijkstra: ['Dijkstra','Dijkstra','ديكسترا']
});
Object.assign(descriptions, {
  quick: ['Partition around the last value, then sort each side recursively.','Partitionner autour du dernier élément, puis trier chaque côté récursivement.','قسّم حول العنصر الأخير ثم رتّب كل جزء تكراريًا.'],
  bfs: ['Explore one level at a time with a queue. Edge weights are ignored.','Explorer niveau par niveau avec une file, sans tenir compte des poids.','استكشف مستوى تلو الآخر بطابور مع تجاهل الأوزان.'],
  dfs: ['Follow a branch to its end before backtracking. Neighbors are visited alphabetically.','Suivre chaque branche avant de revenir en arrière. Les voisins sont lus par ordre alphabétique.','اتبع كل فرع حتى نهايته ثم ارجع. تُزار العقد المجاورة بالترتيب الأبجدي.'],
  dijkstra: ['Find a minimum-cost route with nonnegative edge weights.','Trouver un chemin de coût minimal avec des poids positifs ou nuls.','ابحث عن مسار بأقل تكلفة مع أوزان غير سالبة.']
});
snippets.quick = {
  C: `void swap(int *a, int *b);
void quick(int a[], int lo, int hi) {
  if (lo >= hi) return;
  int pivot = a[hi];
  int i = lo;
  for (int j = lo; j < hi; j++) {
    if (a[j] <= pivot) {
      swap(&a[i], &a[j]);
      i++;
    }}
  swap(&a[i], &a[hi]);
  quick(a, lo, i-1);
  quick(a, i+1, hi);
}
void swap(int *a, int *b) {
  int t = *a; *a = *b; *b = t;
}`,
  Python: `def quick(a, lo, hi):
    if lo >= hi: return
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        if a[j] <= pivot:
            a[i], a[j] = a[j], a[i]
            i += 1

    a[i], a[hi] = a[hi], a[i]
    quick(a, lo, i-1)
    quick(a, i+1, hi)`,
  JavaScript: `function quick(a, lo, hi) {
  if (lo >= hi) return;
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) {
    if (a[j] <= pivot) {
      [a[i], a[j]] = [a[j], a[i]];
      i++;
    }}
  [a[i], a[hi]] = [a[hi], a[i]];
  quick(a, lo, i-1);
  quick(a, i+1, hi);
}`
};
snippets.bfs = {Pseudo: `queue = [start]
seen = {start}
while queue:
    u = queue.popFront()
    visit(u)
    for v in neighbors(u):
        if v not in seen:
            seen.add(v)
            queue.pushBack(v)
return visitOrder`};
snippets.dfs = {Pseudo: `dfs(u):
    seen.add(u)
    visit(u)
    for v in neighbors(u):
        if v not in seen:
            dfs(v)
    return
dfs(start)`};
snippets.dijkstra = {Pseudo: `dist = allInfinity()
dist[start] = 0
while unvisited:
    u = nearestUnvisited()
    if dist[u] == ∞: stop
    settle(u)
    if u == goal: return path(u)
    for v in unvisitedNeighbors(u):
        alt = dist[u] + weight(u,v)
        if alt < dist[v]:
            dist[v] = alt
            parent[v] = u`};

const positions = {A:[50,120],B:[196,44],C:[196,196],D:[365,44],E:[365,196],F:[510,120]};
const originalEdges = [['A','B',4],['A','C',2],['B','C',1],['B','D',5],
  ['C','D',8],['C','E',10],['D','E',2],['D','F',6],['E','F',3]];
let graph = {vertices:Object.keys(positions), edges:originalEdges, start:'A', end:'F'};
const isGraph = () => ['bfs','dfs','dijkstra'].includes(kind);

function explainNew(f) {
  const {active:u, from, cost, previous, pivot, i} = f;
  const v = f.a?.[i];
  switch(f.action) {
    case 'choosePivot': return L(`Choose ${pivot} as the pivot for indices ${f.lo} to ${f.hi}.`,`Choisir ${pivot} comme pivot entre les indices ${f.lo} et ${f.hi}.`,`اختر ${pivot} محورًا من الموضع ${f.lo} إلى ${f.hi}.`);
    case 'comparePivot': return v <= pivot
      ? L(`${v} ≤ ${pivot}. Include it in the left partition.`,`${v} ≤ ${pivot}. Inclure cette valeur dans la partie gauche.`,`القيمة ${v} لا تتجاوز المحور ${pivot}. ضعها في الجزء الأيسر.`)
      : L(`${v} > ${pivot}. Keep it on the right for now.`,`${v} > ${pivot}. Laisser cette valeur à droite pour le moment.`,`القيمة ${v} أكبر من ${pivot}. اتركها على اليمين مؤقتًا.`);
    case 'placePivot': return L(`Pivot ${pivot} is fixed at index ${i}. Sort the two remaining ranges.`,`Le pivot ${pivot} est fixé à l’indice ${i}. Trier les deux sous-tableaux.`,`استقر المحور ${pivot} في الموضع ${i}. رتّب الجزأين المتبقيين.`);
    case 'beginBFS': return L(`Start the queue with ${u}. Mark a node as seen as soon as it enters the queue.`,`Enfiler ${u}. Marquer chaque sommet dès son entrée dans la file.`,`ابدأ الطابور بالعقدة ${u}. علّم كل عقدة عند إدخالها.`);
    case 'visitBFS': return L(`Take ${u} from the front of the queue and visit it.`,`Défiler ${u} en tête de file et le visiter.`,`اسحب ${u} من بداية الطابور وزرها.`);
    case 'enqueue': return L(`Discover ${u} from ${from}. Add it at the back of the queue.`,`Depuis ${from}, découvrir ${u} et l’ajouter en queue.`,`اكتشفت ${u} من ${from}. أضفها في آخر الطابور.`);
    case 'visitDFS': return L(`Visit ${u} and look for its first unvisited neighbor.`,`Visiter ${u} et chercher son premier voisin non visité.`,`زر ${u} وابحث عن أول جار لم تتم زيارته.`);
    case 'backtrack': return L(`All neighbors of ${u} have been visited. Return from this call.`,`Tous les voisins de ${u} sont visités. Terminer cet appel.`,`زرت كل جيران ${u}. ارجع من هذا الاستدعاء.`);
    case 'traversed': return L('All reachable vertices visited. Unreachable vertices','Parcours terminé. Sommets inaccessibles','انتهت الزيارة. عدد العقد غير المتاحة')+' '+f.unseen+'.';
    case 'distStart': return L(`Set the distance to ${u} to zero. All other distances start at infinity.`,`Initialiser la distance de ${u} à zéro et les autres à l’infini.`,`اجعل مسافة ${u} صفرًا وبقية المسافات لا نهائية.`);
    case 'settle': return L(`${u} has the smallest tentative distance. Its cost is now final.`,`${u} a la plus petite distance provisoire. Son coût devient définitif.`,`للعقدة ${u} أصغر مسافة مؤقتة. أصبحت نهائية الآن.`);
    case 'relax': case 'retain': {
      const math = `⁦${from} → ${u} · ${f.dist[from]} + ${f.weight} = ${cost}⁩. `;
      return math + (cost < previous ?
        L(`Update the distance to ${u}.`,`Mettre à jour la distance de ${u}.`,`حدّث المسافة إلى ${u}.`) :
        L(`Keep the previous cost of ${previous}.`,`Garder l’ancien coût de ${previous}.`,`احتفظ بالتكلفة السابقة ${previous}.`));
    }
    case 'unreachable': return L('The destination cannot be reached. Try adding an edge.','Destination inaccessible. Essayez d’ajouter une arête.','لا يمكن الوصول إلى الوجهة. جرّب إضافة حافة.');
    case 'route': return L('Minimum cost','Coût minimal','أقل تكلفة')+' = '+f.dist[u]+' · ⁦'+f.path.join(' → ')+'⁩';
  }
}

function drawGraph(f) {
  const weighted = kind === 'dijkstra';
  const route = f.path || [];
  const pair = (a,b,u,v) => a === u && b === v || a === v && b === u;
  const lines = graph.edges.map(([a,b,w]) => {
    const [x,y] = positions[a], [X,Y] = positions[b];
    const focus = pair(a,b,f.active,f.from) || route.some((v,i) => i && pair(a,b,v,route[i-1]));
    const tag = weighted ? `<g transform="translate(${(x+X)/2} ${(y+Y)/2})"><rect x="-16" y="-12" width="32" height="24" rx="8"/><text y="6">${w}</text></g>` : '';
    return `<g class="${focus?'lit':''}"><line x1="${x}" y1="${y}" x2="${X}" y2="${Y}"/>${tag}</g>`;
  });
  const nodes = graph.vertices.map(v => {
    const [x,y] = positions[v];
    const status = route.includes(v)?'done':v===f.active?'now':f.order.includes(v)?'done':f.frontier.includes(v)?'waiting':'';
    const d = Number.isFinite(f.dist[v]) ? f.dist[v] : '∞';
    return `<g class="vertex ${status}" transform="translate(${x} ${y})"><circle r="29"/><text y="${weighted?-2:7}">${v}</text>${weighted?'<text class="distance" y="18">'+d+'</text>':''}</g>`;
  });
  const trail = weighted ? graph.start+' → '+graph.end : f.frontier.join(' · ') || '∅';
  const summary = weighted ? L('Route','Trajet','المسار') : kind==='bfs'?nameOf('queue'):nameOf('stack');
  const order = route.length ? route : f.order;
  $('canvas').innerHTML = '<svg dir="ltr" class="network" viewBox="0 0 560 240" role="img" aria-label="'+nameOf(kind)+'">'+lines.join('')+nodes.join('')+'</svg>';
  $('legend').innerHTML = '<span>'+summary+' <bdi dir="ltr">'+trail+'</bdi></span><span>'+
    (route.length?L('Path','Chemin','المسار الأمثل'):L('Visited','Visités','تمت زيارتها'))+
    ' <bdi dir="ltr">'+(order.join(' → ') || '∅')+'</bdi></span>';
}
function graphEditor(fields) {
  const choose = (id,title,value) => '<label>'+title+'<select id="'+id+'">'+graph.vertices.map(v =>
    '<option '+(value===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  fields.innerHTML = '<div class="endpoints">'+choose('origin',L('Start','Départ','البداية'),graph.start)+
    (kind==='dijkstra'?choose('destination',L('Goal','Arrivée','الهدف'),graph.end):'')+'</div><p>'+
    L('Enter a weight from 0 to 99. Clear a field to remove its edge. BFS and DFS ignore weights.',
      'Saisissez un poids de 0 à 99. Videz une case pour retirer une arête. Les parcours ignorent les poids.',
      'أدخل وزنًا من 0 إلى 99. امسح الخانة لحذف الحافة. يتجاهل بحث العرض والعمق الأوزان.')+
    '</p><div class="edgeFields" dir="ltr">'+originalEdges.map(([a,b])=>{
      const weight=graph.edges.find(([u,v])=>u===a && v===b)?.[2];
      return `<label>${a} — ${b}<input type="number" min="0" max="99" step="1" value="${weight??''}"></label>`;
    }).join('')+'</div>';
}
function readGraph() {
  const edges = [];
  document.querySelectorAll('.edgeFields input').forEach((input,i)=>{
    const [a,b]=originalEdges[i];
    if(input.value!=='') edges.push([a,b,Number(input.value)]);
  });
  graph = {...graph, edges, start:$('origin').value, end:$('destination')?.value || graph.end};
}

