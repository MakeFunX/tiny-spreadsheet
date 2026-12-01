import fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
const er=x=>({e:x}),V=()=>er('#VALUE!'),W=()=>er('#DIV/0!'),X=()=>er('#NUM!'),Y=()=>er('#N/A'),Z=()=>er('#REF!'),iE=v=>v?.e,fin=x=>isFinite(x)?x:X()
let m
function tk(s){s=s.trim();const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const o=[];let a=0
while(a<s.length){R.lastIndex=a;const q=R.exec(s);if(!q)throw 0;a=R.lastIndex;const k=q.findIndex((v,j)=>j&&v);o.push(k<2?['n',+q[1]]:k<3?['s',q[2].slice(1,-1).replaceAll('""','"')]:k<4?['r',q[3].replaceAll('$','')]:k<5?['w',q[4].toUpperCase()]:['o',q[5]])}return o}
const cp=s=>[s.charCodeAt(0)-64,+s.slice(1)];function ps(s,A){const t=tk(s);let i=0
const is=v=>t[i]?.[0]=='o'&&t[i][1]==v
const bi=(n,o)=>()=>{let a=n();while(t[i]?.[0]=='o'&&o.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}return a}
const pr=()=>{const x=t[i++];if(!x)throw 0
if(x[0]=='n'||x[0]=='s')return['l',x[1]]
if(x[0]=='r'){const p=x[1].split(':');let n;if(p.length<2){const a=cp(p[0]);n=['r',a[0],a[1],a[0],a[1]]}else{const a=cp(p[0]),b=cp(p[1]);n=['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}A.push(n);return n}
if(x[0]=='w'){if(is('(')){i++;const A=[];if(!is(')')){A.push(cm());while(is(',')){i++;A.push(cm())}}if(!is(')'))throw 0;i++;return['f',x[1],A]}
if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}
if(x[1]=='('){const e=cm();if(!is(')'))throw 0;i++;return e}throw 0}
const un=()=>{if(is('-')||is('+')){const o=t[i++][1];return['u',o,un()]}return pr()}
const pc=()=>{let a=un();while(is('%')){i++;a=['p',a]}return a}
const cm=bi(bi(bi(bi(bi(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']),q=cm();if(i<t.length)throw 0;return q}
const ds=(y,mo,d)=>Date.UTC(y,mo-1,d)/864e5+25569,co=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
function sv(tx){const C=[],at={}
for(const L of tx.split('\n')){if(!L)continue;const t=L.indexOf('\t'),rf=L.slice(0,t),[c,r]=cp(rf),x={c,r,rf,a:0,v:NaN};if(L[t+1]=='='){x.g=[];x.a=ps(L.slice(t+2),x.g)}else x.v=co(L.slice(t+1));at[r*32+c]=x;C.push(x)}
const F=C.filter(x=>x.a)
for(const f of F){const A=f.g,o=new Set()
for(const s of A){if(s[0]=='r'){const g=at[s[2]*32+s[1]];if(g&&g.a)o.add(g)}else for(const g of F)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])o.add(g)}
f.d=o}
const ci=new Set()
for(const f of F){const sn=new Set(),st=[...f.d];let w;while(w=st.pop()){if(w===f){ci.add(f);break}if(!sn.has(w)){sn.add(w);st.push(...w.d)}}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const tN=v=>typeof v=='number'?v:v===null?0:iE(v)?v:typeof v=='boolean'?+v:((m=NT.exec(v))?m[2]=='%'?+m[1]/100:+m[1]:V())
const tT=v=>typeof v=='string'?v:v===null?'':iE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':''+ +v.toPrecision(15);const tB=v=>typeof v=='boolean'?v:iE(v)?v:v===null?!1:typeof v=='number'?v!=0:((m=v.toUpperCase())=='TRUE'?!0:m=='FALSE'?!1:V())
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;const od=(a,b)=>{if(a==null)a=b==null?0:typeof b=='number'?0:typeof b=='string'?'':!1;else if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':!1;const A=rk(a),B=rk(b);if(A!=B)return A<B?-1:1;if(A==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return er('#CIRC!');if(x.v!==x.v&&(x.v=ev(x.a))==null)x.v=0;return x.v}
const rc=n=>n[0].toUpperCase()=='R'?n.slice(1):null;const cO=(q,f)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(f?q[0]:q[2]);c++)o.push(cv(c,r));return o}
const ns=a=>{const o=[];for(const g of a){const q=rc(g);if(q){for(const v of cO(q)){if(iE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tN(ev(g));if(iE(v))return v;o.push(v)}}return o}
const lk=(v,l,t)=>{let f=-1;if(v==null||iE(v))return f;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||iE(x)||rk(x)!=r)continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const ct=(a,l,h)=>a.length>=l&&a.length<=h,wh=v=>iE(v)?v:Math.trunc(v);const sd=(a,l)=>{if(!ct(a,1,2))return V();const t=tT(ev(a[0]));if(iE(t))return t;const n=a.length==2?wh(tN(ev(a[1]))):1;if(iE(n))return n;if(n<0)return V();return l?t.slice(0,n):n==0?'':t.slice(-n)}
const pt=(a,k)=>{if(!ct(a,1,1))return V();let n=tN(ev(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return X();const t=new Date((n-25569)*864e5);return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()}
const sm=a=>{const x=ns(a);if(iE(x))return x;let s=0;for(const v of x)s+=v;return s},FN={
SUM:a=>{const s=sm(a);return iE(s)?s:fin(s)},AVERAGE:a=>{const x=ns(a);if(iE(x))return x;if(!x.length)return W();return fin(sm(a)/x.length)},
MIN:a=>{const x=ns(a);return iE(x)?x:x.reduce((m,v)=>v<m?v:m,x[0]||0)},MAX:a=>{const x=ns(a);return iE(x)?x:x.reduce((m,v)=>v>m?v:m,x[0]||0)},
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q){for(const v of cO(q))if(typeof v=='number')n++;continue}const v=ev(g),t=typeof v;if(t=='number'||t=='boolean')n++;else if(t=='string'&&!iE(tN(v)))n++}return n},IF:a=>{if(!ct(a,2,3))return V();const c=tB(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(!ct(a,3,4))return V();const v=ev(a[0]);if(iE(v))return v;if(v===null)return Y();const q=rc(a[1]);if(!q)return V();const c=wh(tN(ev(a[2])));if(iE(c))return c;const p=a.length==4?tB(ev(a[3])):!0;if(iE(p))return p;if(c<1)return V();if(c>q[2]-q[0]+1)return Z();const k=lk(v,cO(q,1),p?1:0);if(k<0)return Y();return cv(q[0]+c-1,q[1]+k)},INDEX:a=>{if(!ct(a,2,3))return V();const q=rc(a[0]);if(!q)return V();let r=wh(tN(ev(a[1])));if(iE(r))return r;let c=1;if(a.length==3){c=wh(tN(ev(a[2])));if(iE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V();if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Z();return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return V();const v=ev(a[0]);if(iE(v))return v;if(v===null)return Y();const q=rc(a[1]);if(!q)return V();let t=1;if(a.length==3){t=wh(tN(ev(a[2])));if(iE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return Y();const k=lk(v,cO(q),t);return k<0?Y():k+1},CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?cO(q):[ev(g)]){const t=tT(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),LEN:a=>{if(!ct(a,1,1))return V();const t=tT(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return V();const p=a.map(g=>wh(tN(ev(g)))),e=p.find(iE);if(e)return e;const[y,mo,d]=p;if(y<1900||y>9999)return X();const s=ds(y,mo,d);if(!(s>=61&&s<=2958465))return X();return s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function bn(op,a,b){if(op=='&'){const s=tT(a);if(iE(s))return s;const t=tT(b);return iE(t)?t:s+t}if('=<>'.includes(op[0])){if(iE(a))return a;if(iE(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=tN(a);if(iE(x))return x;const y=tN(b);if(iE(y))return y
if(op=='+')return fin(x+y);if(op=='-')return fin(x-y);if(op=='*')return fin(x*y)
if(op=='/')return y==0?W():fin(x/y)
if(x==0&&y==0)return X();if(x==0&&y<0)return W()
const p=Math.pow(x,y);return p!=p?X():fin(p)}function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return cv(n[1],n[2]);if(k=='R')return V();if(k=='n'||k=='f'&&!Object.hasOwn(FN,n[1]))return er('#NAME?')
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tN(v);return iE(x)?x:-x||0}
if(k=='p'){const x=tN(ev(n[1]));return iE(x)?x:x/100}
if(k=='f')return FN[n[1]](n[2])
return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>v?.e??(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0))
return C.filter(x=>x.a).map(x=>x.rf+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const w=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',sv(w))}
