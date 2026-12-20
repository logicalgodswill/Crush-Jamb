const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[rnd(0,a.length-1)],nf=x=>String(+(+x).toPrecision(6)),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),gcd=(a,b)=>b?gcd(b,a%b):a;
function mk(s,t,q,ans,u,e){const st=Math.max(1,Math.round(ans*.2)),seen=new Set([nf(ans)]),w=[];
sh([ans*2,ans/2,ans+st,ans-st,ans*3,ans+2*st,ans*10,ans/10,ans+1]).forEach(x=>{const k=nf(x);if(w.length<3&&x>0&&isFinite(x)&&!seen.has(k)){seen.add(k);w.push(x)}});
const o=sh([ans,...w]);return{s,t,q,o:o.map(x=>nf(x)+(u?' '+u:'')),a:o.indexOf(ans),e}}
const SB={2:'₂',3:'₃',5:'₅'},SP=['','¹','²','³','⁴','⁵','⁶'],M='Maths',PH='Physics',C='Chemistry';
const fr=(x,y)=>{const g=gcd(x,y);return x/g+'/'+y/g};
const G={
Maths:[
()=>{const a=rnd(2,9),d=rnd(2,7),n=rnd(8,15);return mk(M,'Sequences',`The first term of an AP is ${a} and the common difference is ${d}. Find the ${n}th term.`,a+(n-1)*d,'',`Tₙ = a + (n−1)d = ${a} + ${n-1}(${d}) = ${a+(n-1)*d}.`)},
()=>{const a=rnd(2,9),d=rnd(2,6),n=2*rnd(4,8),r=n/2*(2*a+(n-1)*d);return mk(M,'Sequences',`Find the sum of the first ${n} terms of the AP with first term ${a} and common difference ${d}.`,r,'',`Sₙ = n/2 [2a + (n−1)d] = ${n/2} × (${2*a} + ${(n-1)*d}) = ${r}.`)},
()=>{const a=rnd(1,4),r=rnd(2,3),n=rnd(4,6),t=a*r**(n-1);return mk(M,'Sequences',`The first term of a GP is ${a} and the common ratio is ${r}. Find the ${n}th term.`,t,'',`Tₙ = arⁿ⁻¹ = ${a} × ${r}^${n-1} = ${t}.`)},
()=>{const p=rnd(1,6),q=rnd(p+1,9);return mk(M,'Quadratic equations',`Find the larger root of x² − ${p+q}x + ${p*q} = 0.`,q,'',`Factorise: (x − ${p})(x − ${q}) = 0, so the roots are ${p} and ${q}. The larger is ${q}.`)},
()=>{const r=pk([3,6,9,12]),th=pk([60,90,120,180]),c=r*r*th/360;return mk(M,'Mensuration',`Find the area of a sector of radius ${r} cm and angle ${th}°.`,c,'π cm²',`Area = (${th}/360) × π × ${r}² = ${nf(c)}π cm².`)},
()=>{const a=rnd(2,6),b=rnd(2,6),k=rnd(1,3),v=3*a*k*k+2*b*k;return mk(M,'Differentiation',`If y = ${a}x³ + ${b}x², find dy/dx when x = ${k}.`,v,'',`dy/dx = ${3*a}x² + ${2*b}x. At x = ${k}: ${3*a*k*k} + ${2*b*k} = ${v}.`)},
()=>{const a=rnd(3,7),b=rnd(2,4),c=rnd(1,4),v=2**(a+b-c);return mk(M,'Indices',`Evaluate 2^${a} × 2^${b} ÷ 2^${c}.`,v,'',`Add the powers when multiplying and subtract when dividing: 2^(${a}+${b}−${c}) = 2^${a+b-c} = ${v}.`)},
()=>{const b=pk([2,3,5]),i=rnd(1,3),j=rnd(1,3);return mk(M,'Logarithms',`Evaluate log${SB[b]} ${b**i} + log${SB[b]} ${b**j}.`,i+j,'',`log${SB[b]} ${b**i} = ${i} and log${SB[b]} ${b**j} = ${j}. The sum is ${i+j}.`)},
()=>{const n=rnd(9,31);return mk(M,'Number bases',`Convert ${n.toString(2)} (base 2) to base 10.`,n,'',`Add the place values (16, 8, 4, 2, 1) where there is a 1. The answer is ${n}.`)},
()=>{const r=rnd(2,7),b=rnd(2,7),a=fr(r,r+b),w=[...new Set([fr(b,r+b),fr(r,b),fr(r+1,r+b),fr(r,r+b+1)])].filter(x=>x!=a).slice(0,3);const o=sh([a,...w]);return{s:M,t:'Probability',q:`A bag has ${r} red and ${b} blue balls. One ball is picked at random. Find the probability that it is red.`,o,a:o.indexOf(a),e:`P(red) = ${r}/${r+b}${a!=r+'/'+(r+b)?' = '+a:''}.`}}],
Physics:[
()=>{const u=rnd(0,10),a=rnd(2,6),t=rnd(3,8),v=u+a*t;return mk(PH,'Motion',`A body with initial speed ${u} m/s accelerates at ${a} m/s² for ${t} s. Find its final speed.`,v,'m/s',`v = u + at = ${u} + ${a}(${t}) = ${v} m/s.`)},
()=>{const a=pk([2,4,6]),t=rnd(3,10),s=a*t*t/2;return mk(PH,'Motion',`A car starts from rest and accelerates at ${a} m/s² for ${t} s. How far does it travel?`,s,'m',`s = ut + ½at² = 0 + ½(${a})(${t}²) = ${s} m.`)},
()=>{const m=rnd(2,20),a=rnd(2,9);return mk(PH,'Forces',`What force gives a mass of ${m} kg an acceleration of ${a} m/s²?`,m*a,'N',`F = ma = ${m} × ${a} = ${m*a} N.`)},
()=>{const m=pk([20,40,50,60]),h=pk([2,4,5,10]),t=pk([2,4,5,10]),w=m*10*h;return mk(PH,'Work, energy and power',`A boy of mass ${m} kg climbs ${h} m in ${t} s. Find his power (g = 10 m/s²).`,w/t,'W',`Work = mgh = ${m} × 10 × ${h} = ${w} J. Power = ${w} ÷ ${t} = ${w/t} W.`)},
()=>{const i=rnd(2,6),r=rnd(2,12);return mk(PH,'Current electricity',`A current of ${i} A flows through a ${r} Ω resistor. Find the voltage across it.`,i*r,'V',`V = IR = ${i} × ${r} = ${i*r} V.`)},
()=>{const p=pk([[6,3,2],[12,4,3],[6,6,3],[10,10,5],[20,5,4],[15,10,6]]);return mk(PH,'Current electricity',`Find the effective resistance of ${p[0]} Ω and ${p[1]} Ω in parallel.`,p[2],'Ω',`1/R = 1/${p[0]} + 1/${p[1]}, which gives R = ${p[2]} Ω.`)},
()=>{const f=rnd(20,100),l=rnd(2,8);return mk(PH,'Waves',`A wave has frequency ${f} Hz and wavelength ${l} m. Find its speed.`,f*l,'m/s',`v = fλ = ${f} × ${l} = ${f*l} m/s.`)},
()=>{const m=rnd(1,5),d=rnd(5,20);return mk(PH,'Heat',`How much heat raises the temperature of ${m} kg of water by ${d} °C? (c = 4200 J/kg/K)`,m*4200*d,'J',`Q = mcΔθ = ${m} × 4200 × ${d} = ${m*4200*d} J.`)},
()=>{const ma=rnd(4,9);return mk(PH,'Simple machines',`A machine has a mechanical advantage of ${ma} and a velocity ratio of 10. Find its efficiency.`,ma*10,'%',`Efficiency = MA/VR × 100% = ${ma}/10 × 100% = ${ma*10}%.`)},
()=>{const m=pk([2,4,6,8,10]),v=rnd(2,10);return mk(PH,'Work, energy and power',`Find the kinetic energy of a ${m} kg body moving at ${v} m/s.`,m*v*v/2,'J',`KE = ½mv² = ½ × ${m} × ${v}² = ${m*v*v/2} J.`)},
()=>{const m=rnd(2,15),v=rnd(2,12);return mk(PH,'Momentum',`Find the momentum of a ${m} kg body moving at ${v} m/s.`,m*v,'kg m/s',`p = mv = ${m} × ${v} = ${m*v} kg m/s.`)},
()=>{const t=pk([[10,15,30],[10,20,20],[12,18,36],[15,30,30],[20,30,60],[10,30,15],[6,9,18],[8,24,12]]);return mk(PH,'Light',`An object is ${t[1]} cm from a concave mirror of focal length ${t[0]} cm. Find the image distance.`,t[2],'cm',`1/v = 1/f − 1/u = 1/${t[0]} − 1/${t[1]}, so v = ${t[2]} cm.`)}],
Chemistry:[
()=>{const s=pk([['H₂O',18],['CO₂',44],['NaOH',40],['CaCO₃',100],['H₂SO₄',98],['CH₄',16],['O₂',32],['MgO',40]]),n=pk([0.1,0.25,0.5,2,3]),m=+nf(n*s[1]);return mk(C,'Mole concept',`How many moles are in ${m} g of ${s[0]} (molar mass ${s[1]} g/mol)?`,n,'mol',`moles = mass ÷ molar mass = ${m} ÷ ${s[1]} = ${n} mol.`)},
()=>{const s=pk([['H₂O',18],['CO₂',44],['NaOH',40],['CaCO₃',100],['H₂SO₄',98],['CH₄',16],['O₂',32],['MgO',40]]),n=pk([0.1,0.25,0.5,2,3]),m=+nf(n*s[1]);return mk(C,'Mole concept',`What is the mass of ${n} mol of ${s[0]} (molar mass ${s[1]} g/mol)?`,m,'g',`mass = moles × molar mass = ${n} × ${s[1]} = ${m} g.`)},
()=>{const n=pk([0.1,0.25,0.5,1,2]),v=pk([250,500,1000]),c=+nf(n*1000/v);return mk(C,'Concentration',`${n} mol of a solute is dissolved to make ${v} cm³ of solution. Find the concentration.`,c,'mol/dm³',`Volume = ${v/1000} dm³. Concentration = ${n} ÷ ${v/1000} = ${c} mol/dm³.`)},
()=>{const k=rnd(1,6);return mk(C,'Acids and bases',`A solution has [H⁺] = 1 × 10⁻${SP[k]} mol/dm³. Find its pH.`,k,'',`pH = −log[H⁺] = ${k}.`)},
()=>{let a,b,c;do{a=pk([2,3,4]);b=pk([100,150,200,300,600]);c=pk([1,2,3,6])}while((a*b)%c||a==c);return mk(C,'Gas laws',`A gas occupies ${b} cm³ at ${a} atm. Find its volume at ${c} atm and the same temperature.`,a*b/c,'cm³',`Boyle's law: P₁V₁ = P₂V₂, so V₂ = ${a} × ${b} ÷ ${c} = ${a*b/c} cm³.`)},
()=>{const v=pk([100,200,300,600]),t=pk([150,450,600,900]),r=v*t/300;return mk(C,'Gas laws',`A gas has volume ${v} cm³ at 300 K. At constant pressure, find its volume at ${t} K.`,r,'cm³',`Charles' law: V₁/T₁ = V₂/T₂, so V₂ = ${v} × ${t} ÷ 300 = ${r} cm³.`)},
()=>{const i=pk([0.5,1,2,3,5]),t=pk([2,5,10,20]),q=+nf(i*t*60);return mk(C,'Electrolysis',`A current of ${i} A flows for ${t} minutes. Find the quantity of electricity.`,q,'C',`Q = It = ${i} × ${t*60} s = ${q} C.`)},
()=>{const n=pk([0.25,0.5,2,3]),v=+nf(22.4*n);return mk(C,'Gas laws',`Find the volume of ${n} mol of a gas at s.t.p. (molar volume = 22.4 dm³).`,v,'dm³',`Volume = ${n} × 22.4 = ${v} dm³.`)},
()=>{const n=rnd(3,9),k=Math.random()<.5;return mk(C,'Organic chemistry',`How many hydrogen atoms are in ${k?'an alkane':'an alkene'} with ${n} carbon atoms?`,k?2*n+2:2*n,'',k?`Alkanes are CₙH₂ₙ₊₂, so 2(${n}) + 2 = ${2*n+2}.`:`Alkenes are CₙH₂ₙ, so 2(${n}) = ${2*n}.`)},
()=>{let a,b,c;do{a=pk([2,4,5]);b=pk([50,100,200]);c=pk([200,250,500])}while(c<=b);const r=+nf(a*b/c);return mk(C,'Concentration',`${b} cm³ of ${a} mol/dm³ acid is diluted to ${c} cm³. Find the new concentration.`,r,'mol/dm³',`C₁V₁ = C₂V₂, so C₂ = ${a} × ${b} ÷ ${c} = ${r} mol/dm³.`)}]};
function drill(){const s=$('#gs').value,n=+$('#pn').value||10,l=[],seen=new Set();
for(let i=0;i<400&&l.length<n;i++){const q=pk(s=='Mixed'?G[pk(Object.keys(G))]:G[s])();if(seen.has(q.q)||q.a<0)continue;seen.add(q.q);q.id='g'+uid();l.push(q)}
Z={l,i:0,a:l.map(()=>-1),end:Date.now()+(+$('#pm').value||15)*6e4,done:0};
tick=setInterval(()=>{const r=Z?Math.max(0,Z.end-Date.now()):0,e=$('#tm');if(e)e.textContent=fmt(r);if(Z&&!Z.done&&!r)finish()},500);render()}
