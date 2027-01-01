// Pure trace generators. A frame owns its data so seeking never mutates history.
function sortTrace(kind, input) {
  if (kind === 'quick') return quickTrace(input);
  const a = [...input], frames = [], done = [];
  function record(action, i, j, line, mark = -1) {
    const inserting=kind==='insertion' && (action==='insertCompare'||action==='swap');
    frames.push({action, i, j, line, mark, a:[...a], done:inserting?[]:[...done]});
  }
  function swap(i, j, line) {
    [a[i], a[j]] = [a[j], a[i]];
    record('swap', i, j, line);
  }
  const n = a.length;
  if (kind === 'bubble') {
    for (let end=n-1; end>0; end--) {
      let changed=false;
      for (let j=0; j<end; j++) {
        record('compare', j, j+1, 5);
        if (a[j]>a[j+1]) { swap(j,j+1,6); changed=true; }
      }
      done.push(end);
      if (!changed) break;
      record('fixed',end,-1,10);
    }
  } else if (kind === 'selection') {
    for (let i=0; i<n-1; i++) {
      let m=i;
      for (let j=i+1; j<n; j++) {
        record('minimum',m,j,5,i);
        if (a[j]<a[m]) {m=j;record('foundMin',m,-1,6,i);}
      }
      if (m!==i) swap(i,m,8);
      done.push(i);
      record('fixed',i,-1,2);
    }
  } else if (kind === 'insertion') {
    done.push(0);
    for (let i=1; i<n; i++) {
      for (let j=i; j>0; j--) {
        record('insertCompare',j-1,j,4);
        if (a[j-1]<=a[j]) break;
        swap(j-1,j,5);
      }
      done.push(i);
      record('prefix',i,-1,2);
    }
  } else throw Error('Unknown sort');
  done.splice(0,done.length,...a.map((_,i)=>i));
  record('sorted',-1,-1,1);
  return frames;
}
function searchTrace(input, target) {
  const a=[...input].sort((x,y)=>x-y), frames=[];
  let low=0,high=a.length-1;
  while (low<=high) {
    const i=Math.floor((low+high)/2);
    const step={low,high,i,a,target};
    frames.push({...step,action:'inspect',line:4});
    if (a[i]===target) return [...frames,{...step,action:'hit',line:5,done:[i]}];
    const right=a[i]<target;
    frames.push({...step,action:right?'right':'left',line:right?6:7});
    if (right) low=i+1; else high=i-1;
  }
  return [...frames,{low,high,a,target,action:'miss',line:9}];
}
function structureTrace(kind,input) {
  const a=[], frames=[{a:[],line:1,action:'empty'}];
  for (const x of input) {
    if (kind==='tree' && a.length) {
      let k=0;
      const tree=treeLayout(a);
      while(k<a.length) {
        frames.push({a:[...a],x,i:k,action:x<a[k]?'branchL':'branchR',line:x<a[k]?4:6});
        const next=tree[k][x<a[k]?'left':'right'];
        if (next===undefined) break;
        k=next;
      }
    }
    a.push(x);
    frames.push({a:[...a],x,i:a.length-1,action:kind,line:kind==='tree'?2:3});
  }
  if (kind==='stack'||kind==='queue') {
    while(a.length) {
      const x=kind==='stack'?a.pop():a.shift();
      frames.push({a:[...a],x,action:kind==='stack'?'pop':'dequeue',line:5});
    }
  }
  return frames;
}
function treeLayout(a) {
  const nodes=[];
  a.forEach((value,i)=>{
    let parent=-1,depth=0,slot='root';
    if(i){
      parent=0;
      while(true){
        depth++;
        slot=value<a[parent]?'left':'right';
        if(nodes[parent][slot]===undefined) break;
        parent=nodes[parent][slot];
      }
      nodes[parent][slot]=i;
    }
    nodes.push({value,parent,depth});
  });
  let rank=0;
  function place(i) {
    if(i===undefined || !nodes.length) return;
    place(nodes[i].left);
    nodes[i].rank=rank++;
    place(nodes[i].right);
  }
  place(0);
  return nodes;
}
function pointerTrace([x,y]) {
  return [[x,y,-1],[x,y,0],[x+1,y,0],[x+1,y,1],[x+1,x+1,1],[x+1,x+1,-1]]
    .map(([a,b,p],i)=>({a,b,p,action:'ptr'+i,line:i+1}));
}

// Tableau for two nonnegative variables. Coefficients of M are kept separate
// from constants and compared lexicographically, never with a numeric penalty.
function simplex({goal,c,rows}) {
  const eps=1e-9,sign=goal==='min'?-1:1;
  const names=['x₁','x₂'], basis=[], artificial=[];
  const A=rows.map(([a,b,op,rhs])=>rhs<0?[-a,-b,{'<=':'>=','>=':'<=','=':'='}[op],-rhs]:[a,b,op,rhs]);
  let table=A.map(r=>r.slice(0,2));
  function column(i,name,value) {
    names.push(name);
    table.forEach((r,j)=>r.push(i===j?value:0));
    return names.length-1;
  }
  A.forEach((r,i)=>{
    if(r[2]!=='=') basis[i]=column(i,'s'+(i+1),r[2]==='<='?1:-1);
    if(r[2]!=='<='){
      basis[i]=column(i,'a'+(i+1),1);
      artificial.push(basis[i]);
    }
  });
  const N=names.length;
  table.forEach((r,i)=>r.push(A[i][3]));
  const frames=[];
  for(let iter=0;iter<=80;iter++){
    const costs=names.map((_,j)=>j<2?sign*c[j]:0);
    const penalty=names.map((_,j)=>artificial.includes(j)?-1:0);
    function reduced(coefs){
      return [...coefs,0].map((v,j)=>table.reduce((s,r,i)=>s-coefs[basis[i]]*r[j],v));
    }
    const m=reduced(penalty), d=reduced(costs);
    const solution=names.map((_,j)=>basis.includes(j)?table[basis.indexOf(j)][N]:0);
    const z=c[0]*solution[0]+c[1]*solution[1];
    const state={names,table:table.map(r=>[...r]),basis:[...basis],m,d,solution,z,iter};
    // Bland's rule breaks ties by variable index.
    const col=names.findIndex((_,j)=>!basis.includes(j)&&(m[j]>eps||(Math.abs(m[j])<=eps&&d[j]>eps)));
    const infeasible=artificial.some(j=>solution[j]>eps);
    if(iter===80 || ![...table.flat(),...m,...d,z].every(Number.isFinite)){
      frames.push({...state,action:'limit',line:7}); break;
    }
    if(col===-1){
      frames.push({...state,action:infeasible?'infeasible':'optimal',line:7}); break;
    }
    const ratios=table.map(r=>r[col]>eps?r[N]/r[col]:Infinity);
    const best=Math.min(...ratios);
    if(best===Infinity){
      // A zero-penalty improving ray can coexist with a positive artificial
      // variable. Check feasibility separately before claiming unboundedness.
      let action='unbounded';
      if(infeasible){
        const phase=c.some(Boolean)?simplex({goal,c:[0,0],rows}).at(-1).action:'infeasible';
        if(phase!=='optimal') action=phase;
      }
      frames.push({...state,action,line:5,col}); break;
    }
    const row=ratios.reduce((k,r,i)=>Math.abs(r-best)<=eps&&(k===-1||basis[i]<basis[k])?i:k,-1);
    frames.push({...state,action:'pivot',line:4,row,col,ratios});
    const pivot=table[row][col];
    table[row]=table[row].map(v=>v/pivot);
    table=table.map((r,i)=>i===row?r:r.map((v,j)=>v-r[col]*table[row][j]));
    basis[row]=col;
  }
  return frames;
}
// Lomuto partition, with a fixed pivot at the end of each active range.
function quickTrace(input) {
  const a = input.slice(), done = [], frames = [];
  function visit(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      done.push(lo);
      return;
    }
    const pivot = a[hi];
    function record(action, line, i, j = -1) {
      frames.push({action, line, a: a.slice(), done: done.slice(), lo, hi, i, j, pivot});
    }
    record('choosePivot', 3, hi);
    let boundary = lo;
    for (let j = lo; j < hi; j++) {
      record('comparePivot', 6, j, hi);
      if (a[j] <= pivot) {
        if (boundary !== j) {
          [a[boundary], a[j]] = [a[j], a[boundary]];
          record('swap', 7, boundary, j);
        }
        boundary++;
      }
    }
    [a[boundary], a[hi]] = [a[hi], a[boundary]];
    done.push(boundary);
    record('placePivot', 10, boundary);
    visit(lo, boundary - 1);
    visit(boundary + 1, hi);
  }
  visit(0, a.length - 1);
  frames.push({a, action: 'sorted', done: a.map((_, i) => i), i: -1, j: -1, line: -1});
  return frames;
}

// Undirected graph. The order of vertices breaks ties deterministically.
// An edge is [from, to, weight], where weight is nonnegative.
function graphTrace(kind, {vertices, edges, start, end}) {
  const adjacency = new Map(vertices.map(v => [v, []]));
  if (!['bfs','dfs','dijkstra'].includes(kind) || adjacency.size !== vertices.length ||
      !adjacency.has(start) || (kind === 'dijkstra' && !adjacency.has(end))) {
    throw new Error('Invalid graph or traversal');
  }
  for (const [u, v, w] of edges) {
    if (!adjacency.has(u) || !adjacency.has(v) || !Number.isFinite(w) || w < 0) {
      throw new Error('Edges require known vertices and nonnegative weights');
    }
    adjacency.get(u).push([v, w]);
    adjacency.get(v).push([u, w]);
  }
  const rank = new Map(vertices.map((v, i) => [v, i]));
  for (const list of adjacency.values()) list.sort(([a],[b]) => rank.get(a) - rank.get(b));
  const seen = new Set(), order = [], frames = [], frontier = [];
  const distances = Object.fromEntries(vertices.map(v => [v, Infinity]));
  const parents = new Map();
  function record(action, line, active, extra = {}) {
    frames.push({action, line, active, order: order.slice(), frontier: frontier.slice(),
      dist: {...distances}, ...extra});
  }
  if (kind === 'bfs') {
    frontier.push(start);
    seen.add(start);
    record('beginBFS', 1, start);
    while (frontier.length) {
      const u = frontier.shift();
      order.push(u);
      record('visitBFS', 4, u);
      for (const [v] of adjacency.get(u)) {
        if (seen.has(v)) continue;
        seen.add(v);
        frontier.push(v);
        record('enqueue', 9, v, {from: u});
      }
    }
  } else if (kind === 'dfs') {
    function visit(u, from) {
      seen.add(u);
      order.push(u);
      frontier.push(u);
      record('visitDFS', 3, u, {from});
      for (const [v] of adjacency.get(u)) {
        if (!seen.has(v)) visit(v, u);
      }
      frontier.pop();
      record('backtrack', 7, u, {parent: frontier.at(-1)});
    }
    visit(start);
  } else {
    distances[start] = 0;
    record('distStart', 2, start);
    while (seen.size < vertices.length) {
      let u;
      for (const v of vertices) {
        if (!seen.has(v) && distances[v] < (u === undefined ? Infinity : distances[u])) u = v;
      }
      if (u === undefined) break;
      seen.add(u);
      order.push(u);
      record('settle', 6, u);
      if (u === end) {
        const path = [end];
        while (parents.has(path[0])) path.unshift(parents.get(path[0]));
        record('route', 7, end, {path});
        return frames;
      }
      for (const [v, weight] of adjacency.get(u)) {
        if (seen.has(v)) continue;
        const previous = distances[v], cost = distances[u] + weight;
        const improve = cost < previous;
        if (improve) {
          distances[v] = cost;
          parents.set(v, u);
        }
        record(improve ? 'relax' : 'retain', improve ? 11 : 10, v,
          {from: u, weight, previous, cost});
      }
    }
    record('unreachable', 5, end);
    return frames;
  }
  record('traversed', kind === 'bfs' ? 10 : 8, null, {unseen: vertices.length - seen.size});
  return frames;
}

if (typeof module !== 'undefined') {
  module.exports = {sortTrace, searchTrace, treeLayout, structureTrace, pointerTrace, simplex, graphTrace};
}
