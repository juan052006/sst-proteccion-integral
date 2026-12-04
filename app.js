const $=s=>document.querySelector(s);
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};

let LB_ITEMS=[],LB_IDX=0;
function openLB(items,idx=0){
  if(!items||!items.length)return;
  LB_ITEMS=items;
  LB_IDX=(idx+items.length)%items.length;
  renderLB();
  $('#lb').hidden=false;
  document.body.style.overflow='hidden';
}
function renderLB(){
  const it=LB_ITEMS[LB_IDX];
  const imgTag=it.src?`<img src="${it.src}" alt="${it.titulo||''}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'lb-fallback',innerHTML:'<b>Imagen pendiente en <code>${it.src}</code></b><p>Sube este archivo a la carpeta <code>img/</code> en GitHub.</p>'}))">`:`<div class="lb-fallback">${it.htmlFallback||''}</div>`;
  $('#lbBody').innerHTML=`<div class="lbf">${imgTag}</div><div class="lbt">${it.badge||''}<h3>${it.titulo||''}</h3>${it.meta||''}${it.desc||''}${it.extra||''}<p class="nota">${LB_IDX+1} de ${LB_ITEMS.length}</p></div>`;
}
function lbClose(){$('#lb').hidden=true;document.body.style.overflow='';}
$('#lbX').onclick=lbClose;
$('#lbP').onclick=()=>openLB(LB_ITEMS,LB_IDX-1);
$('#lbN').onclick=()=>openLB(LB_ITEMS,LB_IDX+1);
$('#lb').onclick=e=>{if(e.target.id==='lb')lbClose()};
addEventListener('keydown',e=>{if($('#lb').hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')openLB(LB_ITEMS,LB_IDX-1);if(e.key==='ArrowRight')openLB(LB_ITEMS,LB_IDX+1)});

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
let GF="",GL=[];
const fotoHTML=(p)=>{const f=String(p.n).padStart(2,'0');return `<img src="img/${f}.png" alt="Peligro ${p.n}: ${p.tipo}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'Foto ${f} pendiente'}))">`};
function galeria(){GL=PELIGROS.filter(p=>!GF||p.tipo===GF);
$('#galChips').innerHTML='<button class="chip '+(GF?'':'on')+'" data-t="">✨ Todas <small>'+PELIGROS.length+'</small></button>'+tipos.map(t=>`<button class="chip ${GF===t?'on':''}" data-t="${t}">${EMO[t]||'•'} ${t} <small>${PELIGROS.filter(p=>p.tipo===t).length}</small></button>`).join('');
document.querySelectorAll('#galChips .chip').forEach(b=>b.onclick=()=>{GF=b.dataset.t;galeria()});
$('#gal').innerHTML=GL.map((p,i)=>`<article class="item" style="--d:${i*40}ms" data-i="${i}"><div class="foto">${fotoHTML(p)}<span class="num">${p.n}</span><span class="zoom">🔍 Ampliar</span></div><div class="b"><h4>${EMO[p.tipo]||''} ${p.tipo}${p.sub?' · '+p.sub:''}</h4><p class="nota">📍 ${p.area}</p><span class="badge ${p.nivel}">Riesgo ${p.nivel}</span><p class="ad"><b>Antes (peligro)</b>${p.antes}</p><p class="ad"><b>Después (mejora)</b>${p.despues}</p><p class="nota"><b>ATEL:</b> ${p.atel}</p><p class="nota"><b>Jerarquía:</b> ${p.control}</p></div></article>`).join('');
document.querySelectorAll('#gal .foto').forEach(f=>f.onclick=()=>lb(+f.closest('.item').dataset.i));}
function lb(i){
  const items=GL.map(p=>{
    const f=String(p.n).padStart(2,'0');
    return {
      src:`img/${f}.png`,
      badge:`<span class="badge ${p.nivel}">Riesgo ${p.nivel}</span>`,
      titulo:`Foto ${p.n} · ${EMO[p.tipo]||''} ${p.tipo}${p.sub?' · '+p.sub:''}`,
      meta:`<p class="nota">📍 ${p.area}</p>`,
      desc:`<p class="ad"><b>Antes (peligro)</b>${p.antes}</p><p class="ad"><b>Después (mejora)</b>${p.despues}</p>`,
      extra:`<p class="nota"><b>Posible ATEL:</b> ${p.atel}</p><p class="nota"><b>Jerarquía de controles:</b> ${p.control}</p>`
    };
  });
  openLB(items,i);
}
galeria();

// Glosario (sin muñecos SVG, con imagen por término en img/glosario_XX.png)
function glo(){
  const q=$('#gBus').value.toLowerCase();
  const list=GLOSARIO.terminos.filter(t=>(t.concepto+t.definicion+t.ejemplo_empresa).toLowerCase().includes(q));
  $('#glo').innerHTML=list.map((t,idx)=>{
    const numPad=String(t.numero||idx+1).padStart(2,'0');
    const ruta=t.imagen||`img/glosario_${numPad}.png`;
    return `<article class="item" data-gidx="${idx}"><div class="foto glo-foto"><img src="${ruta}" alt="${t.concepto}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'glo-ph',textContent:'Glosario ${numPad} · Sube ${ruta}'}))"><span class="num">${t.numero||idx+1}</span><span class="zoom">🔍 Ver imagen</span></div><div class="b"><h4>${t.numero||idx+1}. ${t.concepto}</h4><p>${t.definicion}</p><p class="nota"><b>En la empresa:</b> ${t.ejemplo_empresa}</p></div></article>`;
  }).join('')||'<p>Sin resultados</p>';
  document.querySelectorAll('#glo .glo-foto').forEach(el=>{
    el.onclick=()=>{
      const idx=+el.closest('.item').dataset.gidx;
      const lbList=list.map((t,i)=>{
        const numPad=String(t.numero||i+1).padStart(2,'0');
        return {
          src:t.imagen||`img/glosario_${numPad}.png`,
          badge:`<span class="tag">Glosario SST #${t.numero||i+1}</span>`,
          titulo:t.concepto,
          desc:`<p>${t.definicion}</p>`,
          extra:`<p class="nota"><b>En la empresa:</b> ${t.ejemplo_empresa}</p>`
        };
      });
      openLB(lbList,idx);
    };
  });
}
$('#gBus').oninput=glo;glo();

// Pausas activas (4 ejercicios por pausa + 4 imágenes por pausa)
const RUT={
  Manos:[
    ["Abre y cierra los puños",20,"img/pausa_manos_01.png","Extiende bien los dedos al abrir y cierra con suavidad sin forzar."],
    ["Rota las muñecas en círculos",20,"img/pausa_manos_02.png","Haz 10 giros hacia afuera y 10 hacia adentro para liberar tensión del teclado."],
    ["Estira cada dedo hacia atrás",20,"img/pausa_manos_03.png","Con la mano contraria, lleva suavemente los dedos hacia atrás sin generar dolor."],
    ["Sacude suavemente las manos",15,"img/pausa_manos_04.png","Relaja antebrazos y muñecas soltando la tensión acumulada al digitar."]
  ],
  Tronco:[
    ["Cuello: inclina la cabeza a cada lado",20,"img/pausa_tronco_01.png","Mantén los hombros abajo y evita movimientos bruscos al inclinar la cabeza."],
    ["Hombros: círculos hacia atrás",20,"img/pausa_tronco_02.png","Abre el pecho y lleva los hombros atrás para contrarrestar la postura frente al monitor."],
    ["Entrelaza las manos y estira los brazos al frente",20,"img/pausa_tronco_03.png","Alarga la espalda y respira profundo mientras estiras brazos y escápulas."],
    ["Gira el tronco sentado a cada lado",25,"img/pausa_tronco_04.png","Apoya los pies firmes en el suelo y gira suavemente el torso manteniendo la cadera estable."]
  ],
  Vista:[
    ["Parpadea con fuerza durante 10 segundos",10,"img/pausa_vista_01.png","Rehidrata la superficie ocular tras mirar pantallas de desarrollo o código."],
    ["Mira lejos, a 6 metros",20,"img/pausa_vista_02.png","Enfoca un punto lejano para descansar el músculo ciliar (regla 20-20-20)."],
    ["Dibuja un 8 con la mirada",20,"img/pausa_vista_03.png","Mueve los ojos lentamente trazando un 8 horizontal sin mover la cabeza."],
    ["Cubre los ojos con las palmas",20,"img/pausa_vista_04.png","Forma una copa suave con las palmas sin presionar los párpados y respira."]
  ]
};
let rut='Manos',rT=null,rIdx=0;
function renderRutinaStep(idx,segOverride=null){
  const pasos=RUT[rut];
  rIdx=(idx+pasos.length)%pasos.length;
  const [texto,seg,imgSrc,tip]=pasos[rIdx];
  $('#rutTitulo').textContent='Rutina: '+rut;
  $('#rutBadge').textContent=`Ejercicio ${rIdx+1} de ${pasos.length} · ${seg}s`;
  $('#rutPaso').textContent=texto;
  $('#rutTip').textContent=tip;
  $('#rutReloj').textContent=segOverride!==null?segOverride:seg+'s';
  $('#rutFotoBox').innerHTML=`<div class="pausa-img-wrap" title="Haz clic para ampliar"><img src="${imgSrc}" alt="${rut} - ${texto}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'pausa-ph',innerHTML:'<b>Imagen pendiente</b><span>${imgSrc}</span>'}))"><span class="zoom">🔍 Ampliar</span></div>`;
  $('#rutFotoBox .pausa-img-wrap').onclick=()=>{
    const items=pasos.map(([pTxt,pSeg,pImg,pTip],i)=>({
      src:pImg,
      badge:`<span class="tag">Pausa ${rut} · Ejercicio ${i+1}/4</span>`,
      titulo:pTxt,
      meta:`<p class="nota">Duración sugerida: ${pSeg} segundos</p>`,
      desc:`<p>${pTip}</p>`
    }));
    openLB(items,rIdx);
  };
  $('#rutMiniGrid').innerHTML=pasos.map(([pTxt,pSeg,pImg],i)=>`<button type="button" class="pausa-mini ${i===rIdx?'on':''}" data-i="${i}"><img src="${pImg}" alt="Ejercicio ${i+1}" onerror="this.style.display='none'"><span><b>${i+1}.</b> ${pTxt} <small>(${pSeg}s)</small></span></button>`).join('');
  document.querySelectorAll('#rutMiniGrid .pausa-mini').forEach(b=>b.onclick=()=>{stop();renderRutinaStep(+b.dataset.i);});
}
function tabs(){
  $('#rutTabs').innerHTML=Object.keys(RUT).map(k=>`<button class="${k===rut?'on':''}" data-k="${k}">${k}</button>`).join('');
  document.querySelectorAll('#rutTabs button').forEach(b=>b.onclick=()=>{stop();rut=b.dataset.k;rIdx=0;tabs();renderRutinaStep(0);});
}
function stop(){clearInterval(rT);rT=null;$('#rutReloj').classList.remove('latido');}
$('#rutStop').onclick=()=>{stop();renderRutinaStep(0);};
$('#rutAnt').onclick=()=>{stop();renderRutinaStep(rIdx-1);};
$('#rutSig').onclick=()=>{stop();renderRutinaStep(rIdx+1);};
$('#rutIni').onclick=()=>{
  stop();
  let i=0,s=RUT[rut][0][1];
  $('#rutReloj').classList.add('latido');
  renderRutinaStep(i,s);
  rT=setInterval(()=>{
    s--;
    if(s<=0){
      i++;
      if(i>=RUT[rut].length){
        stop();
        $('#rutPaso').textContent='¡Rutina completada! Excelente pausa activa.';
        $('#rutReloj').textContent='✔';
        return;
      }
      s=RUT[rut][i][1];
    }
    renderRutinaStep(i,s);
  },1000);
};
tabs();renderRutinaStep(0);

// Flujogramas de emergencia (BPMN / UML con carriles / swimlanes)
const FLUJOGRAMAS=[
  {
    id:"corto",
    label:"(a) Corto circuito en estación o rack",
    src:"img/flujograma_corto.png",
    alt:"Flujograma BPMN/UML de respuesta ante corto circuito en estación o rack",
    resumen:"Actuación inmediata ante chispas, olor a quemado, sobrecarga o falla eléctrica en puesto de trabajo o rack TI.",
    carriles:[
      {rol:"Trabajador / Personal TI",pasos:"Detiene el uso del equipo, no toca partes metálicas ni agua, avisa de inmediato y activa el corte de energía si es seguro hacerlo."},
      {rol:"Brigadista / Líder de evacuación",pasos:"Verifica si hay humo o riesgo de propagación, coordina despeje del área y guía la evacuación preventiva si aplica."},
      {rol:"Coordinador SST / Mantenimiento",pasos:"Aísla el circuito o tablero eléctrico correspondiente, bloquea el equipo afectado y registra el incidente."},
      {rol:"Organismos de socorro",pasos:"Se activan bomberos o atención médica si el corto escala a incendio o lesión eléctrica."}
    ]
  },
  {
    id:"incendio",
    label:"(b) Incendio en sala de servidores o equipos eléctricos",
    src:"img/flujograma_incendio.png",
    alt:"Flujograma BPMN/UML de respuesta ante incendio en sala de servidores o equipos eléctricos",
    resumen:"Protocolo de control inicial con extintor apto (CO2 / agente limpio), corte eléctrico y evacuación segura en cuarto de servidores o equipos.",
    carriles:[
      {rol:"Personal TI / Quien detecta",pasos:"Da la alerta inmediata, evita abrir puertas si hay alta presión de humo y no usa agua en equipos energizados."},
      {rol:"Brigadista contra incendios",pasos:"Evalúa si el conato es seguro de controlar; usa extintor CO2 o agente limpio y coordina desconexión segura si procede."},
      {rol:"Líder de evacuación / SST",pasos:"Ordena evacuación por rutas señalizadas hacia el punto de encuentro, verifica aforo y llama a bomberos."},
      {rol:"Cuerpo de Bomberos / Socorro",pasos:"Asumen el control del incendio, ventilación/extracción y atención de posibles afectados."}
    ]
  },
  {
    id:"sismo",
    label:"(c) Evacuación sísmica",
    src:"img/flujograma_sismo.png",
    fallbackSrc:"img/flujograma.png",
    alt:"Flujograma BPMN/UML de evacuación sísmica",
    resumen:"Respuesta ordenada durante y después de un sismo: protección en sitio seguro, corte de servicios críticos y evacuación al punto de encuentro.",
    carriles:[
      {rol:"Todos los colaboradores / TI",pasos:"Se alejan de vidrios, estanterías altas y objetos que caigan; guardan trabajo crítico si es rápido y se protegen."},
      {rol:"Líder de evacuación",pasos:"Al cesar el movimiento fuerte, dirige la salida ordenada por rutas de evacuación sin correr ni usar ascensores."},
      {rol:"Brigadista / Coordinador SST",pasos:"Verifica que nadie quede atrás, realiza conteo en el punto de encuentro y reporta novedades."},
      {rol:"Organismos de socorro / SST",pasos:"Atienden lesionados, evalúan daños estructurales y autorizan el reingreso seguro."}
    ]
  },
  {
    id:"emergencia",
    label:"(d) Emergencia médica / Atención de lesionado",
    src:"img/flujograma_emergencia.png",
    alt:"Flujograma BPMN/UML de respuesta ante emergencia médica o accidente laboral",
    resumen:"Flujo de auxilio inicial, reporte SST/ARL y traslado asistido ante caída, golpe, malestar o accidente en jornada.",
    carriles:[
      {rol:"Compañero / Testigo",pasos:"Asegura la escena, acompaña al colaborador afectado y notifica de inmediato a la brigada y a SST."},
      {rol:"Brigadista de primeros auxilios",pasos:"Evalúa consciencia y respiración, brinda primeros auxilios básicos sin mover al paciente si hay trauma."},
      {rol:"Coordinador SST / Gerencia",pasos:"Activa línea de emergencias / ambulancia, contacta familiares y registra el reporte de accidente/incidente."},
      {rol:"Servicios médicos / ARL",pasos:"Realizan estabilización avanzada, traslado clínico y seguimiento médico laboral."}
    ]
  }
];
let fluId=FLUJOGRAMAS[0].id;
function renderFlujogramas(){
  $('#fluTabs').innerHTML=FLUJOGRAMAS.map(f=>`<button type="button" class="${f.id===fluId?'on':''}" data-id="${f.id}">${f.label}</button>`).join('');
  document.querySelectorAll('#fluTabs button').forEach(b=>b.onclick=()=>{fluId=b.dataset.id;renderFlujogramas();});
  const cur=FLUJOGRAMAS.find(f=>f.id===fluId)||FLUJOGRAMAS[0];
  const imgHTML=`<img src="${cur.src}" alt="${cur.alt}" data-fb="${cur.fallbackSrc||''}" onerror="if(this.dataset.fb && !this.dataset.tried){this.dataset.tried='1';this.src=this.dataset.fb;return;}this.replaceWith(Object.assign(document.createElement('div'),{className:'flu-ph',innerHTML:'<b>Diagrama pendiente en <code>${cur.src}</code></b><p>Sube tu imagen BPMN/UML a la carpeta <code>img/</code> en GitHub para mostrarla aquí.</p>'}))">`;
  $('#fluContenido').innerHTML=`
    <div class="card flu">
      <div class="flu-head">
        <div>
          <h3>${cur.label}</h3>
          <p class="nota">${cur.resumen}</p>
        </div>
        <button type="button" class="sec" id="fluZoomBtn">🔍 Ampliar diagrama</button>
      </div>
      <div class="flu-stage" id="fluStage">${imgHTML}</div>
    </div>
    <h3 class="flu-lanes-title">Carriles (Swimlanes): actores, roles y responsabilidades</h3>
    <div class="lanes-grid">
      ${cur.carriles.map((c,i)=>`<div class="lane-card"><span class="lane-num">Carril ${i+1}</span><h4>${c.rol}</h4><p>${c.pasos}</p></div>`).join('')}
    </div>
  `;
  const openCurrentFlu=()=>{
    const lbList=FLUJOGRAMAS.map(f=>({
      src:f.src,
      badge:`<span class="tag">BPMN / UML · Emergencias</span>`,
      titulo:f.label,
      desc:`<p>${f.resumen}</p>`,
      extra:`<div class="lb-lanes">${f.carriles.map(c=>`<p class="nota"><b>${c.rol}:</b> ${c.pasos}</p>`).join('')}</div>`
    }));
    const idx=FLUJOGRAMAS.findIndex(f=>f.id===cur.id);
    openLB(lbList,idx>=0?idx:0);
  };
  $('#fluZoomBtn').onclick=openCurrentFlu;
  const stageImg=$('#fluStage img');
  if(stageImg){stageImg.style.cursor='zoom-in';stageImg.onclick=openCurrentFlu;}
}
renderFlujogramas();

// Puesto ideal interactivo
const SPOTS={
  monitor:{
    titulo:"Monitor a la altura de los ojos (50–70 cm)",
    medida:"Distancia: 50 a 70 cm · Borde superior alineado con la línea visual",
    riesgo:"Previene fatiga cervical, inclinación del cuello y cansancio visual.",
    accion:"Ajusta la altura de la base o soporte y evita reflejos directos en la pantalla."
  },
  silla:{
    titulo:"Silla ergonómica con soporte lumbar",
    medida:"Respaldo regulable · Apoyo firme en la curvatura lumbar",
    riesgo:"Reduce lumbalgias y sobrecarga en la zona baja de la espalda durante largas jornadas.",
    accion:"Regula profundidad del asiento y altura del respaldo para mantener la espalda apoyada."
  },
  postura:{
    titulo:"Ángulos de 90° y pies apoyados",
    medida:"Codos a ~90° · Rodillas a ~90° · Pies en el piso o reposapiés",
    riesgo:"Favorece la circulación en piernas y evita tensiones en hombros y caderas.",
    accion:"Si tus pies no llegan cómodos al suelo, usa reposapiés y mantén los hombros relajados."
  },
  luz:{
    titulo:"Iluminación lateral sin reflejos",
    medida:"Luz natural o lámpara lateral · Brillo equilibrado con el entorno",
    riesgo:"Evita deslumbramientos, reflejos molestos en el monitor y fatiga ocular.",
    accion:"Ubica el escritorio de forma perpendicular a la ventana y controla entradas de luz directa."
  },
  teclado:{
    titulo:"Teclado y mouse en línea neutra",
    medida:"Muñecas rectas · Teclado y mouse al mismo nivel y cerca del cuerpo",
    riesgo:"Disminuye el riesgo de tendinitis, túnel carpiano y sobrecarga en antebrazo/hombro.",
    accion:"Evita doblar las muñecas hacia arriba o hacia los lados y usa reposamuñecas si es necesario."
  },
  cables:{
    titulo:"Cables en canaleta y zonas despejadas",
    medida:"Canaleta o sujetacables · Cero cables sueltos en pasillos o pies",
    riesgo:"Previene tropiezos, caídas al mismo nivel y desconexiones accidentales de equipos.",
    accion:"Agrupa y canaliza cargadores, red y energía lejos del paso y del movimiento de la silla."
  }
};
let activeSpot='monitor';
function renderSpot(){
  const s=SPOTS[activeSpot]||SPOTS.monitor;
  document.querySelectorAll('#puestoSvg .hotspot').forEach(g=>g.classList.toggle('on',g.dataset.spot===activeSpot));
  $('#spotChips').innerHTML=Object.entries(SPOTS).map(([k,v])=>`<button type="button" class="chip ${k===activeSpot?'on':''}" data-spot="${k}">${v.titulo.split(' (')[0]}</button>`).join('');
  document.querySelectorAll('#spotChips .chip').forEach(b=>b.onclick=()=>{activeSpot=b.dataset.spot;renderSpot();});
  $('#puestoDetalle').innerHTML=`
    <span class="tag">Zona seleccionada</span>
    <h3>${s.titulo}</h3>
    <p class="puesto-medida"><b>Medida / Criterio:</b> ${s.medida}</p>
    <p><b>Riesgo que previene:</b> ${s.riesgo}</p>
    <p class="nota"><b>Acción recomendada:</b> ${s.accion}</p>
  `;
}
document.querySelectorAll('#puestoSvg .hotspot').forEach(g=>{
  g.style.cursor='pointer';
  g.onclick=()=>{activeSpot=g.dataset.spot;renderSpot();};
});
renderSpot();

// Fatiga 20-20-20
let fT=null,fs=1200,fMirando=false;
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=660;o.start();o.stop(a.currentTime+.25)}catch(e){}}
function fReset(){$('#fatReloj').classList.remove('latido');clearInterval(fT);fT=null;fs=1200;fMirando=false;$('#fatReloj').textContent='20:00';$('#fatEstado').textContent='Detenido';}
$('#fatStop').onclick=fReset;
$('#fatIni').onclick=()=>{if(fT)return;$('#fatReloj').classList.add('latido');$('#fatEstado').textContent='Trabajando… próxima pausa visual';
fT=setInterval(()=>{fs--;if(fs<=0){beep();if(!fMirando){fMirando=true;fs=20;$('#fatEstado').textContent='👀 Mira a 6 metros durante 20 segundos';}else{fMirando=false;fs=1200;$('#fatEstado').textContent='Trabajando… próxima pausa visual';}}$('#fatReloj').textContent=fmt(fs);},1000);};

// QA + Avance general
const QA={"Carga mental y psicosocial":["Las tareas del sprint están repartidas de forma equilibrada","Hay pausas programadas durante la jornada","Se respetan los horarios de desconexión","Existe un canal para reportar presión o acoso"],"Fatiga visual":["Se aplica la regla 20-20-20","Pantalla sin reflejos y con brillo adecuado","Iluminación entre 300 y 500 lux","Monitor a 50-70 cm de los ojos"],"Puesto y condiciones seguras":["Silla regulable con soporte lumbar","Teclado y mouse con apoyo de muñecas","Cables ordenados en canaleta","Ruta de evacuación y extintor despejados","Tomas sin sobrecarga"]};
let qs=ld('qa',{}),qi=0,visited=new Set(ld('visited_secs',['empresa']));
function updateGlobalProgress(){
  const c=[...document.querySelectorAll('#qa input')];
  const qaRatio=c.length?c.filter(x=>x.checked).length/c.length:0;
  const secRatio=Math.min(1,visited.size/10);
  const pct=Math.round((qaRatio*0.7+secRatio*0.3)*100);
  if($('#sidePct'))$('#sidePct').textContent=pct+'%';
  if($('#sideBar'))$('#sideBar').style.width=pct+'%';
}
$('#qa').innerHTML=Object.entries(QA).map(([g,l])=>`<h4>${g}</h4>`+l.map(t=>{const id='q'+(qi++);return `<label><input type="checkbox" id="${id}" ${qs[id]?'checked':''}> ${t}</label>`}).join('')).join('');
function qa(){const c=[...document.querySelectorAll('#qa input')];c.forEach(x=>qs[x.id]=x.checked);sv('qa',qs);const n=c.filter(x=>x.checked).length;$('#qaBar').style.width=(n/c.length*100)+'%';$('#qaTxt').textContent=`${n} de ${c.length} controles cumplidos`;updateGlobalProgress();}
document.querySelectorAll('#qa input').forEach(x=>x.onchange=qa);qa();

// Navegación lateral
const secs=[...document.querySelectorAll('main section')],links=[...document.querySelectorAll('#nav a')];
function ir(){const id=(location.hash||'#empresa').slice(1);const ok=secs.some(s=>s.id===id)?id:'empresa';
visited.add(ok);sv('visited_secs',[...visited]);updateGlobalProgress();
secs.forEach(s=>s.classList.toggle('on',s.id===ok));links.forEach(l=>l.classList.toggle('on',l.hash==='#'+ok));$('#side').classList.remove('open');scrollTo(0,0);if(ok==='empresa')document.querySelectorAll('.stats b').forEach(b=>{const t=+b.dataset.to||+b.textContent;b.dataset.to=t;countUp(b,t)});if(ok==='matriz')tarjetas(true);}
addEventListener('hashchange',ir);ir();$('#menuBtn').onclick=()=>$('#side').classList.toggle('open');

