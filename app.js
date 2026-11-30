const $=s=>document.querySelector(s);
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
// Matriz con filtros visuales
const EMO={"Biológico":"🦠","Químico":"🧪","Físico":"🔊","Biomecánico":"🦴","Psicosocial":"🧠","Condiciones de seguridad":"⚠️","Fenómenos naturales":"🌎"};
const NIV=["Alto","Medio","Bajo"],ICN={Alto:"🔴",Medio:"🟠",Bajo:"🟢"};
const tipos=[...new Set(PELIGROS.map(p=>p.tipo))];
const F={nivel:"",tipo:"",q:""};
function countUp(el,to,ms=900){if(!window.matchMedia||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=to;return}const t0=performance.now();(function f(t){const k=Math.min((t-t0)/ms,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
function tarjetas(anim){const tot=PELIGROS.length;
$('#riesgos').innerHTML=[["","Todos",tot]].concat(NIV.map(n=>[n,"Riesgo "+n.toLowerCase(),PELIGROS.filter(p=>p.nivel===n).length])).map(([n,l,c])=>`<button class="rk ${n||'Todos'} ${F.nivel===n?'on':''}" data-n="${n}"><span class="ico2">${ICN[n]||'📋'}</span><b data-to="${c}">${anim?0:c}</b><span>${l}</span><i style="--w:${c/tot*100}%"></i></button>`).join('');
if(anim)document.querySelectorAll('#riesgos b').forEach(b=>countUp(b,+b.dataset.to));
document.querySelectorAll('#riesgos .rk').forEach(b=>b.onclick=()=>{F.nivel=F.nivel===b.dataset.n?"":b.dataset.n;tarjetas(false);matriz()});}
function chips(){$('#chips').innerHTML='<button class="chip '+(F.tipo?'':'on')+'" data-t="">✨ Todos los tipos</button>'+tipos.map(t=>`<button class="chip ${F.tipo===t?'on':''}" data-t="${t}">${EMO[t]||'•'} ${t} <small>${PELIGROS.filter(p=>p.tipo===t).length}</small></button>`).join('');
document.querySelectorAll('#chips .chip').forEach(b=>b.onclick=()=>{F.tipo=b.dataset.t;chips();matriz()});}
function matriz(){const r=PELIGROS.filter(p=>(!F.nivel||p.nivel===F.nivel)&&(!F.tipo||p.tipo===F.tipo)&&(p.antes+p.atel+p.tipo+p.sub+p.area).toLowerCase().includes(F.q));
$('#tbMatriz').innerHTML=r.map((p,i)=>`<tr style="--d:${i*30}ms"><td>${p.n}</td><td>${EMO[p.tipo]||''} ${p.tipo}${p.sub?'<br><small>'+p.sub+'</small>':''}<br><small>${p.area}</small></td><td><span class="badge ${p.nivel}">${p.nivel}</span></td><td>${p.antes}</td><td>${p.atel}</td><td>${p.control}</td></tr>`).join('')||'<tr><td colspan="6">No hay peligros con esos filtros 🔍</td></tr>';
$('#fCont').textContent='Mostrando '+r.length+' de '+PELIGROS.length;}
$('#fTexto').oninput=e=>{F.q=e.target.value.toLowerCase();matriz()};
$('#fLimpiar').onclick=()=>{F.nivel=F.tipo=F.q="";$('#fTexto').value="";tarjetas(false);chips();matriz()};
tarjetas(true);chips();matriz();
// Galería con filtro y visor
let GF="",GL=[],GI=0;
const fotoHTML=(p,cls='')=>{const f=String(p.n).padStart(2,'0');return `<img src="img/${f}.png" alt="Peligro ${p.n}: ${p.tipo}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'Foto ${f} pendiente'}))">`};
function galeria(){GL=PELIGROS.filter(p=>!GF||p.tipo===GF);
$('#galChips').innerHTML='<button class="chip '+(GF?'':'on')+'" data-t="">✨ Todas <small>'+PELIGROS.length+'</small></button>'+tipos.map(t=>`<button class="chip ${GF===t?'on':''}" data-t="${t}">${EMO[t]||'•'} ${t} <small>${PELIGROS.filter(p=>p.tipo===t).length}</small></button>`).join('');
document.querySelectorAll('#galChips .chip').forEach(b=>b.onclick=()=>{GF=b.dataset.t;galeria()});
$('#gal').innerHTML=GL.map((p,i)=>`<article class="item" style="--d:${i*40}ms" data-i="${i}"><div class="foto">${fotoHTML(p)}<span class="num">${p.n}</span><span class="zoom">🔍 Ampliar</span></div><div class="b"><h4>${EMO[p.tipo]||''} ${p.tipo}${p.sub?' · '+p.sub:''}</h4><p class="nota">📍 ${p.area}</p><span class="badge ${p.nivel}">Riesgo ${p.nivel}</span><p class="ad"><b>Antes (peligro)</b>${p.antes}</p><p class="ad"><b>Después (mejora)</b>${p.despues}</p><p class="nota"><b>ATEL:</b> ${p.atel}</p><p class="nota"><b>Jerarquía:</b> ${p.control}</p></div></article>`).join('');
document.querySelectorAll('#gal .foto').forEach(f=>f.onclick=()=>lb(+f.closest('.item').dataset.i));}
function lb(i){GI=(i+GL.length)%GL.length;const p=GL[GI];$('#lbBody').innerHTML=`<div class="lbf">${fotoHTML(p)}</div><div class="lbt"><span class="badge ${p.nivel}">Riesgo ${p.nivel}</span><h3>Foto ${p.n} · ${EMO[p.tipo]||''} ${p.tipo}${p.sub?' · '+p.sub:''}</h3><p class="nota">📍 ${p.area}</p><p class="ad"><b>Antes (peligro)</b>${p.antes}</p><p class="nota"><b>Posible ATEL:</b> ${p.atel}</p><p class="ad"><b>Después (mejora)</b>${p.despues}</p><p class="nota"><b>Jerarquía de controles:</b> ${p.control}</p><p class="nota">${GI+1} de ${GL.length}</p></div>`;$('#lb').hidden=false;document.body.style.overflow='hidden';}
function lbClose(){$('#lb').hidden=true;document.body.style.overflow='';}
$('#lbX').onclick=lbClose;$('#lbP').onclick=()=>lb(GI-1);$('#lbN').onclick=()=>lb(GI+1);$('#lb').onclick=e=>{if(e.target.id==='lb')lbClose()};
addEventListener('keydown',e=>{if($('#lb').hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lb(GI-1);if(e.key==='ArrowRight')lb(GI+1)});
galeria();
// Glosario
function glo(){const q=$('#gBus').value.toLowerCase();
$('#glo').innerHTML=GLOSARIO.terminos.filter(t=>(t.concepto+t.definicion+t.ejemplo_empresa).toLowerCase().includes(q)).map(t=>`<article class="item"><div class="b"><div class="ico">${t.dibujo_svg||''}</div><h4>${t.numero}. ${t.concepto}</h4><p>${t.definicion}</p><p class="nota"><b>En la empresa:</b> ${t.ejemplo_empresa}</p></div></article>`).join('')||'<p>Sin resultados</p>';}
$('#gBus').oninput=glo;glo();
// Pausas activas
const RUT={Manos:[["Abre y cierra los puños",20],["Rota las muñecas en círculos",20],["Estira cada dedo hacia atrás",20],["Sacude suavemente las manos",15]],Tronco:[["Cuello: inclina la cabeza a cada lado",20],["Hombros: círculos hacia atrás",20],["Entrelaza las manos y estira los brazos al frente",20],["Gira el tronco sentado a cada lado",25]],Vista:[["Parpadea con fuerza durante 10 segundos",10],["Mira lejos, a 6 metros",20],["Dibuja un 8 con la mirada",20],["Cubre los ojos con las palmas",20]]};
let rut='Manos',rT=null;
function tabs(){$('#rutTabs').innerHTML=Object.keys(RUT).map(k=>`<button class="${k===rut?'on':''}" data-k="${k}">${k}</button>`).join('');
document.querySelectorAll('#rutTabs button').forEach(b=>b.onclick=()=>{stop();rut=b.dataset.k;tabs();});
$('#rutTitulo').textContent='Rutina: '+rut;$('#rutPaso').textContent=RUT[rut].length+' ejercicios guiados';$('#rutReloj').textContent='—';}
function stop(){clearInterval(rT);rT=null;}
$('#rutStop').onclick=()=>{stop();tabs();};
$('#rutIni').onclick=()=>{stop();let i=0,s=RUT[rut][0][1];
const show=()=>{$('#rutPaso').textContent=`${i+1}/${RUT[rut].length} · ${RUT[rut][i][0]}`;$('#rutReloj').textContent=s;};show();
rT=setInterval(()=>{s--;if(s<=0){i++;if(i>=RUT[rut].length){stop();$('#rutPaso').textContent='¡Rutina completada!';$('#rutReloj').textContent='✔';return}s=RUT[rut][i][1];}show();},1000);};
tabs();
// Fatiga 20-20-20
let fT=null,fs=1200,fMirando=false;
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=660;o.start();o.stop(a.currentTime+.25)}catch(e){}}
function fReset(){$('#fatReloj').classList.remove('latido');clearInterval(fT);fT=null;fs=1200;fMirando=false;$('#fatReloj').textContent='20:00';$('#fatEstado').textContent='Detenido';}
$('#fatStop').onclick=fReset;
$('#fatIni').onclick=()=>{if(fT)return;$('#fatReloj').classList.add('latido');$('#fatEstado').textContent='Trabajando… próxima pausa visual';
fT=setInterval(()=>{fs--;if(fs<=0){beep();if(!fMirando){fMirando=true;fs=20;$('#fatEstado').textContent='👀 Mira a 6 metros durante 20 segundos';}else{fMirando=false;fs=1200;$('#fatEstado').textContent='Trabajando… próxima pausa visual';}}$('#fatReloj').textContent=fmt(fs);},1000);};
// QA
const QA={"Carga mental y psicosocial":["Las tareas del sprint están repartidas de forma equilibrada","Hay pausas programadas durante la jornada","Se respetan los horarios de desconexión","Existe un canal para reportar presión o acoso"],"Fatiga visual":["Se aplica la regla 20-20-20","Pantalla sin reflejos y con brillo adecuado","Iluminación entre 300 y 500 lux","Monitor a 50-70 cm de los ojos"],"Puesto y condiciones seguras":["Silla regulable con soporte lumbar","Teclado y mouse con apoyo de muñecas","Cables ordenados en canaleta","Ruta de evacuación y extintor despejados","Tomas sin sobrecarga"]};
let qs=ld('qa',{}),qi=0;
$('#qa').innerHTML=Object.entries(QA).map(([g,l])=>`<h4>${g}</h4>`+l.map(t=>{const id='q'+(qi++);return `<label><input type="checkbox" id="${id}" ${qs[id]?'checked':''}> ${t}</label>`}).join('')).join('');
function qa(){const c=[...document.querySelectorAll('#qa input')];c.forEach(x=>qs[x.id]=x.checked);sv('qa',qs);const n=c.filter(x=>x.checked).length;$('#qaBar').style.width=(n/c.length*100)+'%';$('#qaTxt').textContent=`${n} de ${c.length} controles cumplidos`;}
document.querySelectorAll('#qa input').forEach(x=>x.onchange=qa);qa();

// Navegación lateral
const secs=[...document.querySelectorAll('main section')],links=[...document.querySelectorAll('#nav a')];
function ir(){const id=(location.hash||'#empresa').slice(1);const ok=secs.some(s=>s.id===id)?id:'empresa';
secs.forEach(s=>s.classList.toggle('on',s.id===ok));links.forEach(l=>l.classList.toggle('on',l.hash==='#'+ok));$('#side').classList.remove('open');scrollTo(0,0);if(ok==='empresa')document.querySelectorAll('.stats b').forEach(b=>{const t=+b.dataset.to||+b.textContent;b.dataset.to=t;countUp(b,t)});if(ok==='matriz')tarjetas(true);}
addEventListener('hashchange',ir);ir();$('#menuBtn').onclick=()=>$('#side').classList.toggle('open');
