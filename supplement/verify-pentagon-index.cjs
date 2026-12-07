'use strict';
const D = 10n ** 40n;
const floor = (x,y) => x / y - (x % y < 0n ? 1n : 0n);
const ceil = (x,y) => -floor(-x,y);
const min = xs => xs.reduce((a,b) => a < b ? a : b);
const max = xs => xs.reduce((a,b) => a > b ? a : b);
const I = x => [BigInt(x)*D,BigInt(x)*D];
const add = (x,y) => [x[0]+y[0],x[1]+y[1]];
const neg = x => [-x[1],-x[0]];
const sub = (x,y) => add(x,neg(y));
const mul = (x,y) => {
  const ps = x.flatMap(a => y.map(b => a*b));
  return [floor(min(ps),D),ceil(max(ps),D)];
};
const div = (x,y) => {
  if (y[1] < 0n) return div(neg(x),neg(y));
  if (y[0] <= 0n) throw Error('division interval touches zero');
  return [min(x.flatMap(a => y.map(b => floor(a*D,b)))),max(x.flatMap(a => y.map(b => ceil(a*D,b))))];
};
function isqrt(x) {
  if (x < 0n) throw Error('negative radicand');
  if (x === 0n) return 0n;
  let u=x, v=(u+1n)/2n;
  while(v<u) { u=v; v=(u+x/u)/2n; }
  return u;
}
const sqrt = x => [isqrt(x[0]*D),isqrt(x[1]*D)+1n];
function log(x) {
  const y=div(sub(x,I(1)),add(x,I(1)));
  if (y[0]<0n || 5n*y[1]>3n*D) throw Error('log domain');
  const ratio=mul(y,y);
  let power=y, sum=I(0);
  for(let j=0;j<100;j++) {
    sum=add(sum,div(power,I(2*j+1)));
    power=mul(power,ratio);
  }
  // The remaining terms are bounded above by 2*(3/5)^201/(1-(3/5)^2) < 10^-40.
  return add(mul(I(2),sum),[0n,1n]);
}
function exp(x) {
  if(x[0]<0n || x[1]>6n*D) throw Error('exp domain');
  let term=I(1),sum=term;
  for(let j=1;j<=120;j++) { term=div(mul(term,x),I(j)); sum=add(sum,term); }
  // The remaining terms are bounded above by (6^121/121!)/(1-6/122) < 10^-40.
  return add(sum,[0n,1n]);
}
const exponent=[7563672008373n*10n**28n,7563672008374n*10n**28n];
const cos1=div(sub(sqrt(I(5)),I(1)),I(4));
const cos2=neg(div(add(sqrt(I(5)),I(1)),I(4)));
const sin1=sqrt(sub(I(1),mul(cos1,cos1)));
const sin2=sqrt(sub(I(1),mul(cos2,cos2)));
const q=[[I(1),I(0)],[cos1,sin1],[cos2,sin2],[cos2,neg(sin2)],[cos1,neg(sin1)]];
const free=[0,2,3,4,5,6,7];
const B=free.map(i=>Array.from({length:10},(_,j)=>i===j?1:(j===8+i%2?-1:0)));
const matrix=B.map(u=>B.map(v=>I(0)));
let lambda=I(0);
for(let i=0;i<5;i++) for(let j=0;j<i;j++) {
  const delta=q[i].map((x,k)=>sub(x,q[j][k]));
  const r2=add(mul(delta[0],delta[0]),mul(delta[1],delta[1]));
  const w=div(I(1),exp(mul(div(exponent,I(2)),log(r2))));
  lambda=add(lambda,div(mul(r2,w),I(5)));
  const diffs=B.map(u=>[u[2*i]-u[2*j],u[2*i+1]-u[2*j+1]]);
  const projections=diffs.map(u=>add(mul(I(u[0]),delta[0]),mul(I(u[1]),delta[1])));
  for(let a=0;a<B.length;a++) for(let b=0;b<B.length;b++) {
    const e=I(diffs[a][0]*diffs[b][0]+diffs[a][1]*diffs[b][1]);
    matrix[a][b]=add(matrix[a][b],mul(w,sub(div(mul(exponent,mul(projections[a],projections[b])),r2),e)));
  }
}
for(let a=0;a<B.length;a++) for(let b=0;b<B.length;b++) {
  const gram=B[a].reduce((sum,v,j)=>sum+v*B[b][j],0);
  matrix[a][b]=add(matrix[a][b],mul(lambda,I(gram)));
}
const pivots=[];
for(let i=0;i<B.length;i++) {
  const p=matrix[i][i];
  if(p[0]<=0n && p[1]>=0n) throw Error('undecided pivot '+i);
  pivots.push(p);
  for(let a=i+1;a<B.length;a++) for(let b=i+1;b<B.length;b++) {
    matrix[a][b]=sub(matrix[a][b],div(mul(matrix[a][i],matrix[i][b]),p));
  }
}
if(pivots.filter(p=>p[1]<0n).length!==2) throw Error('unexpected index');
function hundredths(n) {
  const sign=n<0n?'-':'';
  const m=n<0n?-n:n;
  return sign+(m/100n)+'.'+String(m%100n).padStart(2,'0');
}
const enclosures=pivots.map(p=>[hundredths(floor(100n*p[0],D)),hundredths(ceil(100n*p[1],D))]);
console.log(enclosures);

