const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TAG={off:'<span class="tag">Information officielle</span>',arg:'<span class="tag arg">Argument commercial</span>',tbc:'<span class="tag tbc">Information à confirmer</span>','':''};
const head=(t,s)=>`<h1 style="font-size:clamp(36px,9vw,72px)">${t}</h1>${s?`<p class="lead">${s}</p>`:''}`;
const tile=m=>`<a class="tile" data-k="${m.k}" href="#modele/${m.id}"><div class="wall"><figure>${m.img?`<img src="${m.img}" alt="${m.name}" loading="lazy"${m.small?' class="sm"':''}>`:'<div class="noimg">Pas de photo sur la page officielle</div>'}</figure></div><strong>${m.name}</strong><span class="c">Col. ${m.col}</span></a>`;
const speeches=()=>`<section class="card">${TAG.arg}<h3>En 20 secondes</h3><p>${esc(S20)}</p></section><section class="card">${TAG.arg}<h3>En 1 minute</h3>${S60.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`;
function home(){
 const it=[['marque','La marque',''],['modeles','Les modèles',''],['recherche','Rechercher une monture','Nom, coloris, détail'],['assistant','Assistant vendeur','Question libre, sans IA'],['arguments','Arguments de vente','20 secondes ou 1 minute'],['reponses','Réponses aux clients',''],['formation','Se former','Quiz'],['sources','Sources','']];
 return `<div class="hero"><div class="txt"><h1>Morgan</h1><p>L’Assistant Commercial</p><p class="lead">L’élégance parisienne au regard affirmé.</p></div><img src="img/campagne.jpg" alt="Visuel principal de la page officielle Morgan"></div><div class="menu">${it.map(i=>`<a href="#${i[0]}">${i[1]}<span>${i[2]}</span></a>`).join('')}</div>`;
}
function brand(){return head('La marque')+`<section class="card">${TAG.off}${BRAND.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`}
function models(){return head('Les modèles')+`<div class="grid">${MODELS.map(tile).join('')}</div>`}
function model(id){
 const m=MODELS.find(x=>x.id===id);if(!m)return models();
 const body=`<section class="card">${TAG.tbc}<p>Aucune caractéristique technique détaillée sur la page officielle.</p></section>`;
 return head(m.name,'Col. '+m.col)+`<div class="stage" data-k="${m.k}"><figure><img src="${m.img}" alt="${m.name}"></figure></div>`+body+`<a class="back" href="#modeles">← Tous les modèles</a> · <a class="back" href="#arguments">Arguments de vente</a>`;
}
function args(){return head('Arguments de vente')+speeches()}
function replies(){return head('Réponses aux clients')+'<div style="margin-top:22px">'+FAQ.map(f=>`<details><summary>${esc(f.q)}</summary><div class="in">${TAG[f.t]}<p>${esc(f.a)}</p></div></details>`).join('')+'</div>'}
function training(){return head('Se former')+`<p id="score" class="muted" aria-live="polite">0 / ${QUIZ.length}</p>`+QUIZ.map((q,i)=>`<section class="card quiz" data-q="${i}"><h3>${i+1}. ${esc(q[0])}</h3><div class="chips">${q[1].map((a,j)=>`<button class="opt" data-a="${j}">${esc(a)}</button>`).join('')}</div></section>`).join('')}
function sources(){return head('Sources')+`<section class="card"><p>Page officielle Morgan, Design Eyewear Group (<a href="https://designeyeweargroup.com/fr/marques/morgan" target="_blank" rel="noopener">designeyeweargroup.com/fr/marques/morgan</a>), consultée le 26/12/2026.</p><p>Photos de profil des trois modèles et visuel principal : visuels officiels de la page.</p><p>La page catalogue de Design Eyewear Group n’est consultable qu’avec une connexion : ses informations ne figurent pas dans cet assistant.</p><p>Les mentions Information officielle, Argument commercial et Information à confirmer sont expliquées ici :</p><ul><li>${TAG.off} Information tirée de la page officielle.</li><li>${TAG.arg} Formulation proposée pour la vente, fondée sur les informations officielles.</li><li>${TAG.tbc} Information que la page officielle ne confirme pas.</li></ul></section>`}
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-.,;:?!«»]/g,' ').replace(/\b0(\d)\b/g,'$1');
const block=(t,tag,x)=>`<section class="card">${TAG[tag]}<h3>${t}</h3><p>${x}</p></section>`;
function search(){return head('Rechercher une monture')+`<div class="fld"><input id="q" type="search" placeholder="Ex. : MORGAN 200017, 9025" aria-label="Rechercher une monture" autocomplete="off"></div><p id="n" class="muted" aria-live="polite"></p><div class="grid" id="r"></div>`}
function runSearch(){const w=norm($('#q').value).split(/\s+/).filter(Boolean);
 const r=MODELS.filter(m=>{const h=norm([m.name,m.col,'col '+m.col].join(' '));return w.every(x=>h.includes(x))});
 $('#n').textContent=r.length+' modèle(s)';$('#r').innerHTML=r.length?r.map(tile).join(''):'<p>Aucun modèle trouvé sur la page officielle.</p>'}
function assistant(){return head('Assistant vendeur')+`<p class="lead">Il répond à partir des informations de la page officielle Morgan, sans IA : citez un modèle ou posez une question.</p><div class="fld"><input id="a" placeholder="Ex. : présenter MORGAN 200017 en 30 secondes" aria-label="Votre question" autocomplete="off"><button id="go">Répondre</button></div><div>${['Présenter MORGAN 200017 en 30 secondes','Que dire sur le style de la marque ?','Une cliente trouve la monture trop voyante','Y a-t-il des solaires ?','Quel est le prix ?'].map(x=>`<button class="ex">${esc(x)}</button>`).join('')}</div><div id="out" class="ans" aria-live="polite"></div>`}
function answer(text){const q=norm(text),has=r=>r.test(q);
 const ARG='Le style est affirmé et glamour, c’est voulu. Le mieux est de l’essayer pour voir l’effet sur le visage.';
 const out=(k,a,tg)=>block('1. Connaissance produit',tg||'off',k)+block('2. Argument commercial','arg',a)+block('3. Discours vendeur','arg','« '+esc(S20)+' »');
 if(has(/woow|prodesign|karavan|nifties|catimini|kaliboo|francois pinton|kids/))return block('Hors périmètre','tbc','Cet assistant ne répond que sur Morgan.');
 if(has(/prix|tarif|cout|\bcher\b/))return block('Donnée manquante','tbc','Aucun prix public confirmé. Ne pas l’annoncer au client ; vérifier auprès de Design Eyewear Group.');
 if(has(/poids|pese|gramme|fabri|origine|made in|garanti|stock|disponib|livraison|matiere|acetate|metal|titane/))return block('Donnée manquante','tbc','Information non communiquée sur la page officielle. Ne pas l’annoncer au client ; vérifier auprès de Design Eyewear Group.');
 const m=MODELS.find(x=>q.includes(norm(x.name))||q.includes(m_num(x)));
 if(m)return out(esc(m.name)+', Col. '+esc(m.col)+'<br>Aucune caractéristique technique détaillée sur la page officielle.',ARG,'tbc');
 if(has(/solaire|soleil/))return out('La page officielle présente des collections de lunettes optiques et solaires.',ARG);
 if(has(/voyant|hesit|trop|audac/))return out(esc(BRAND[1]),ARG);
 if(has(/marque|histoire|parisienne|slogan|mode|style|glamour/))return out(esc(BRAND[0])+'<br>'+esc(BRAND[2]),ARG);
 if(has(/forme|finition|detail|iconique/))return out(esc(BRAND[3]),ARG);
 return block('Information à confirmer','tbc','Je n’ai pas de réponse fiable à cette question dans la base. Précisez un modèle (MORGAN 200017, MORGAN 200023, MORGAN 200033).')}
const m_num=x=>x.id;
let good=0;
function render(){
 const [p,id]=location.hash.slice(1).split('/');
 const v={marque:brand,modeles:models,modele:()=>model(id),recherche:search,assistant,arguments:args,reponses:replies,formation:training,sources};
 good=0;$('#app').innerHTML=(v[p]||home)();
 document.querySelectorAll('[data-tab]').forEach(x=>x.toggleAttribute('aria-current',x.dataset.tab===(['recherche','assistant','sources'].includes(p)?p:'accueil')));
 if(p==='recherche'){$('#q').oninput=runSearch;runSearch()}
 if(p==='assistant'){const run=()=>$('#out').innerHTML=answer($('#a').value);$('#go').onclick=run;$('#a').onkeydown=e=>{if(e.key==='Enter')run()};document.querySelectorAll('.ex').forEach(b=>b.onclick=()=>{$('#a').value=b.textContent;run()})}
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const box=b.closest('.quiz');if(box.dataset.done)return;box.dataset.done=1;const q=QUIZ[box.dataset.q];
 box.querySelectorAll('button').forEach((x,j)=>{if(j===q[2])x.classList.add('ok')});
 if(+b.dataset.a===q[2])good++;else b.classList.add('ko');$('#score').textContent=good+' / '+QUIZ.length;
});
window.addEventListener('hashchange',render);render();
