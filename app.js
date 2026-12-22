/* app.js — construye todo leyendo CONFIG. */
(()=>{
const C=CONFIG,N=C.negocio,T=C.terminologia,E=C.mensajes,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],p2=n=>String(n).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1);
const hm=s=>{const[a,b]=s.split(':');return+a*60+ +b},fm=m=>p2(Math.floor(m/60))+':'+p2(m%60);
const key=d=>d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate()),ar=d=>p2(d.getUTCDate())+'/'+p2(d.getUTCMonth()+1)+'/'+d.getUTCFullYear();
const epoch=(d,m)=>Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())+m*6e4+3*36e5; // Buenos Aires = UTC-3 fijo
let lenis=null;
const S={d:null,m:null},wa=t=>'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t);
const th=C.tema;Object.entries({'--rosa':th.colores.rosa,'--rc':th.colores.rosaClaro,'--ro':th.colores.rosaOscuro,'--negro':th.colores.negro,'--ft':th.fuenteTitulos,'--fx':th.fuenteTexto}).forEach(([k,v])=>document.documentElement.style.setProperty(k,v));
/* Textos */
$$('[data-nombre]').forEach(e=>e.textContent=N.nombre);
/* Marca (header y hero) en dos renglones: "SHALA" grande y el resto (ej. "Yoga + Consciencia") chico debajo */
{const[n1,...n2]=N.nombre.split(/\s+-\s+/);[$('.brand'),$('.hero h1')].forEach(b=>{b.textContent='';[['b1',n1],['b2',n2.join(' - ')]].forEach(([c,t])=>{if(!t)return;const s=document.createElement('span');s.className=c;s.textContent=t;b.append(s)})});$('.brand').setAttribute('aria-label',N.nombre)}
$$('[data-verbo]').forEach(e=>e.textContent=T.verbo+' '+T.reserva);
$('[data-sobre-t]').textContent='Sobre SHALA';$('[data-sobre]').textContent=`Hace ${N.anios} años acompañamos a nuestros ${T.personas} con una práctica serena, cuidada y a su ritmo. ${N.modalidad} en San Juan.`;
$('[data-res-t]').textContent=cap(T.verbo)+' tu '+T.reserva;$('[data-copy]').textContent='© '+new Date().getFullYear()+' '+N.nombre;
$('#aviso').textContent=C.legal.aviso;$('#dir').textContent=N.direccion;$('#igu').textContent=N.instagramUsuario;$('#ig').href=N.instagram;
$('#mapa').src=N.mapaEmbed;$('#como').href=N.mapaLink;$('#canc').textContent=`Cancelación o reprogramación sin cargo hasta ${C.cancelacionHoras} horas antes.`;
$$('[data-logo]').forEach(i=>{i.src=N.logo;i.onerror=()=>i.classList.add('nologo')});
['#wa1','#wa4'].forEach(s=>$(s).href=wa(`Hola ${N.nombre}! Quiero consultar por una ${T.reserva}.`));
$('#wa3').href=wa(E.cancelar.replace('{reserva}',T.reserva));
/* Servicios */
$('#cards').innerHTML=C.servicios.map((s,i)=>`<article class="card" tabindex="0" data-i="${i}"><img loading="lazy" src="${s.img}" alt="${s.nombre}" width="300" height="400"><div class="bar"><h3>${s.nombre}</h3><b>Ver más</b><div class="more"><div><p>${s.desc}</p><small>${s.duracionMin} min</small><button type="button" class="btn rs">${T.verbo} ${T.reserva}</button></div></div></div></article>`).join('');
$$('.card img').forEach(i=>i.onerror=()=>i.remove());
const mod=$('#mod'),open=h=>{$('#mb').innerHTML=h;mod.showModal();lenis&&lenis.stop()};mod.addEventListener('close',()=>lenis&&lenis.start());
const touch=matchMedia('(hover:none)');
$$('.card').forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('.rs')||!touch.matches)return;const on=!c.classList.contains('open');$$('.card.open').forEach(x=>x.classList.remove('open'));c.classList.toggle('open',on)}));
$$('.card .rs').forEach(b=>b.onclick=()=>{const c=b.closest('.card'),s=C.servicios[c.dataset.i];c.classList.remove('open');$('#clase').value=s.id;$('#clase').dispatchEvent(new Event('change'));go($('#reservar'))});
mod.querySelector('.x').onclick=()=>mod.close();mod.onclick=e=>{if(e.target===mod)mod.close()};
$('#priv').onclick=()=>open(`<h3>Política de privacidad</h3><p>${C.legal.privacidad}</p>`);
$('#pasos').innerHTML=C.pasos.map((p,i)=>`<div class="step"><b>${i+1}</b><h3 style="font-size:.8rem;margin:8px 0">${p[0]}</h3><p>${p[1]}</p></div>`).join('');
$('#faqs').innerHTML=C.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1].replace('{h}',C.cancelacionHoras)}</p></details>`).join('');
$('#sem').className+=' week';$('#sem').innerHTML=Object.keys(C.horarios).map(d=>`<div><b>${cap(DIAS[d])}</b>${C.horarios[d].map(f=>f.join(' a ')).join(' y ')} h</div>`).join('');
/* Formulario */
const opts=c=>(c.opciones==='servicios'?C.servicios.map(s=>[s.id,s.nombre]):(c.opciones||[]).map(o=>[o,o])).map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');
$('#campos').innerHTML=C.camposFormulario.map(c=>{const r=c.obligatorio?' required':'',a=`id="${c.id}" name="${c.id}"${r}`,h=c.ayuda?`<small>${c.ayuda}</small>`:'';
 if(c.tipo==='checkbox')return`<div class="fld ck"><input type="checkbox" ${a}><label for="${c.id}">${c.etiqueta}</label></div>`;
 const w=c.tipo==='select'?`<select ${a}><option value="">Elegí…</option>${opts(c)}</select>`:c.tipo==='textarea'?`<textarea ${a} rows="3"></textarea>`:`<input type="${c.tipo}" ${a} autocomplete="${c.tipo==='tel'?'tel':'name'}">`;
 return`<div class="fld"><label for="${c.id}">${c.etiqueta}</label>${w}${h}</div>`}).join('');
/* Agenda */
const dur=()=>(C.servicios.find(s=>s.id===$('#clase').value)||C.servicios[0]).duracionMin;
const slots=(d,du)=>{const o=[],min=Date.now()+C.antelacionMinimaHoras*36e5,k=key(d);
 for(const[a,b]of C.horarios[d.getUTCDay()]||[])for(let m=hm(a);m+du<=hm(b);m+=C.intervaloMin){
  if(epoch(d,m)<min||C.horariosOcupados.some(x=>x.fecha===k&&m<hm(x.hasta)&&m+du+C.bufferMin>hm(x.desde)))continue;o.push(m)}return o};
const days=()=>{const n=new Date(Date.now()-3*36e5),du=dur(),r=[];
 for(let i=0;i<=C.antelacionMaximaDias;i++){const d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+i)),k=key(d);
  if(C.horarios[d.getUTCDay()]&&!C.diasBloqueados.includes(k)&&!C.feriados.includes(k)&&slots(d,du).length)r.push(d)}return r};
const chip=(t,on,fn)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=fn;return b};
function pintar(){const ds=days(),F=$('#fechas'),H=$('#horas');F.innerHTML=H.innerHTML='';
 if(!ds.length){F.textContent=E.sinHorarios;return}
 if(S.d&&!ds.some(d=>key(d)===key(S.d)))S.d=S.m=null;
 ds.forEach(d=>F.append(chip(cap(DIAS[d.getUTCDay()])+' '+p2(d.getUTCDate())+'/'+p2(d.getUTCMonth()+1),!!S.d&&key(S.d)===key(d),()=>{S.d=d;S.m=null;pintar()})));
 if(S.d){const sl=slots(S.d,dur());if(!sl.includes(S.m))S.m=null;sl.forEach(m=>H.append(chip(fm(m),S.m===m,()=>{S.m=m;pintar()})))}else H.textContent='Elegí primero un día.'}
$('#clase').onchange=pintar;pintar();
const tel=v=>{let d=v.replace(/\D/g,'').replace(/^54/,'').replace(/^9/,'').replace(/^0/,'');if(d.length===12)for(const a of[2,3,4])if(d.slice(a,a+2)==='15'){d=d.slice(0,a)+d.slice(a+2);break}return/^[1-9]\d{9}$/.test(d)?'549'+d:null};
const g=(d,m)=>{const x=new Date(epoch(d,m)),y=new Date(epoch(d,m+dur()));const f=z=>z.toISOString().replace(/[-:]|\.\d+/g,'');return[f(x),f(y)]};
let last='';
$('#f').onsubmit=e=>{e.preventDefault();const f=e.target,er=$('#err');er.textContent='';if(f.web.value)return;
 const v=n=>f[n].value.trim();if(!v('nombre'))return er.textContent=E.errNombre;const t=tel(v('telefono'));if(!t)return er.textContent=E.errTel;
 if(!S.d||S.m==null)return er.textContent=E.errFecha;
 for(const c of C.camposFormulario)if(c.obligatorio&&c.tipo!=='checkbox'&&!v(c.id))return er.textContent=E.errCampo+c.etiqueta;
 if(!f.consentimiento.checked)return er.textContent=E.errConsent;
 const cl=C.servicios.find(s=>s.id===v('clase')),[a,b]=g(S.d,S.m);
 const gc=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(cl.nombre+' - '+v('nombre'))}&dates=${a}/${b}&ctz=America/Argentina/Buenos_Aires`;
 const datos=[`${T.reserva}: ${cl.nombre}`,`Fecha: ${ar(S.d)} (${DIAS[S.d.getUTCDay()]})`,`Hora: ${fm(S.m)} h`,`Nombre: ${v('nombre')}`,`Teléfono: +${t}`,...C.camposFormulario.filter(c=>!['nombre','telefono','clase','consentimiento'].includes(c.id)&&v(c.id)).map(c=>`${c.etiqueta.replace(/ \(opcional\)/,'')}: ${f[c.id].tagName==='SELECT'?f[c.id].selectedOptions[0].text:v(c.id)}`)].join('\n');
 last=C.plantillaMensaje.replace('{negocio}',N.nombre).replace('{reserva}',T.reserva).replace('{datos}',datos).replace('{gcal}',gc);
 window.open(wa(last),'_blank','noopener')};
/* Datos estructurados */
const j=document.createElement('script');j.type='application/ld+json';
j.textContent=JSON.stringify([{"@context":"https://schema.org","@type":"ExerciseGym","name":N.nombre,"address":N.direccion,"telephone":'+'+C.whatsapp,"sameAs":[N.instagram],"openingHours":"Mo-Fr 08:30-21:30"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":C.faq.map(f=>({"@type":"Question","name":f[0],"acceptedAnswer":{"@type":"Answer","text":f[1].replace('{h}',C.cancelacionHoras)}}))}]);document.head.append(j);
/* ===== Movimiento: UN solo loop (Lenis + parallax + reveal de texto + entradas laterales) ===== */
const A=C.animacion||{},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),rnd=(a,b)=>a+Math.random()*(b-a),r1=n=>Math.round(n*10)/10;
const head=$('.top'),PM=A.parallaxMaxPx??24;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:A.suavidad??.09,smoothWheel:true,syncTouch:false});lenis.stop()}
/* Anchor scrolling: con Lenis anima con easing; sin Lenis usa el smooth nativo (CSS scroll-padding-top) */
function go(el){if(!el)return;lenis?lenis.scrollTo(el,{offset:-(head.offsetHeight+12),duration:1.4,easing:t=>1-Math.pow(1-t,4)}):el.scrollIntoView({behavior:RM?'auto':'smooth'})}
$$('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{const id=l.getAttribute('href'),el=id.length>1&&$(id);if(!el||!lenis)return;e.preventDefault();go(el);history.pushState(null,'',id)}));
/* Preloader: libera el scroll recién cuando termina */
const t0=Date.now();addEventListener('load',()=>setTimeout(()=>{$('#pre').classList.add('off');document.body.classList.add('ready');lenis&&lenis.start()},Math.max(0,1800-(Date.now()-t0))));
if(!RM){
 const items=[],lg=$('#tilt'),bg=$('.bgp');
 const split=el=>{const ws=el.textContent.trim().split(/\s+/);el.textContent='';return ws.map((w,i)=>{const s=document.createElement('span');s.className='w';s.textContent=w;s.style.setProperty('--i',i);el.append(s);if(i<ws.length-1)el.append(' ');return s})};
 const reg=(el,o)=>{const it=Object.assign({el,k:rnd(.03,.12),ey:rnd(24,48),side:0,fade:false,w:null,x:0,y:0,q:-1,o:'',tr:''},o);items.push(it);return it};
 /* Hero: las palabras entran en secuencia al terminar el preloader; cada bloque con su propio retraso aleatorio */
 $$('.hero>*').forEach(e=>e.style.setProperty('--d',rnd(.1,.6).toFixed(2)+'s'));
 const hw=$$('.hero h1 span').flatMap(split);hw.forEach((s,i)=>s.style.setProperty('--i',i));const lw=split($('.hero .lead'));lw.forEach((s,i)=>s.style.setProperty('--i',hw.length+i));
 reg($('.hero h1'),{ey:0});reg($('.hero .lead'),{ey:0});reg($('#wa1'),{ey:0});
 /* Títulos y subtítulos: reveal palabra por palabra atado al scroll; título y subtítulo comparten ritmo de parallax */
 $$('.sec').forEach(s=>{const h=s.querySelector('h2');if(!h)return;const n=h.nextElementSibling,g=reg(h,{w:split(h)});if(n&&n.classList.contains('sub'))reg(n,{k:g.k,ey:g.ey,w:split(n)})});
 /* Elementos que entran desde los costados, en línea recta, alternando izquierda/derecha */
 const lado=sel=>$$(sel).forEach((el,i)=>reg(el,{side:i%2?1:-1,fade:true,ey:0}));
 lado('#cards .card');lado('#pasos .step');lado('#sem>div');lado('#faqs details');
 reg($('#f'),{side:-1,fade:true,ey:0});reg($('#wa3'),{side:1,fade:true,ey:0});reg($('#mapa'),{side:-1,fade:true,ey:0});reg($('#como'),{side:1,fade:true,ey:0});reg($('.ig-c'),{fade:true});
 /* Logo: inclinación suave con el puntero (interpolada) */
 let tx=0,ty=0,cx=0,cy=0;
 addEventListener('pointermove',e=>{const r=lg.getBoundingClientRect();tx=clamp(((e.clientX-r.left)/r.width-.5)*12,-10,10);ty=clamp(-((e.clientY-r.top)/r.height-.5)*12,-10,10)},{passive:true});
 /* El loop: lectura de todo, después escritura de todo (sin layout thrashing) */
 const tick=t=>{
  lenis&&lenis.raf(t);
  const sy=scrollY,vh=innerHeight,vw=innerWidth,end=sy+vh>=document.documentElement.scrollHeight-4,dist=clamp(vw*.35,90,260);
  for(const it of items){const r=it.el.getBoundingClientRect();it.t=r.top-it.y;it.h=r.height}
  for(const it of items){
   const e=ease(end?1:clamp((vh*.95-it.t)/(vh*.3),0,1)),mid=it.t+it.h/2-vh/2;
   it.y=PM*Math.tanh(it.k*mid/PM)+it.ey*(1-e);it.x=it.side*dist*(1-e);
   const tr=r1(it.x)+'px '+r1(it.y)+'px';if(tr!==it.tr){it.tr=tr;it.el.style.translate=tr}
   if(it.fade){const o=e.toFixed(2);if(o!==it.o){it.o=o;it.el.style.opacity=o}}
   if(it.w){const q=end?1:clamp((vh*.9-it.t)/(vh*.38),0,1);if(Math.abs(q-it.q)>.002){it.q=q;const L=q*(it.w.length+2);it.w.forEach((s,i)=>{const k=clamp(L-i,0,1);s.style.opacity=(.12+.88*k).toFixed(2);s.style.transform='translateY('+r1((1-k)*10)+'px)'})}}
  }
  /* Logo mandala: giro muy lento + giro extra con el scroll + parallax + barrido de luz (CSS) */
  cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
  const rot=(A.logoGiroSegundos?t/1000*360/A.logoGiroSegundos:0)+sy*(A.logoGiroScroll??.03);
  lg.style.setProperty('--rx',cy.toFixed(2)+'deg');lg.style.setProperty('--ry',cx.toFixed(2)+'deg');lg.style.setProperty('--rz',rot.toFixed(2)+'deg');
  lg.style.translate='0 '+r1(-Math.min(sy*(A.logoParallax??.12),vh*.25))+'px';lg.style.scale=(1-Math.min(sy/vh,1)*.1).toFixed(3);
  /* Fondo: deriva diagonal lenta + desplazamiento con el scroll (el patrón se repite cada 400px: sin saltos) */
  const o=((t*.006+sy*.04)%400).toFixed(1);bg.style.transform='translate3d('+o+'px,'+o+'px,0)';
  requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}
})();
