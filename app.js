/* Interacciones del zine. JavaScript puro; datos en data.js. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let LANG="es";
const T=a=>a[LANG==="en"?1:0];
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const painters=[];                       // funciones que redibujan al cambiar de idioma
const paint=fn=>{painters.push(fn);};
const chip=(label,on,fn)=>{const b=el("button","chip");b.textContent=label;b.type="button";b.setAttribute("aria-pressed",on);b.onclick=fn;return b;};
/* redibujar sin perder el foco del teclado */
const keepFocus=(box,fn)=>{const i=[...box.querySelectorAll("button,[tabindex]")].indexOf(document.activeElement);fn();if(i>=0)box.querySelectorAll("button,[tabindex]")[i]?.focus({preventScroll:true});};

function applyLang(){
  $$("[data-en]").forEach(n=>{if(n.dataset.es===undefined)n.dataset.es=n.innerHTML;n.innerHTML=LANG==="en"?n.dataset.en:n.dataset.es;});
  document.documentElement.lang=LANG;
  $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  painters.forEach(f=>f());
}
$$("[data-lang]").forEach(b=>b.onclick=()=>{LANG=b.dataset.lang;store.set("lang",LANG);applyLang();});
LANG=(new URLSearchParams(location.search).get("lang")||store.get("lang"))==="en"?"en":"es";

/* barra, progreso, aparición, datazos */
const burger=$(".burger");
const menu=open=>{document.body.classList.toggle("menu",open);burger.setAttribute("aria-expanded",open);};
burger.onclick=()=>menu(!document.body.classList.contains("menu"));
$$(".nav nav a").forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("scroll",()=>{const h=document.documentElement;$("#progress").style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+"%";},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.08});
$$(".fade").forEach(n=>io.observe(n));
$$(".datazo").forEach(b=>b.onclick=()=>{const t=b.nextElementSibling,open=t.hidden;t.hidden=!open;b.setAttribute("aria-expanded",open);});

/* portada */
paint(()=>{
  const box=$("#nums");box.innerHTML="";
  NUMS.forEach(o=>{const b=el("button","num",`<strong>${o.n}</strong><span>${T(o.l)}</span>${o.flag?`<span class="flag">✎ ${T(o.flag)}</span>`:""}<span class="q" aria-hidden="true">+</span><em>${T(o.d)}</em>`);
    b.type="button";b.onclick=()=>b.classList.toggle("open");box.appendChild(b);});
  const line=T(MARQUEE).map(w=>`<span>${w} ✦</span>`).join("");$("#marquee").innerHTML=line+line;
});

/* FAO */
{let cur=0;const draw=()=>{const box=$("#fao-chips");keepFocus(box,()=>{box.innerHTML="";FAO.forEach((o,i)=>box.appendChild(chip(T(o[0]),i===cur,()=>{cur=i;draw();})));});$("#fao-txt").textContent=T(FAO[cur][1]);};paint(draw);}

const en=()=>LANG==="en";
const pInfo=p=>en()?{t:p.en[0],c:p.en[1],p:p.en[2],d:p.en[3],r:p.en[4]}:{t:p.t,c:p.c,p:p.p,d:p.d,r:p.r};

/* ciclo de proyecto */
{let cur=1;const draw=()=>{
  const bar=$("#cycle");keepFocus(bar,()=>{bar.innerHTML="";
  CYCLE.forEach((s,i)=>{const b=el("button","",`${T(s.k)}<small>${s.items.length} ${en()?"projects":"proyectos"}</small>`);b.type="button";b.setAttribute("role","tab");b.setAttribute("aria-selected",i===cur);b.onclick=()=>{cur=i;draw();};bar.appendChild(b);});});
  const out=$("#cycle-out");out.innerHTML="";
  CYCLE[cur].items.forEach((it,k)=>{let title,desc;
    if(it.i!==undefined){const p=PROJECTS[it.i],x=pInfo(p);title=T(p.s);desc=(it.d?T(it.d):x.r)+` · ${x.d}`;}else{title=T(it.o);desc=T(it.d);}
    const c=el("div","lit",`<b>${title}</b><span>${desc}</span>`);c.style.animationDelay=k*70+"ms";out.appendChild(c);});
};paint(draw);}

/* reloj de consultorías */
{
  const MES=[["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]];
  const idx=s=>{const [y,m]=s.split("-").map(Number);return (y-2025)*12+m-4;};   // 0 = abril 2025
  const N=18, label=i=>{const m=(3+i)%12,y=2025+Math.floor((3+i)/12);return `${T(MES)[m]} ${y}`;};
  const active=i=>PROJECTS.filter(p=>idx(p.span[0])<=i&&idx(p.span[1])>=i);
  const order=PROJECTS.map((p,i)=>i).sort((a,b)=>idx(PROJECTS[a].span[0])-idx(PROJECTS[b].span[0])||a-b);
  let sel=null,month=null,timer=null;
  const g=$("#gantt");
  function info(){const o=$("#gantt-info");if(sel===null){o.textContent=en()?"Tap a bar to see client, role and dates.":"Toca una barra para ver cliente, rol y fechas.";return;}
    const x=pInfo(PROJECTS[sel]);o.innerHTML="";o.append(el("b","",x.t),el("br"),`${x.c} · ${x.p} · ${x.d} · ${x.r}`);}
  function status(){
    const max=Math.max(...Array.from({length:N},(_,i)=>active(i).length));
    $("#clock-now").textContent=month===null?(en()?`Peak: ${max} at the same time`:`Pico: ${max} a la vez`):`${label(month)} · ${active(month).length} ${en()?"in progress":"en curso"}`;
    g.classList.toggle("playing",month!==null);
    const sc=g.parentElement; if(month!==null&&sc.scrollWidth>sc.clientWidth)sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)*month/(N-1);
    $$(".g-bar",g).forEach(b=>{const p=PROJECTS[+b.dataset.i];b.classList.toggle("on",month!==null&&idx(p.span[0])<=month&&idx(p.span[1])>=month);});
    $$(".g-head>span[data-m],.g-foot>span[data-m]",g).forEach(s=>s.classList.toggle("now",+s.dataset.m===month));
  }
  function draw(){
    g.innerHTML="";
    const head=el("div","g-row g-head",`<span></span>`);
    for(let i=0;i<N;i++){const s=el("span","",`${T(MES)[(3+i)%12][0]}${i===0||(3+i)%12===0?"<br>"+String(2025+Math.floor((3+i)/12)).slice(2):""}`);s.dataset.m=i;head.appendChild(s);}
    head.style.height="34px";g.appendChild(head);
    order.forEach(i=>{const p=PROJECTS[i],row=el("div","g-row",`<span class="g-name">${T(p.s)}</span>`);
      const b=el("button","g-bar"+(p.lead?" lead":"")+(sel===i?" sel":""));b.type="button";b.dataset.i=i;b.style.gridColumn=`${idx(p.span[0])+2} / ${idx(p.span[1])+3}`;
      b.setAttribute("aria-label",`${T(p.s)}, ${pInfo(p).d}`);b.title=`${T(p.s)} · ${pInfo(p).d}`;
      b.onclick=()=>{sel=i;$$(".g-bar",g).forEach(x=>x.classList.toggle("sel",+x.dataset.i===i));info();};
      row.appendChild(b);g.appendChild(row);});
    const foot=el("div","g-row g-foot",`<span class="g-name">${en()?"In parallel":"En paralelo"}</span>`);
    for(let i=0;i<N;i++){const s=el("span","",`<b>${active(i).length}</b>`);s.dataset.m=i;foot.appendChild(s);}
    g.appendChild(foot);info();status();
  }
  const btn=$("#play");
  const stop=()=>{clearInterval(timer);timer=null;btn.textContent="▶ Play";};
  btn.onclick=()=>{if(timer){stop();month=null;status();return;}
    month=0;status();btn.textContent=en()?"■ Stop":"■ Parar";
    timer=setInterval(()=>{if(++month>=N){stop();month=null;}status();},650);};
  paint(draw);
}

/* mapa + proyectos */
{
  const C={"Peru":["Perú","Peru"],"Colombia":["Colombia","Colombia"],"Guatemala":["Guatemala","Guatemala"],"Honduras":["Honduras","Honduras"],"El Salvador":["El Salvador","El Salvador"],"Dominican Rep.":["República Dominicana","Dominican Republic"],"Chile":["Chile","Chile"],"Mexico":["México","Mexico"],"Ecuador":["Ecuador","Ecuador"]};
  const HUB=[-12.05,-77.04],PIURA=[-5.19,-80.63];
  const DEST={"Colombia":[4.6,-74.1],"Guatemala":[14.6,-90.5],"Honduras":[14.1,-87.2],"El Salvador":[13.7,-89.2],"Dominican Rep.":[18.5,-69.9],"Chile":[-33.4,-70.6],"Mexico":[19.4,-99.1]};
  let selC=null,selT="all",selM="all",all=false;
  const narrow=matchMedia("(max-width:760px)");
  const map=L.map($("#mapa"),{scrollWheelZoom:false,zoomSnap:.25,attributionControl:false,dragging:!L.Browser.mobile});
  const fit=()=>{map.invalidateSize();map.fitBounds([[-42,-106],[27,-60]]);};fit();
  const style=f=>({color:"#111",weight:1.5,fillOpacity:1,fillColor:f.properties.name===selC?"#FE1A6B":C[f.properties.name]?"#111":"#E9E4D4"});
  const layer=L.geoJSON(GEO,{style,onEachFeature:(f,l)=>{const k=f.properties.name;if(C[k]){l.on("click",()=>pick(k));l.bindTooltip(()=>T(C[k]),{sticky:true});}}}).addTo(map);
  const arc=(a,b)=>{const pts=[],mx=(a[0]+b[0])/2+Math.abs(a[1]-b[1])*.12,my=(a[1]+b[1])/2;for(let i=0;i<=20;i++){const t=i/20;pts.push([(1-t)**2*a[0]+2*(1-t)*t*mx+t*t*b[0],(1-t)**2*a[1]+2*(1-t)*t*my+t*t*b[1]]);}return pts;};
  Object.values(DEST).forEach(d=>L.polyline(arc(HUB,d),{color:"#FE1A6B",dashArray:"6 7",weight:3,interactive:false}).addTo(map));
  ASK_PTS.forEach(([la,lo,i,name])=>L.circleMarker([la,lo],{radius:6,color:"#111",weight:2,dashArray:"3 3",fillColor:"#fff",fillOpacity:1}).addTo(map)
    .bindTooltip(()=>`${name} · ${T(PROJECTS[i].s)} · ${en()?"in person or remote? to confirm":"¿presencial o remoto? por confirmar"}`));
  L.circleMarker(HUB,{radius:8,color:"#111",weight:3,fillColor:"#FE1A6B",fillOpacity:1}).addTo(map).bindTooltip("Lima",{permanent:true,direction:"right",offset:[8,0]});
  L.circleMarker(PIURA,{radius:9,color:"#111",weight:3,fillColor:"#C6F432",fillOpacity:1}).addTo(map).bindTooltip(()=>en()?"Piura · in person":"Piura · presencial",{permanent:true,direction:"left",offset:[-8,0]});
  function pick(k){selC=selC===k?null:k;render();}
  const MODE_TXT={remoto:["Remoto desde Lima","Remote from Lima"],presencial:["Presencial en Piura","In person in Piura"],confirmar:["✎ Campo: ¿presencial o remoto?","✎ Field: in person or remote?"]};
  function render(){
    layer.setStyle(style);
    const group=(sel,items,fn)=>{const box=$(sel);keepFocus(box,()=>{box.innerHTML="";items.forEach(fn(box));});};
    group("#modes",MODES,box=>([k,l])=>box.appendChild(chip(`${T(l)} · ${k==="all"?PROJECTS.length:PROJECTS.filter(p=>p.mode===k).length}`,k===selM,()=>{selM=k;render();})));
    group("#countries",Object.keys(C),box=>k=>box.appendChild(chip(T(C[k]),k===selC,()=>pick(k))));
    group("#filters",FILTERS,box=>f=>box.appendChild(chip(en()?f[2]:f[1],f[0]===selT,()=>{selT=f[0];render();})));
    const out=$("#projects");out.innerHTML="";
    const list=PROJECTS.filter(p=>(selT==="all"||p.tags.includes(selT))&&(selM==="all"||p.mode===selM)&&(!selC||p.geo.includes(selC)));
    const folded=narrow.matches&&!all&&list.length>4;
    (folded?list.slice(0,4):list).forEach(p=>{const x=pInfo(p),a=el("article","proj",`<h4></h4><p></p><p></p><span class="badge role"></span><span class="badge ${p.mode}"></span>`);
      const ps=$$("p",a);$("h4",a).textContent=x.t;ps[0].textContent=`${x.c} · ${x.p}`;ps[1].textContent=x.d;
      $(".role",a).textContent=x.r;$("."+p.mode,a).textContent=T(MODE_TXT[p.mode]);out.appendChild(a);});
    if(folded){const b=el("button","btn");b.type="button";b.textContent=en()?`Show all ${list.length}`:`Ver las ${list.length}`;b.onclick=()=>{all=true;render();};out.appendChild(b);}
    if(!list.length)out.appendChild(el("p","small",selC==="Ecuador"?(en()?"✎ Project in Ecuador to be confirmed.":"✎ Falta confirmar qué proyecto fue en Ecuador."):(en()?"No projects with this filter.":"Sin proyectos con este filtro.")));
  }
  paint(render);
  narrow.addEventListener("change",render);
  addEventListener("load",fit);
  let w=innerWidth;addEventListener("resize",()=>{if(innerWidth!==w){w=innerWidth;fit();}});
}

/* pregunta en tres versiones */
{
  const r=$("#q-range"),out=$("#q-out");
  const draw=()=>{const v=+r.value;out.innerHTML=T(QUESTION[v])+(v?`<span class="todo">${en()?"Draft written from my notes: replace with the official thesis text.":"Borrador armado con tus datos: reemplazar por el texto oficial de la tesis."}</span>`:"");
    $$("[data-q]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.q===v));};
  r.oninput=draw;$$("[data-q]").forEach(b=>b.onclick=()=>{r.value=b.dataset.q;draw();});paint(draw);
}

/* mapa de la tesis */
{
  let cur=0;const box=$("#cmap");
  const pos=CONCEPTS.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/CONCEPTS.length;return [50+36*Math.cos(a),52+36*Math.sin(a)];});
  const draw=()=>keepFocus(box,()=>{
    const lines=pos.map(([x,y],i)=>`<line x1="50" y1="52" x2="${x}" y2="${y}" stroke="${i===cur?"#FE1A6B":"#111"}" stroke-width="${i===cur?2:.6}"/>`).join("")
      +`<polygon points="${pos.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#111" stroke-width=".5" stroke-dasharray="2 2"/>`;
    box.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${lines}</svg><div class="core">Tambo&shy;grande</div>`;
    CONCEPTS.forEach((c,i)=>{const b=el("button","node",T(c.k));b.type="button";b.style.left=pos[i][0]+"%";b.style.top=pos[i][1]+"%";b.setAttribute("aria-pressed",i===cur);b.onclick=()=>{cur=i;draw();};box.appendChild(b);});
    const c=CONCEPTS[cur];$("#cmap-out").innerHTML=`<h4>${T(c.k)}</h4><p>${T(c.d)}</p>${c.x?`<p class="small">✦ ${T(c.x)}</p>`:""}${c.todo?`<span class="todo">${T(c.todo)}</span>`:""}`;
  });
  paint(draw);
}

/* rueda de métodos */
{
  let cur=0;const svg=$("#wheel"),R=152,r=48,n=METHODS.length;
  const pt=(a,d)=>[d*Math.cos(a),d*Math.sin(a)].map(v=>v.toFixed(2)).join(" ");
  const draw=()=>keepFocus(svg,()=>{
    svg.innerHTML=METHODS.map((m,i)=>{const a0=-Math.PI/2+(i-.5)*2*Math.PI/n,a1=a0+2*Math.PI/n,mid=(a0+a1)/2,[x,y]=pt(mid,103).split(" ").map(Number);
      const w=T(m.k).split(" ");
      return `<g tabindex="0" role="button" aria-pressed="${i===cur}" aria-label="${T(m.k)}" data-i="${i}" class="${i===cur?"on":""}"><path d="M${pt(a0,r)}L${pt(a0,R)}A${R} ${R} 0 0 1 ${pt(a1,R)}L${pt(a1,r)}A${r} ${r} 0 0 0 ${pt(a0,r)}Z"/><text class="ico" x="${x}" y="${y-6}">${m.i}</text>${w.map((t,k)=>`<text x="${x}" y="${y+14+k*14}">${t}</text>`).join("")}</g>`;}).join("")
      +`<circle r="${r-8}" fill="#111"/><text y="5" style="fill:#C6F432">${en()?"methods":"métodos"}</text>`;
    const m=METHODS[cur];$("#wheel-out").innerHTML=`<span class="when">${m.i} ${T(m.k)}</span><h4>${T(m.t)}</h4><p>${T(m.d)}</p>${m.todo?`<span class="todo">${T(m.todo)}</span>`:""}`;
  });
  const act=e=>{const g=e.target.closest("g[data-i]");if(g){cur=+g.dataset.i;draw();return true;}};
  svg.addEventListener("click",act);
  svg.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&act(e))e.preventDefault();});
  paint(draw);
}

/* publicaciones y espacios para fotos */
paint(()=>{
  $("#pubs").innerHTML=PUBS.map(p=>`<li><span class="y">${p.y}</span><div><span class="k">${T(p.k)}</span><br>${T(p.t)}${p.todo?`<span class="todo">${en()?"To confirm":"Por confirmar"}: ${T(p.todo)}</span>`:""}</div></li>`).join("");
  $("#slots").innerHTML=SLOTS.map(s=>`<figure class="ph slot">${s.src?`<img src="${s.src}" alt="${T(s.k)}">`:`<div class="hole"><i aria-hidden="true">${s.i}</i><span>✎ ${en()?"Photo pending":"Foto pendiente"}</span></div>`}<figcaption>${T(s.k)}</figcaption></figure>`).join("");
});

/* galería A: cartas que giran */
paint(()=>{
  const box=$("#flips");box.innerHTML="";
  GALLERY.forEach(o=>{
    const back=o.video?`<video src="${o.video}" poster="${o.img}" muted loop playsinline preload="none"></video>`:o.img?`<img src="${o.img}" alt="${T(o.k)}" loading="lazy">`:`<span class="soon">✎ ${T(o.d)}</span>`;
    const b=el("button","flip",`<span class="flip-in"><span class="face front"><i>${o.e}</i><b>${T(o.k)}</b></span><span class="face back">${back}<b>${T(o.k)}</b></span></span>`);
    b.type="button";b.setAttribute("aria-pressed","false");
    b.onclick=()=>{const on=b.classList.toggle("on");b.setAttribute("aria-pressed",on);const v=$("video",b);if(v){if(on&&!calm)v.play().catch(()=>{});else v.pause();}};
    box.appendChild(b);
  });
});

/* galería B: vitrina giratoria */
{
  const ring=$("#ring"),view=$("#ring-view");
  const items=GALLERY.filter(g=>g.img).concat([{e:"🏺",k:["Vasija pintada","Painted vessel"],d:["La pieza de ejemplo del comparador de arriba.","The sample piece from the comparison above."],vessel:true}],GALLERY.filter(g=>!g.img),[{e:"➕",k:["Otro proyecto","Another project"],d:["Se agrega con una línea en data.js.","Add it with one line in data.js."]}]);
  const n=items.length,step=360/n;let ang=0,vel=0,drag=false,px=0,raf=null,front=-1;
  const radius=()=>Math.round(ring.offsetWidth/2/Math.tan(Math.PI/n))+24;
  function place(){
    const R=radius();ring.style.transform=`translateZ(${-R}px) rotateY(${ang}deg)`;
    const f=((Math.round(-ang/step)%n)+n)%n;
    [...ring.children].forEach((c,i)=>{c.style.transform=`rotateY(${i*step}deg) translateZ(${R}px)`;const d=Math.min((i-f+n)%n,(f-i+n)%n);c.style.opacity=d===0?1:d===1?.55:.2;});
    if(f!==front){front=f;caption();}
  }
  function caption(){const o=items[Math.max(front,0)];$("#ring-cap").innerHTML=`<b>${o.e} ${T(o.k)}</b>${T(o.d)}`;}
  function goto(target){cancelAnimationFrame(raf);const tick=()=>{ang+=(target-ang)*(calm?1:.14);if(Math.abs(target-ang)<.2)ang=target;else raf=requestAnimationFrame(tick);place();};tick();}
  const snap=extra=>goto(Math.round((ang+extra)/step)*step);
  $("#ring-prev").onclick=()=>snap(step);$("#ring-next").onclick=()=>snap(-step);
  view.onpointerdown=e=>{drag=true;px=e.clientX;vel=0;cancelAnimationFrame(raf);view.setPointerCapture(e.pointerId);};
  view.onpointermove=e=>{if(!drag)return;vel=(e.clientX-px)*.35;ang+=vel;px=e.clientX;place();};
  view.onpointerup=view.onpointercancel=()=>{if(drag){drag=false;snap(vel*6);}};
  paint(()=>{ring.innerHTML=items.map(o=>`<div class="slide${o.img||o.vessel?"":" empty"}"${o.vessel?' data-vessel':''}>${o.img?`<img src="${o.img}" alt="${T(o.k)}" draggable="false">`:o.vessel?"":`<span>${o.e}<br>${T(o.k)}</span>`}</div>`).join("");
    front=-1;place();document.dispatchEvent(new Event("ring"));});
  addEventListener("resize",place);
}

/* lado B */
{
  let n=0;
  const status=()=>{
    $("#mic-next").textContent=n===0?(en()?"🎤 Tell me one":"🎤 Suelta un dato"):n<FACTS.length?(en()?"🎤 One more":"🎤 Uno más"):(en()?"↺ Start again":"↺ Otra vez");
    $("#mic-count").textContent=`${n} / ${FACTS.length}`;$("#meter").style.width=n/FACTS.length*100+"%";
  };
  const draw=()=>{$("#facts").innerHTML=FACTS.slice(0,n).reverse().map(f=>`<li>${T(f)}</li>`).join("");status();};
  $("#mic-next").onclick=()=>{
    if(n<FACTS.length){$("#facts").prepend(el("li","",T(FACTS[n])));n++;status();}
    else{n=0;draw();}
  };
  paint(draw);
}
{
  const dlg=$("#zoom");
  paint(()=>{const box=$("#album");box.innerHTML="";
    ALBUM.forEach(([img,cap,pos])=>{const b=el("button","ph",`<img src="img/${img}.jpg" alt="${T(cap)}" loading="lazy" style="object-position:${pos||"50% 40%"}"><span>${T(cap)}</span>`);b.type="button";
      b.onclick=()=>{$("img",dlg).src=`img/${img}.jpg`;$("img",dlg).alt=T(cap);$("p",dlg).textContent=T(cap);dlg.showModal();};box.appendChild(b);});});
  $("button",dlg).onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
}

applyLang();
