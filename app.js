const tutorials = [
 {id:'tri',title:'Installer une zone de tri',cat:'Déchets',time:'25 min',color:'#b8dafa',art:'bins',desc:'Des bacs bien placés et des consignes claires pour toute la coloc.',steps:['Vérifiez les consignes de tri de votre commune et les collectes disponibles.','Choisissez un endroit accessible et placez les bacs côte à côte.','Étiquetez chaque bac avec des exemples locaux de déchets acceptés.','Créez un roulement hebdomadaire pour vider les bacs et nettoyer la zone.'],tip:'Affichez les consignes près des bacs et faites-les évoluer si la collecte change.'},
 {id:'courses',title:'Faire des courses groupées',cat:'Alimentation',time:'20 min',color:'#ffbb9f',art:'bag',desc:'Une liste commune pour limiter les emballages et les achats en double.',steps:['Créez une liste partagée avec les quantités et les besoins alimentaires.','Regardez les placards et le frigo avant chaque commande.','Prévoyez des contenants réutilisables et privilégiez le vrac si adapté.','Répartissez les dépenses selon un accord clair entre colocataires.'],tip:'Commencez par les produits utilisés par tout le monde, comme le riz ou les épices.'},
 {id:'energie',title:'Réduire la facture d’énergie',cat:'Énergie',time:'15 min',color:'#e4d1ff',art:'bulb',desc:'Mettez en place des habitudes de chauffage et d’électricité partagées.',steps:['Repérez ensemble les appareils laissés allumés dans les espaces communs.','Convenez de plages de chauffage confortables et adaptez-les aux besoins de chacun.','Éteignez les lumières des pièces vides et évitez les veilles inutiles.','Suivez la consommation sur les factures chaque mois.'],tip:'Gardez une température adaptée aux personnes sensibles au froid ou à la chaleur.'},
 {id:'compost',title:'Composter en grande coloc',cat:'Déchets',time:'30 min',color:'#d9ed98',art:'plant',desc:'Organisez les biodéchets sans transformer la cuisine en poubelle.',steps:['Vérifiez si votre commune propose une collecte des biodéchets ou un compost partagé.','Placez un petit seau à couvercle près du plan de travail.','Indiquez les déchets acceptés par votre dispositif et videz le seau régulièrement.','Nettoyez le seau et inscrivez son entretien au planning commun.'],tip:'Pour un compost sur place, ajoutez des matières sèches selon les consignes du composteur.'},
 {id:'eau',title:'Économiser l’eau au quotidien',cat:'Eau',time:'10 min',color:'#bde8df',art:'drop',desc:'Des astuces faciles à partager quand la salle de bain est toujours occupée.',steps:['Repérez les robinets qui fuient et signalez les réparations au propriétaire.','Proposez des douches plus courtes avec un minuteur facultatif.','Lancez les machines pleines quand c’est possible.','Comparez les relevés d’eau si vous avez accès au compteur.'],tip:'Un rappel discret dans la salle de bain peut aider sans surveiller les autres.'},
 {id:'reemploi',title:'Créer un coin seconde main',cat:'Vie commune',time:'35 min',color:'#ffd690',art:'box',desc:'Donnez une seconde vie aux objets qui circulent dans la maison.',steps:['Choisissez un espace pour les objets que chacun souhaite donner ou prêter.','Séparez clairement les dons des prêts et notez le nom des propriétaires.','Organisez une petite session d’échange une fois par mois.','Déposez les objets restants dans une structure de réemploi adaptée.'],tip:'Ne donnez jamais un objet personnel sans l’accord de son propriétaire.'},
 {id:'repas',title:'Cuisiner les restes ensemble',cat:'Alimentation',time:'25 min',color:'#ffc6df',art:'bag',desc:'Un repas collectif pour éviter le gaspillage alimentaire.',steps:['Identifiez les aliments à consommer rapidement et vérifiez leur état.','Choisissez une recette modulable et tenez compte des allergies.','Préparez les portions ensemble et réfrigérez rapidement les restes.','Étiquetez les boîtes avec la date et prévoyez de les manger rapidement.'],tip:'Une soupe ou une poêlée permet d’utiliser plusieurs légumes disponibles.'},
 {id:'linge',title:'Partager le planning des machines',cat:'Eau',time:'15 min',color:'#c8c0ff',art:'drop',desc:'Évitez les machines à moitié vides et les conflits de créneaux.',steps:['Créez un planning partagé pour réserver les créneaux de lavage.','Regroupez les textiles compatibles selon leurs étiquettes.','Choisissez une température adaptée et dosez la lessive selon les indications.','Libérez la machine après usage et laissez-la sécher si les consignes le permettent.'],tip:'Demandez l’accord de chacun avant de regrouper du linge personnel.'}
];
const art = {
 bins:'<path d="M37 43h44l-5 58H43Z" fill="#7098e7"/><path d="M34 38h50v9H34Z" fill="#a8c6ff"/><path d="M47 36v-5h22v5" fill="#a8c6ff"/><path d="M91 53h42l-5 48H97Z" fill="#f3b84e"/><path d="M87 47h49v9H87Z" fill="#ffe184"/><path d="m51 69 6-8 7 9m-13 0 3 10h13l5-9" fill="none"/><path d="m108 68 8 0m-8 7h8m-8 7h8" fill="none"/>',
 bag:'<path d="m43 49 73 0 7 54H36Z" fill="#e9b46b"/><path d="M54 49c0-27 49-27 49 0" fill="none"/><path d="M65 45c-5-15-1-26 8-32 10 8 12 19 6 33" fill="#79ac68"/><path d="m83 48 10-26 11 4-6 23" fill="#f4e3a9"/><path d="m45 55 68 0m-49 14 31 0m-27 9h23" fill="none"/>',
 bulb:'<path d="M59 66c-22-20-10-49 16-49s39 29 17 49l-6 12H65Z" fill="#ffe37a"/><path d="M65 78h22v13H65Z" fill="#a594cd"/><path d="M69 94h14l-4 6h-6Z" fill="#a594cd"/><path d="m70 55 6 8 6-8m-6 8v14M39 29l-7-5m5 23H25m78-18 8-6m-4 24h12M76 9V3" fill="none"/>',
 plant:'<path d="m52 71 8 31h31l8-31Z" fill="#e7976b"/><path d="M49 66h53v9H49Z" fill="#f1b58b"/><path d="M76 66V34m0 22-18-15m18 8 17-17" fill="none"/><path d="M74 43C56 45 49 33 49 24c17 0 26 6 25 19Zm4-1c0-18 12-28 25-29 1 17-7 27-25 29Z" fill="#80b561"/><path d="M76 32c-11-8-12-19-6-27 12 6 16 15 6 27Z" fill="#9fcf75"/>',
 drop:'<path d="M76 13c-8 16-29 35-29 53a29 29 0 0 0 58 0c0-18-21-37-29-53Z" fill="#74bce6"/><path d="M58 67c0 11 7 17 17 18" fill="none" stroke="#fff5db"/><path d="M37 25l-5-6m81 15 8-5m-8 61 8 5" fill="none"/>',
 box:'<path d="m35 49 40-17 42 17-42 19Z" fill="#f6ce83"/><path d="m35 49 40 19v34L35 82Z" fill="#dca25d"/><path d="m75 68 42-19v33l-42 20Z" fill="#e9b86c"/><path d="m35 49-12-13 39-16 13 12Zm40-17 13-13 42 18-13 12Z" fill="#f6d79d"/><path d="m84 75 20-9v12l-20 9Z" fill="#fff3d4"/>'
};
function illustration(type){return '<svg viewBox="0 0 150 115" aria-hidden="true"><g stroke="#29223c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 26 3 6 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff3c9"/><path d="m126 17 3 6 6 2-6 3-3 6-3-6-6-3 6-2Z" fill="#e4fa76"/>'+art[type]+'<path d="M26 105h98" fill="none" opacity=".45"/></g></svg>'}
const categories=['Tous','Déchets','Alimentation','Énergie','Eau','Vie commune'];
const $=s=>document.querySelector(s);
function read(key){try{return JSON.parse(localStorage.getItem(key))||[]}catch{return []}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let favorites=new Set(read('elio-favorites')), checked=new Set(read('elio-challenge')), category='Tous', onlyFavorites=false;
const missions=['Installer les bacs de tri','Faire une liste de courses commune','Éteindre les lumières des pièces vides','Prévoir un roulement pour les biodéchets','Faire un repas avec les restes'];
function renderFilters(){
 $('#filters').innerHTML=categories.map(c=>'<button type="button" class="filter" data-cat="'+c+'" aria-pressed="'+(c===category&&!onlyFavorites)+'">'+c+'</button>').join('');
}
function render(){
 renderFilters();
 $('#fav-count').textContent=favorites.size;
 $('#favorites-nav').setAttribute('aria-pressed',String(onlyFavorites));
 const q=$('#search').value.trim().toLocaleLowerCase('fr');
 const list=tutorials.filter(t=>(!onlyFavorites||favorites.has(t.id))&&(category==='Tous'||t.cat===category)&&[t.title,t.desc,t.cat].join(' ').toLocaleLowerCase('fr').includes(q));
 $('#results').textContent=onlyFavorites?'Vos favoris · '+list.length+' tuto(s)':q?list.length+' tuto(s) trouvé(s)':'';
 $('#cards').innerHTML=list.length?list.map(t=>'<article class="card"><div class="card-art" style="background:'+t.color+'">'+illustration(t.art)+'<button class="save" type="button" data-save="'+t.id+'" aria-label="'+(favorites.has(t.id)?'Retirer des favoris : ':'Ajouter aux favoris : ')+t.title+'" aria-pressed="'+favorites.has(t.id)+'">'+(favorites.has(t.id)?'♥':'♡')+'</button></div><div class="card-body"><div class="meta"><span class="tag">'+t.cat+'</span><span>◷ '+t.time+'</span></div><h3>'+t.title+'</h3><p>'+t.desc+'</p><button class="open-card" type="button" data-open="'+t.id+'">Voir le tuto ↗</button></div></article>').join(''):'<p class="empty">Aucun tuto ici pour le moment. Essayez un autre filtre ou une autre recherche.</p>';
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;category=b.dataset.cat;onlyFavorites=false;render();$('#filters [data-cat="'+category+'"]').focus()});
$('#search').addEventListener('input',render);
$('#favorites-nav').addEventListener('click',()=>{onlyFavorites=!onlyFavorites;category='Tous';$('#search').value='';render();location.hash='tutos';$('#tutos').scrollIntoView()});
$('#cards').addEventListener('click',e=>{
 const save=e.target.closest('[data-save]'), open=e.target.closest('[data-open]');
 if(save){const id=save.dataset.save;favorites.has(id)?favorites.delete(id):favorites.add(id);write('elio-favorites',[...favorites]);render();const next=$('[data-save="'+id+'"]');if(next)next.focus();else $('#favorites-nav').focus()}
 if(open){const t=tutorials.find(x=>x.id===open.dataset.open);if(!t)return;
 $('#detail-content').innerHTML='<div class="dialog-head"><span class="tag">'+t.cat+' · '+t.time+'</span><button class="close" type="button" aria-label="Fermer">×</button></div><h2 class="dialog-title" id="detail-title">'+t.title+'</h2><p>'+t.desc+'</p><ol class="detail-steps">'+t.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><div class="tip"><strong>Astuce coloc</strong><p>'+t.tip+'</p></div>';
 $('#detail').setAttribute('aria-labelledby','detail-title');$('#detail').showModal();$('#detail .close').focus();
 }
});
$('#detail').addEventListener('click',e=>{if(e.target.closest('.close')||e.target===$('#detail'))$('#detail').close()});
function renderProgress(){
 $('#challenge-list').innerHTML=missions.map((m,i)=>'<label><input type="checkbox" data-mission="'+i+'" '+(checked.has(i)?'checked':'')+'> '+m+'</label>').join('');
 $('#progress-bar').style.width=(checked.size/missions.length*100)+'%';
 $('#progress-text').textContent=checked.size+' / '+missions.length+' missions terminées';
}
$('#challenge-list').addEventListener('change',e=>{if(!e.target.matches('[data-mission]'))return;const i=Number(e.target.dataset.mission);e.target.checked?checked.add(i):checked.delete(i);write('elio-challenge',[...checked]);renderProgress();$('[data-mission="'+i+'"]').focus()});
render();renderProgress();

const quizQuestions=[
 {q:'Avant de jeter un emballage, que faut-il vérifier ?',a:['Les consignes de tri de sa commune','Sa couleur uniquement','Le prix du produit'],correct:0,why:'Les consignes peuvent varier selon les lieux. Affichez celles de votre commune près des bacs.'},
 {q:'Quel geste évite souvent de gaspiller de la nourriture ?',a:['Remplir le frigo sans regarder','Planifier les repas après avoir vérifié les placards','Jeter les légumes un peu mous'],correct:1,why:'Faire l’inventaire aide à acheter les bonnes quantités et à utiliser les aliments disponibles.'},
 {q:'Quand lancer le lave-linge ?',a:['À chaque vêtement porté','Toujours à 90 °C','Avec une charge adaptée et un programme compatible'],correct:2,why:'Regrouper les textiles compatibles évite des cycles inutiles. Respectez leurs étiquettes.'},
 {q:'Comment réagir à un robinet qui fuit ?',a:['Signaler la fuite pour la faire réparer','Augmenter le débit','Laisser couler'],correct:0,why:'Une fuite peut gaspiller de l’eau en continu. Prévenez la personne chargée des réparations.'},
 {q:'Pour une petite distance, quel déplacement évite les émissions directes d’une voiture ?',a:['Faire tourner le moteur à l’arrêt','Marcher ou prendre le vélo si possible','Faire un détour en voiture'],correct:1,why:'La marche et le vélo sont de bonnes options quand le trajet et les capacités de chacun le permettent.'},
 {q:'Que faire d’un objet encore utilisable dont tu ne veux plus ?',a:['Le jeter systématiquement','Le laisser dehors sous la pluie','Le donner ou le proposer à un échange'],correct:2,why:'Le réemploi prolonge la vie des objets. En coloc, demandez l’accord du propriétaire de l’objet.'},
 {q:'Quel est un bon réflexe pour les lumières des pièces vides ?',a:['Les éteindre','Les laisser allumées toute la journée','Les allumer davantage'],correct:0,why:'Éteindre les lumières inutiles réduit la consommation d’électricité.'},
 {q:'Où vérifier ce qui va dans le compost partagé ?',a:['Dans les consignes du composteur local','Uniquement sur la couleur des déchets','En ajoutant tous les emballages'],correct:0,why:'Les matières acceptées dépendent du dispositif. Suivez ses consignes pour garder un compost sain.'}
];
let quizIndex=0,quizScore=0,quizAnswer=null;
function showQuiz(){
 const panel=$('#quiz-panel');
 if(quizIndex===quizQuestions.length){
  panel.innerHTML='<div class="quiz-progress">QUIZ TERMINÉ</div><h3 class="quiz-question" tabindex="-1">Score : '+quizScore+' / '+quizQuestions.length+'</h3><p>Merci d’avoir joué ! Relance le quiz pour réviser les gestes en coloc.</p><button class="quiz-action" type="button" data-quiz-restart>Rejouer ↻</button>';
  return;
 }
 const item=quizQuestions[quizIndex];
 panel.innerHTML='<div class="quiz-progress">QUESTION '+(quizIndex+1)+' / '+quizQuestions.length+'</div><h3 class="quiz-question" tabindex="-1">'+item.q+'</h3><div class="quiz-options">'+item.a.map((a,i)=>'<button class="quiz-option" type="button" data-quiz-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+a+'</button>').join('')+'</div><div class="quiz-feedback" role="status" aria-live="polite"></div>';
}
$('#quiz-panel').addEventListener('click',e=>{
 const panel=$('#quiz-panel'),item=quizQuestions[quizIndex];
 const answer=e.target.closest('[data-quiz-answer]');
 if(answer&&item&&quizAnswer===null){
  quizAnswer=Number(answer.dataset.quizAnswer);
  if(quizAnswer===item.correct)quizScore++;
  panel.querySelectorAll('[data-quiz-answer]').forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add('correct');else if(i===quizAnswer)b.classList.add('incorrect')});
  panel.querySelector('.quiz-feedback').innerHTML='<strong>'+(quizAnswer===item.correct?'Bien joué !':'Pas tout à fait.')+'</strong><p>'+item.why+'</p><button class="quiz-action" type="button" data-quiz-next>'+(quizIndex===quizQuestions.length-1?'Voir mon score':'Question suivante →')+'</button>';
  panel.querySelector('[data-quiz-next]').focus();
 }else if(e.target.closest('[data-quiz-next]')){
  quizIndex++;quizAnswer=null;showQuiz();panel.querySelector('.quiz-question').focus();
 }else if(e.target.closest('[data-quiz-restart]')){
  quizIndex=0;quizScore=0;quizAnswer=null;showQuiz();panel.querySelector('.quiz-question').focus();
 }
});
showQuiz();


// Le jeu des colocataires
const juryBadges=['Champion·ne du tri','As du robinet','Pro des restes','Gardien·ne des lumières','Star de la seconde main'];
const juryKey='elio-jury-v1';
const juryNorm=s=>s.trim().toLocaleLowerCase('fr');
const juryClean=s=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,24):'';
const juryEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function juryValidate(raw){
 const out={members:[],votes:[]};
 if(!raw||!Array.isArray(raw.members)||!Array.isArray(raw.votes))return out;
 for(const v of raw.members.slice(0,100)){
  const name=juryClean(v);
  if(name&&out.members.length<30&&!out.members.some(n=>juryNorm(n)===juryNorm(name)))out.members.push(name);
 }
 const names=new Set(out.members.map(juryNorm)),votes=new Map();
 for(const v of raw.votes.slice(0,2000)){
  if(!v||typeof v.from!=='string'||typeof v.to!=='string')continue;
  const from=juryNorm(v.from),to=juryNorm(v.to);
  if(!names.has(from)||!names.has(to)||from===to||!Number.isInteger(v.score)||v.score<1||v.score>5||!Number.isInteger(v.badge)||v.badge<0||v.badge>=juryBadges.length||!Number.isFinite(v.at))continue;
  const key=JSON.stringify([from,to]),old=votes.get(key);
  if(!old||v.at>=old.at)votes.set(key,{from,to,score:v.score,badge:v.badge,at:v.at});
 }
 out.votes=[...votes.values()];return out;
}
let jury=juryValidate(read(juryKey)),pendingJury=null;
function juryNotice(message){$('#jury-message').textContent=message}
function jurySave(){write(juryKey,jury);$('#share-field').hidden=true;renderJury()}
function juryOptions(select,previous){
 select.replaceChildren();
 if(!jury.members.length)select.add(new Option('Ajoutez un pseudo',''));
 for(const name of jury.members)select.add(new Option(name,juryNorm(name)));
 if(jury.members.some(n=>juryNorm(n)===previous))select.value=previous;
}
function renderJury(){
 const from=$('#voter').value,to=$('#recipient').value;
 juryOptions($('#voter'),from);juryOptions($('#recipient'),to);
 if($('#voter').value===$('#recipient').value&&jury.members.length>1)$('#recipient').selectedIndex=1;
 $('#vote-submit').disabled=jury.members.length<2;
 $('#member-list').innerHTML=jury.members.map((n,i)=>'<span class="member-chip">'+juryEscape(n)+' <button type="button" class="member-remove" data-remove-member="'+i+'" aria-label="Retirer '+juryEscape(n)+'">×</button></span>').join('');
 $('#jury-board').innerHTML=jury.members.length?jury.members.map(n=>{
  const votes=jury.votes.filter(v=>v.to===juryNorm(n)),avg=votes.length?votes.reduce((s,v)=>s+v.score,0)/votes.length:0;
  const badges=[...new Set(votes.map(v=>juryBadges[v.badge]))];
  return '<div class="jury-entry"><strong>'+juryEscape(n)+'</strong><p>'+(votes.length?'🌿 '+avg.toLocaleString('fr',{maximumFractionDigits:1})+' / 5 · '+votes.length+' vote(s)':'🌱 En attente de feuilles')+'</p>'+(badges.length?'<p>'+badges.map(juryEscape).join(' · ')+'</p>':'')+'</div>';
 }).join(''):'<p class="jury-small">Le tableau attend ses premiers colocs !</p>';
 $('#share-jury').disabled=!jury.members.length;
}
$('#member-form').addEventListener('submit',e=>{
 e.preventDefault();const name=juryClean($('#member-name').value);
 if(!name){juryNotice('Choisis un pseudo.');return}
 if(jury.members.some(n=>juryNorm(n)===juryNorm(name))){juryNotice('Ce pseudo est déjà dans la coloc.');return}
 if(jury.members.length>=30){juryNotice('La coloc accueille déjà 30 pseudos.');return}
 jury.members.push(name);$('#member-name').value='';jurySave();juryNotice(name+' rejoint la coloc 🌱');
});
$('#member-list').addEventListener('click',e=>{
 const b=e.target.closest('[data-remove-member]');if(!b)return;
 const name=jury.members[Number(b.dataset.removeMember)];if(!name)return;
 if(!confirm('Retirer ce pseudo et les votes associés de ce tableau ?'))return;
 const key=juryNorm(name);jury.members=jury.members.filter(n=>juryNorm(n)!==key);jury.votes=jury.votes.filter(v=>v.from!==key&&v.to!==key);
 jurySave();juryNotice('Pseudo retiré du tableau.');
});
$('#vote-form').addEventListener('submit',e=>{
 e.preventDefault();const from=$('#voter').value,to=$('#recipient').value;
 if(!from||!to||from===to){juryNotice('Choisis deux pseudos différents.');return}
 const vote={from,to,score:Number($('#leaf-score').value),badge:$('#leaf-badge').selectedIndex,at:Date.now()};
 const i=jury.votes.findIndex(v=>v.from===from&&v.to===to);
 if(i<0)jury.votes.push(vote);else jury.votes[i]=vote;
 jurySave();juryNotice(i<0?'Feuilles envoyées ! 🌿':'Vote mis à jour 🌿');
});
function juryEncode(data){
 const bytes=new TextEncoder().encode(JSON.stringify(data));
 let binary='';for(const b of bytes)binary+=String.fromCharCode(b);
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function juryDecode(s){
 if(s.length>100000||!/^[A-Za-z0-9_-]+$/.test(s))throw Error('Lien invalide');
 const binary=atob(s.replace(/-/g,'+').replace(/_/g,'/'));
 return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary,c=>c.charCodeAt(0))));
}
$('#share-jury').addEventListener('click',()=>{
 const url=new URL(location.href);url.hash='coloc='+juryEncode(jury);
 $('#jury-url').value=url.href;$('#share-field').hidden=false;
 $('#jury-url').focus();$('#jury-url').select();
});
$('#copy-jury').addEventListener('click',async()=>{
 const input=$('#jury-url');input.focus();input.select();
 try{await navigator.clipboard.writeText(input.value);juryNotice('Lien copié !')}catch{juryNotice('Sélectionne et copie le lien affiché.')}
});
function juryCheckLink(){
 pendingJury=null;$('#import-jury').hidden=true;
 if(!location.hash.startsWith('#coloc='))return;
 try{
  const raw=juryDecode(location.hash.slice(7));
  if(!raw||!Array.isArray(raw.members)||!Array.isArray(raw.votes))throw Error('invalid');
  pendingJury=juryValidate(raw);$('#import-jury').hidden=false;
  $('#jury').scrollIntoView();
 }catch{juryNotice('Ce lien de partage est invalide.');$('#jury').scrollIntoView()}
}
function juryCloseImport(){pendingJury=null;$('#import-jury').hidden=true;history.replaceState(null,'',location.pathname+location.search+'#jury')}
$('#accept-jury').addEventListener('click',()=>{
 if(!pendingJury)return;
 const merged=juryValidate({members:[...jury.members,...pendingJury.members],votes:[...jury.votes,...pendingJury.votes]});
 jury=merged;juryCloseImport();jurySave();juryNotice('Tableau importé et fusionné 🌱');
});
$('#skip-jury').addEventListener('click',juryCloseImport);
window.addEventListener('hashchange',juryCheckLink);
window.addEventListener('storage',e=>{if(e.key===juryKey){jury=juryValidate(read(juryKey));$('#share-field').hidden=true;renderJury()}});
renderJury();juryCheckLink();
