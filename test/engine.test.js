const {test} = require('node:test');
const assert = require('node:assert/strict');
const {sortTrace,searchTrace,pointerTrace,treeLayout,structureTrace,simplex}=require('../dist/engine');

for(const kind of ['bubble','insertion','selection']){
  test(kind+' sorts duplicates, sorted and reverse arrays without changing input',()=>{
    for(const a of [[1,2,3],[4,3,2,1],[7,2,7,2,3],[5,5],[1,8,5,6,3,9,2]]){
      const copy=[...a],frames=sortTrace(kind,a);
      assert.deepEqual(a,copy);
      assert.deepEqual(frames[0].a,copy);
      assert.deepEqual(frames.at(-1).a,copy.sort((x,y)=>x-y));
      assert.equal(frames.at(-1).done.length,a.length);
      for(const frame of frames)assert.deepEqual([...frame.a].sort((x,y)=>x-y),copy);
    }
  });
}
test('binary search handles missing keys and sorts a copy',()=>{
  const a=[12,8,6,22];
  assert.equal(searchTrace(a,12).at(-1).i,2);
  assert.equal(searchTrace(a,7).at(-1).action,'miss');
  assert.deepEqual(a,[12,8,6,22]);
});
test('stack and queue remove in opposite orders',()=>{
  for(const kind of ['stack','queue']){
    const frames=structureTrace(kind,[1,2,3]);
    assert.deepEqual(frames.slice(-3).map(f=>f.x),kind==='queue'?[1,2,3]:[3,2,1]);
    assert.deepEqual(frames.at(-1).a,[]);
  }
});
test('list and tree retain all inserted values, including duplicates',()=>{
  const a=[6,2,3,9,6];
  for(const kind of ['list','tree'])assert.deepEqual(structureTrace(kind,a).at(-1).a,a);
  assert.deepEqual(treeLayout(a).map(n=>n.parent),[-1,0,1,0,3]);
  assert.deepEqual(treeLayout(a).sort((x,y)=>x.rank-y.rank).map(n=>n.value),[2,3,6,6,9]);
});
test('pointer dereference changes the selected value only',()=>{
  const f=pointerTrace([3,7]);
  assert.deepEqual(f.map(({a,b,p})=>[a,b,p]),[[3,7,-1],[3,7,0],[4,7,0],[4,7,1],[4,4,1],[4,4,-1]]);
});
function solve(c,rows,goal='max'){
  return simplex({goal,c,rows}).at(-1);
}
test('simplex maximizes the first model',()=>{
  const r=solve([3,2],[[1,1,'<=',4],[1,0,'<=',2],[0,1,'<=',3]]);
  assert.equal(r.action,'optimal');
  assert.deepEqual(r.solution.slice(0,2),[2,2]);
  assert.equal(r.z,10);
});
test('symbolic Big M handles minimization and equality',()=>{
  const r=solve([2,3],[[1,1,'>=',4],[1,2,'>=',6]],'min');
  assert.equal(r.action,'optimal');
  assert.deepEqual(r.solution.slice(0,2),[2,2]);
  assert.equal(r.z,10);
  assert.equal(solve([1,2],[[-1,-1,'=',-4]]).z,8);
  assert.equal(solve([1,2],[[1,1,'=',4]],'min').z,4);
});
test('handles unbounded and infeasible cases',()=>{
  assert.equal(solve([2,1],[[1,1,'>=',1]]).action,'unbounded');
  assert.equal(solve([1,1],[[1,0,'<=',1],[1,0,'>=',3]]).action,'infeasible');
  assert.equal(solve([1,1],[[0,0,'=',1]]).action,'infeasible');
  assert.equal(solve([1,1],[[1,1,'<=',0]]).z,0);
});
