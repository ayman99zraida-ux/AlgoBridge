const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {sortTrace, graphTrace} = require('../dist/engine.js');

test('quicksort keeps duplicates and snapshots the original array', () => {
  for (const input of [[9,1,1,5], [1,2,3], [3,3,3], [6,4,2,1]]) {
    const original = input.slice();
    const frames = sortTrace('quick', input);
    assert.deepEqual(input, original);
    assert.deepEqual(frames[0].a, original);
    assert.deepEqual(frames.at(-1).a, original.slice().sort((a,b)=>a-b));
    assert.notEqual(frames[0].a, frames.at(-1).a);
  }
});

const graph = {
  vertices: ['A','B','C','D','E'], start:'A', end:'D',
  edges: [['A','C',1],['A','B',6],['B','C',1],['B','D',0]]
};

test('graph traversals use vertex order and count unreachable vertices', () => {
  for (const kind of ['bfs','dfs']) {
    const frames = graphTrace(kind,graph);
    assert.deepEqual(frames.at(-1).order, ['A','B','C','D']);
    assert.equal(frames.at(-1).unseen, 1);
    assert.deepEqual(frames[0].order, kind === 'bfs' ? [] : ['A']);
  }
  const tree = {...graph, edges:graph.edges.filter(([u,v])=>u!=='B'||v!=='C')};
  assert.deepEqual(graphTrace('dfs',tree).at(-1).order, ['A','B','D','C']);
  assert.deepEqual(graphTrace('bfs',tree).at(-1).order, ['A','B','C','D']);
});

test('Dijkstra improves a route, accepts zero cost and handles a disconnected target', () => {
  const result = graphTrace('dijkstra',graph).at(-1);
  assert.deepEqual(result.path, ['A','C','B','D']);
  assert.equal(result.dist.D, 2);
  assert.equal(graphTrace('dijkstra',{...graph,end:'E'}).at(-1).action,'unreachable');
  assert.throws(()=>graphTrace('dijkstra',{...graph,edges:[['A','B',-1]]}),/nonnegative/);
});

test('every lesson can be bookmarked, translated and answered unambiguously', () => {
  const source = fs.readFileSync(path.join(__dirname,'../dist/courses.js'),'utf8');
  const rows = vm.runInNewContext(source + '\ncourseText').trim().split('\n');
  const ids = new Set();
  for (const row of rows) {
    const [id,...fields] = row.split('~');
    assert.ok(id && !ids.has(id),id);
    ids.add(id);
    const heading = id.startsWith('#');
    assert.equal(fields.length, heading ? 2 : 7, id);
    for (const field of fields) {
      const translations = field.split('|');
      assert.ok([1,3].includes(translations.length),id);
      assert.ok(translations.every(t=>t.trim().length),id);
    }
    if (heading) continue;
    for (let lang=0; lang<3; lang++) {
      const choices = fields.slice(-3).map(field=>field.split('|')[lang] || field);
      assert.equal(new Set(choices).size,3,id);
    }
  }
  for (const id of ['#stats','omega','sigma','inclusion','chain','independent','conditional','bayes']) {
    assert.ok(ids.has(id),id);
  }
});
