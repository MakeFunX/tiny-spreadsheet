import fs from'node:fs'
const E=c=>({e:c}),VE=E('#VALUE!'),DE=E('#DIV/0!'),RE=E('#REF!'),NE=E('#NAME?'),AE=E('#N/A'),UE=E('#NUM!'),CE=E('#CIRC!'),IE=v=>v&&v.e,FN=x=>isFinite(x)?x:UE,IN=v=>typeof v=='number',IS=v=>typeof v=='string',IB=v=>typeof v=='boolean'
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y
const TK=s=>{s=s.trim();const o=[];let i=0;TR.lastIndex=0;while(i<s.length){const m=TR.exec(s);if(!m)throw 0;i=TR.lastIndex;let k=1;while(m[k]===undefined)k++;o.push([k,k==1?+m[1]:k==2?m[2].slice(1,-1).replaceAll('""','"'):k==3?m[3].replaceAll('$',''):k==4?m[4].toUpperCase():m[5]])}return o}
const CC=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const PF=s=>{const T=TK(s);let i=0;const is=v=>T[i]&&T[i][0]==5&&T[i][1]==v,xp=v=>{if(!is(v))throw 0;i++}
const OP=['=<><><=>=','&','+-','*/','^']
const X=p=>{let a=p<5?X(p+1):pc();while(p<5&&T[i]&&OP[p].includes(T[i][1])){const o=T[i++][1];a=['b',o,a,X(p+1)]}return a}
const pr=()=>{const t=T[i++];if(!t)throw 0;if(t[0]<3)return['l',t[1]];if(t[0]==3){const a=CC(t[1]);if(is(':')){i++;const b=CC(T[i++][1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return['r',a[0],a[1],a[0],a[1]]}if(t[0]==4){if(is('(')){i++;const g=[];if(!is(')')){g.push(X(0));while(is(',')){i++;g.push(X(0))}}xp(')');return['f',t[1],g]}if(t[1]=='TRUE'||t[1]=='FALSE')return['l',t[1]=='TRUE'];return['w',t[1]]}if(t[0]==5&&t[1]=='('){const e=X(0);xp(')');return e}throw 0}
const un=()=>{if(is('-')||is('+')){const o=T[i++][1];return['u',o,un()]}return pr()}
const pc=()=>{let a=un();while(is('%')){i++;a=['p',a]}return a}
const t=X(0);if(i<T.length)throw 0;return t}
const CN=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c
const PW=t=>{const o=[];for(const l of t.split('\n')){if(!l)continue;const p=l.split('\t'),q=p[0];o.push({n:q,c:q.charCodeAt(0)-64,r:+q.slice(1),s:p[1]})}return o}
const NO=(n,A)=>{const k=n[0];if(k=='r'||k=='R')A.push(n);else if(k=='b'){NO(n[2],A);NO(n[3],A)}else if(k=='u')NO(n[2],A);else if(k=='p')NO(n[1],A);else if(k=='f')for(const a of n[2])NO(a,A)}
let AT,CI
const SH=cs=>{AT=new Map();for(const x of cs){const f=x.s[0]=='=';AT.set(x.r*32+x.c,{...x,f,a:f?PF(x.s.slice(1)):null,v:f?undefined:CN(x.s)})}
const Q=[...AT.values()].filter(x=>x.f)
const DP=f=>{const A=[];NO(f.a,A);const o=[];for(const s of A){if(s[0]=='r'){const g=AT.get(s[2]*32+s[1]);if(g&&g.f)o.push(g)}else for(const g of Q)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])o.push(g)}return o}
const CY=f=>{const s=new Set([f]),q=[f];while(q.length){const x=q.pop();for(const w of DP(x)){if(w===f)return 1;if(!s.has(w)){s.add(w);q.push(w)}}}return 0}
CI=new Set(Q.filter(f=>CY(f)))
return[...AT.values()]}
const CV=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return CE;return x.v===undefined?x.v=RS(EV(x.a)):x.v}
const RS=v=>v===null?0:v??VE
const TN=v=>{if(IN(v))return v;if(v===null)return 0;if(IE(v))return v;if(IB(v))return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:VE}
const TT=v=>{if(IS(v))return v;if(v===null)return '';if(IE(v))return v;if(IB(v))return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)}
const TB=v=>{if(IB(v))return v;if(IE(v))return v;if(v===null)return false;if(IN(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:VE}
const RK=v=>IN(v)?0:IS(v)?1:2
const OD=(a,b)=>{if(a===null)a=b===null?null:IN(b)?0:IS(b)?'':false;if(b===null)b=IN(a)?0:IS(a)?'':false;if(a===null)return 0;const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0}
const ST=(a,b)=>a!==null&&b!==null&&!IE(a)&&!IE(b)&&RK(a)==RK(b)
const RC=n=>n[0]=='R'||n[0]=='r'?n.slice(1):null
const CO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(CV(c,r));return o}
const NM=a=>{const o=[];for(const x of a){const q=RC(x);if(q){for(const v of CO(q)){if(IE(v))return v;if(IN(v))o.push(v)}}else{const v=TN(EV(x));if(IE(v))return v;o.push(v)}}return o}
const LK=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(!ST(x,v))continue;const o=OD(x,v);if(t==0){if(o==0)return k}else if(t*o<=0)f=k;else break}return f}
const WH=v=>IE(v)?v:Math.trunc(v)
const WN=(a,i)=>WH(TN(EV(a[i])))
const SD=(a,l)=>{if(a.length-1&&a.length-2)return VE;const t=TT(EV(a[0]));if(IE(t))return t;const n=a.length==2?WN(a,1):1;if(IE(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)}
const PT=(a,k)=>{if(a.length-1)return VE;let n=TN(EV(a[0]));if(IE(n))return n;n=WH(n);if(n<61||n>2958465)return UE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>{const x=NM(a);return IE(x)?x:FN(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=NM(a);return IE(x)?x:x.length?FN(x.reduce((s,v)=>s+v,0)/x.length):DE},
MIN:a=>{const x=NM(a);return IE(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=NM(a);return IE(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CO(q))if(IN(v))n++}else{const v=EV(x);if(IN(v))n++;else if(IB(v)||IS(v)&&!IE(TN(v)))n++}}return n},
IF:a=>{if(a.length-2&&a.length-3)return VE;const c=TB(EV(a[0]));if(IE(c))return c;return c?EV(a[1]):a.length==3?EV(a[2]):false},
VLOOKUP:a=>{if(a.length-3&&a.length-4)return VE;const v=EV(a[0]);if(IE(v))return v;if(v===null)return AE;const q=RC(a[1]);if(!q)return VE;const c=WN(a,2);if(IE(c))return c;const p=a.length==4?TB(EV(a[3])):true;if(IE(p))return p;if(c<1)return VE;if(c>q[2]-q[0]+1)return RE;const k=LK(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?AE:CV(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2&&a.length-3)return VE;const q=RC(a[0]);if(!q)return VE;let r=WN(a,1);if(IE(r))return r;let c=1;if(a.length==3){c=WN(a,2);if(IE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;return CV(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2&&a.length-3)return VE;const v=EV(a[0]);if(IE(v))return v;if(v===null)return AE;const q=RC(a[1]);if(!q)return VE;let t=1;if(a.length==3){t=WN(a,2);if(IE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return AE;const k=LK(v,CO(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[EV(x)]){const t=TT(v);if(IE(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length-1)return VE;const t=TT(EV(a[0]));return IE(t)?t:t.length},
DATE:a=>{if(a.length-3)return VE;const p=[];for(let i=0;i<3;i++){const v=WN(a,i);if(IE(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return UE;const s=Date.UTC(y,m-1,d)/864e5+25569;return s!=s||s<61||s>2958465?UE:s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)}
const EV=n=>{const k=n[0];if(k=='l')return n[1];if(k=='r')return CV(n[1],n[2]);if(k=='R')return VE;if(k=='w')return NE;if(k=='u'){const v=EV(n[2]);if(n[1]=='+')return v;const x=TN(v);return IE(x)?x:-x||0}if(k=='p'){const x=TN(EV(n[1]));return IE(x)?x:x/100}if(k=='f'){const g=Object.hasOwn(F,n[1])?F[n[1]]:null;return g?g(n[2]):NE}return BI(n[1],EV(n[2]),EV(n[3]))}
const BI=(o,a,b)=>{if(o=='&'){const s=TT(a);if(IE(s))return s;const t=TT(b);return IE(t)?t:s+t}if(o!='^'&&o[0]>'/'){if(IE(a))return a;if(IE(b))return b;const d=OD(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}const x=TN(a);if(IE(x))return x;const y=TN(b);if(IE(y))return y;if(o=='+'||o=='-'||o=='*'||o=='/')return o=='/'?y==0?DE:FN(x/y):FN(o=='+'?x+y:o=='-'?x-y:x*y);if(!x)return!y?UE:y<0?DE:0;const p=Math.pow(x,y);return p!=p?UE:FN(p)}
const FV=v=>IE(v)?v.e:IB(v)?v?'TRUE':'FALSE':IS(v)?JSON.stringify(v):v==null?'0':String(v)
const P=process.env,I=P.MAKEFUN_INPUT_DIR,O=P.MAKEFUN_OUTPUT_DIR
for(const id of fs.readdirSync(I).sort()){const cs=SH(PW(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));const d=O+'/'+id,o=cs.filter(x=>x.f).map(x=>x.n+'\t'+FV(CV(x.c,x.r))+'\n');fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',o.join(''))}
