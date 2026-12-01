const $ = (id) => document.getElementById(id);
const canvas = $('graph'), ctx = canvas.getContext('2d');
let concepts = [], relations = [], selected = '', activeRelation = null, mode = 'free';
let yaw = .24, pitch = -.14, zoom = 1, dragging = false, moved = false, previous = null, rendered = [], highlight = '';
const rotationButton = $('toggle-rotation');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rotationSpeed = 2 * Math.PI / 60;
const resumeDelay = 1600;
let rotationPaused = reducedMotion.matches, graphVisible = false;
let frame = null, previousFrame = null, resumeAt = 0;
const byId = id => concepts.find(c => c.id === id);
const sanitizeColor = color => /^#[0-9a-f]{6}$/i.test(color) ? color : '#F6D77A';
function anglePosition(point) {
  const [x,y,z] = point;
  const rx = x*Math.cos(yaw) - z*Math.sin(yaw), rz = x*Math.sin(yaw)+z*Math.cos(yaw);
  const ry = y*Math.cos(pitch)-rz*Math.sin(pitch), zz = y*Math.sin(pitch)+rz*Math.cos(pitch);
  const scale = Math.min(canvas.clientWidth/12,canvas.clientHeight/7)*zoom*5/(5+zz*.38);
  return {x:canvas.clientWidth/2+rx*scale,y:canvas.clientHeight/2-ry*scale,z:zz,r:Math.max(14,Math.min(29,19*scale/(canvas.clientWidth/12||1)))};
}
function dimensions() {const d=Math.min(window.devicePixelRatio||1,2), w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}ctx.setTransform(d,0,0,d,0,0);return {w,h}}
function draw() {
 const {w,h}=dimensions();ctx.clearRect(0,0,w,h);
 const glow=ctx.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.6);glow.addColorStop(0,'#28271F');glow.addColorStop(1,'#16150F');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 for(let x=20;x<w;x+=38) for(let y=16;y<h;y+=38){ctx.fillStyle='rgba(244,242,236,.07)';ctx.fillRect(x,y,1.3,1.3)}
 const points=new Map(concepts.map(c=>[c.id,anglePosition(c.position)]));
 for(const link of relations){const a=points.get(link.source),b=points.get(link.cible);if(!a||!b)continue;const bright=link.source===selected||link.cible===selected;const active=link===activeRelation;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=active?'#F6D77A':bright?'rgba(246,215,122,.9)':'rgba(244,242,236,.25)';ctx.lineWidth=active?5:bright?2:1;ctx.stroke();}
 rendered=concepts.map(c=>({...points.get(c.id),concept:c})).sort((a,b)=>b.z-a.z);
 for(const p of rendered){const chosen=p.concept.id===selected, faded=highlight&&!p.concept.titre.toLowerCase().includes(highlight);
 ctx.save();ctx.globalAlpha=faded?.16:1;const halo=ctx.createRadialGradient(p.x-5,p.y-5,3,p.x,p.y,p.r*1.9);halo.addColorStop(0,chosen?'rgba(246,215,122,.4)':'rgba(244,242,236,.12)');halo.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=halo;ctx.beginPath();ctx.arc(p.x,p.y,p.r*1.9,0,2*Math.PI);ctx.fill();
 const grad=ctx.createRadialGradient(p.x-p.r*.4,p.y-p.r*.5,p.r*.1,p.x,p.y,p.r*1.2);grad.addColorStop(0,'#F4F2EC');grad.addColorStop(.25,sanitizeColor(p.concept.couleur));grad.addColorStop(1,'#4A4840');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,2*Math.PI);ctx.fill();ctx.lineWidth=chosen?3:1;ctx.strokeStyle=chosen?'#F6D77A':'rgba(244,242,236,.5)';ctx.stroke();
 ctx.font=(chosen?'700 ':'500 ')+'12px Nunito, sans-serif';ctx.fillStyle='#F4F2EC';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.concept.titre,p.x,p.y+p.r+17);ctx.restore();}
}
function rotate(time) {
  if (!dragging && time >= resumeAt && previousFrame !== null) {
    const elapsed = Math.min(time - previousFrame, 50) / 1000;
    yaw = (yaw + rotationSpeed * elapsed) % (2 * Math.PI);
    draw();
  }
  previousFrame = time;
  frame = requestAnimationFrame(rotate);
}
function updateRotation() {
  if (!rotationPaused && graphVisible && !document.hidden && concepts.length) {
    if (frame === null) frame = requestAnimationFrame(rotate);
    return;
  }
  if (frame !== null) cancelAnimationFrame(frame);
  frame = previousFrame = null;
}
function setRotationPaused(paused) {
  rotationPaused = paused;
  rotationButton.textContent = paused ? 'Relancer la rotation' : 'Mettre en pause';
  updateRotation();
}
function deferRotation() {
  resumeAt = performance.now() + resumeDelay;
}
rotationButton.addEventListener('click', () => setRotationPaused(!rotationPaused));
reducedMotion.addEventListener('change', event => setRotationPaused(event.matches));
document.addEventListener('visibilitychange', updateRotation);
new IntersectionObserver(([entry]) => {
  graphVisible = entry.isIntersecting;
  updateRotation();
}).observe(canvas);
setRotationPaused(rotationPaused);
function related(id){return relations.filter(r=>r.source===id||r.cible===id).map(r=>({id:r.source===id?r.cible:r.source,relation:r}));}
function prerequisiteOrder(id,seen=new Set(),out=[]) {if(seen.has(id))return out;seen.add(id);for(const pre of byId(id)?.prerequis||[])prerequisiteOrder(pre,seen,out);out.push(id);return out;}
function el(tag,className,text){const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n}
function updatePanel(){
 const c=byId(selected);if(!c)return;
 const card=$('concept-card');
 const restoreFocus = card.contains(document.activeElement);
 card.replaceChildren();
 const title=el('h3','concept-title',c.titre),pill=el('span','pill',c.categorie),summary=el('p','concept-summary',c.resume);card.append(title,pill,summary);
 title.tabIndex = -1;
 if (restoreFocus) title.focus({preventScroll:true});
 const edges = related(selected);
 if (edges.length) {
   const heading = el('h4', 'related-heading', 'RELATIONS EXPLIQUÉES');
   const relationList = el('ul', 'relation-list');
   for (const edge of edges) {
     const other = byId(edge.id);
     if (!other) continue;
     const li = el('li');
     const button = el('button', edge.relation === activeRelation ? 'active' : '');
     button.type = 'button';
     const direction = edge.relation.source === selected ? '→' : '←';
     button.append(
       el('strong', '', edge.relation.type + ' ' + direction + ' ' + other.titre),
       el('span', '', edge.relation.explication)
     );
     button.addEventListener('click', () => choose(other.id));
     li.append(button);
     relationList.append(li);
   }
   card.append(heading, relationList);
 }
 const link=el(c.url?'a':'span','concept-link'+(c.url?'':' disabled'),c.url?'Découvrir cet article ↗':'Article à venir');if(c.url)link.href=c.url;card.append(link);
 updateConceptList();
 if(mode==='guided'){const order=prerequisiteOrder(selected);$('guide-text').textContent=order.map((id,i)=>`${i+1}. ${byId(id)?.titre||id}`).join(' → ')+' · Les articles non encore écrits sont des étapes futures.';}
 $('graph-status').textContent=`${c.titre} sélectionné, ${edges.length} connexion(s).`;draw();
}
function populateConceptList() {
 const list = $('concept-list');
 list.replaceChildren();
 for (const concept of concepts) {
   const button = el('button', '', concept.titre);
   button.type = 'button';
   button.dataset.conceptId = concept.id;
   button.append(el('span', '', '↗'));
   button.addEventListener('click', () => choose(concept.id));
   list.append(button);
 }
 const empty = el('p', '', 'Aucun concept ne correspond à votre recherche.');
 empty.id = 'search-empty';
 empty.hidden = true;
 list.append(empty);
}
function updateConceptList() {
 if (!$('search-empty')) return 0;
 let visible = 0;
 for (const button of $('concept-list').querySelectorAll('button')) {
   const concept = byId(button.dataset.conceptId);
   button.hidden = !concept.titre.toLowerCase().includes(highlight);
   visible += Number(!button.hidden);
   const chosen = concept.id === selected;
   button.classList.toggle('selected', chosen);
   button.setAttribute('aria-pressed', String(chosen));
   button.querySelector('span').textContent = chosen ? '●' : '↗';
 }
 $('search-empty').hidden = visible !== 0;
 return visible;
}
function choose(id){if(!byId(id))return;selected=id;activeRelation=null;updatePanel()}
function setMode(next){mode=next;for(const name of ['free','guided']){$('mode-'+name).classList.toggle('active',next===name);$('mode-'+name).setAttribute('aria-pressed',String(next===name));}$('guide-note').hidden=next!=='guided';updatePanel()}
function pick(x,y){
 const hits=rendered.filter(p=>Math.hypot(p.x-x,p.y-y)<p.r+12);
 hits.sort((a,b)=>a.z-b.z);
 if(hits.length){choose(hits[0].concept.id);return;}
 let candidate=null,nearest=10;
 for(const relation of relations){
   const source=byId(relation.source),target=byId(relation.cible);
   if(!source||!target)continue;
   const a=anglePosition(source.position),b=anglePosition(target.position);
   const dx=b.x-a.x,dy=b.y-a.y,denom=dx*dx+dy*dy;
   if(!denom)continue;
   const t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/denom));
   const distance=Math.hypot(x-a.x-t*dx,y-a.y-t*dy);
   if(distance<nearest){nearest=distance;candidate=relation;}
 }
 if(candidate){selected=candidate.source;activeRelation=candidate;updatePanel();}
}
canvas.addEventListener('pointerdown',e=>{dragging=true;moved=false;previous={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging||!previous)return;const dx=e.clientX-previous.x,dy=e.clientY-previous.y;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;yaw+=dx*.009;pitch=Math.max(-1.25,Math.min(1.25,pitch+dy*.009));previous={x:e.clientX,y:e.clientY};draw()});
canvas.addEventListener('pointerup',e=>{if(!dragging)return;dragging=false;deferRotation();if(!moved){const r=canvas.getBoundingClientRect();pick(e.clientX-r.left,e.clientY-r.top)}});
canvas.addEventListener('lostpointercapture',()=>{if(dragging){dragging=false;deferRotation()}});
canvas.addEventListener('wheel',e=>{e.preventDefault();deferRotation();zoom=Math.max(.5,Math.min(2.2,zoom*(e.deltaY>0?.91:1.09)));draw()},{passive:false});
$('reset-camera').addEventListener('click',()=>{deferRotation();yaw=.24;pitch=-.14;zoom=1;draw()});
$('mode-free').addEventListener('click',()=>setMode('free'));$('mode-guided').addEventListener('click',()=>setMode('guided'));
$('search').addEventListener('input',e=>{highlight=e.target.value.trim().toLowerCase();const count=updateConceptList();$('graph-status').textContent=`${count} concept(s) trouvé(s).`;draw()});
new ResizeObserver(draw).observe(canvas);
function populateRelationDirectory(){
 const list=$('all-relations');
 if(!list)return;
 list.replaceChildren();
 for(const r of relations){
   const source=byId(r.source),target=byId(r.cible);
   if(!source||!target)continue;
   const item=el('li');
   const button=el('button','',source.titre+' — '+r.type+' → '+target.titre+'. '+r.explication);
   button.type='button';
   button.addEventListener('click',()=>{selected=r.source;activeRelation=r;updatePanel();$('concept-card').scrollIntoView({block:'nearest'});});
   item.append(button);list.append(item);
 }
}
function populateLibrary(){const area=$('library-grid');area.replaceChildren();for(const c of concepts){const card=el('article','library-card');card.append(el('span','pill',c.categorie),el('h3','',c.titre),el('p','',c.resume));const link=el(c.url?'a':'span',c.url?'':'soon',c.url?'Lire l’article →':'À découvrir bientôt');if(c.url)link.href=c.url;card.append(link);area.append(card)}}
function setupRandomArticle() {
  const articles = concepts.filter(concept => concept.statut === 'publie' && concept.url);
  if (!articles.length) return;
  const button = $('random-article');
  button.addEventListener('click', () => {
    const article = articles[Math.floor(Math.random() * articles.length)];
    window.location.assign(article.url);
  });
  button.disabled = false;
}
async function start() {
  try {
    const [a, b] = await Promise.all([fetch('donnees/concepts.json'), fetch('donnees/relations.json')]);
    if (!a.ok || !b.ok) throw new Error('Fichiers de données indisponibles');
    concepts = await a.json();
    relations = await b.json();
    if (!Array.isArray(concepts) || !Array.isArray(relations)) throw Error('Données invalides');
    $('count-concepts').textContent = concepts.length;
    $('count-links').textContent = relations.length;
    selected = concepts[0]?.id || '';
    populateLibrary();
    populateRelationDirectory();
    populateConceptList();
    setMode('free');
    setupRandomArticle();
    rotationButton.disabled = !concepts.length;
    updateRotation();
  } catch (error) {
    $('concept-card').textContent = 'Le catalogue ne peut pas être chargé. Ouvrez le projet avec un serveur HTTP statique (python3 -m http.server 8000).';
    $('graph-status').textContent = error.message;
    console.error(error);
  }
}
start();
