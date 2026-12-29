(() => {
  'use strict';
  const STORAGE_KEY = 'ihh_humanitarian_lab_v1';
  const state = loadState();
  let currentModule = 1;
  let toastTimer;

  function emptyState(){ return {completed:[], notes:{}, tasks:{}, quiz:{}, capstone:[]}; }
  function loadState(){
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); return saved && typeof saved === 'object' ? {...emptyState(), ...saved} : emptyState(); }
    catch (error) { console.warn('Impossible de lire la progression locale.', error); return emptyState(); }
  }
  function saveState(){
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); renderProgress(); }
    catch (error) { showToast('Stockage local indisponible. Exportez vos notes pour les conserver.'); }
  }
  function showToast(message){
    const el = document.getElementById('toast'); if(!el) return;
    el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove('show'), 2600);
  }
  function escapeHtml(value){ return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function setView(name){
    document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${name}`));
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.toggle('active', btn.dataset.view === name || (name === 'module' && btn.dataset.view === 'parcours')));
    document.getElementById('mainNav').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded','false');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function moduleCard(module){
    const done = state.completed.includes(module.id);
    return `<button class="module-card ${done?'completed':''}" data-module="${module.id}"><span class="module-card-top"><span>MODULE ${String(module.id).padStart(2,'0')}</span><span>${done?'✓':'↗'}</span></span><h3>${escapeHtml(module.title)}</h3><p>${escapeHtml(module.short)}</p><span class="card-status">${done?'Terminé':'Ouvrir le module'} · ${escapeHtml(module.duration)}</span></button>`;
  }
  function renderProgress(){
    const total = window.COURSE.length; const done = state.completed.length; const pct = Math.round(done/total*100);
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressBar').style.width = `${pct}%`;
    document.getElementById('completedCount').textContent = `${done}/${total}`;
    document.getElementById('progressSummary').textContent = `${done} module${done>1?'s':''} terminé${done>1?'s':''} sur ${total}`;
    const next = window.COURSE.find(module => !state.completed.includes(module.id)) || window.COURSE[window.COURSE.length-1];
    document.getElementById('nextModuleTitle').textContent = `Module ${next.id} · ${next.title}`;
    document.getElementById('nextModuleNumber').textContent = String(next.id).padStart(2,'0');
    document.getElementById('nextModuleText').textContent = next.short;
    document.getElementById('dashboardModules').innerHTML = window.COURSE.slice(0,4).map(moduleCard).join('') + window.COURSE.slice(4).map(moduleCard).join('');
    document.getElementById('dashboardModules').querySelectorAll('[data-module]').forEach(btn => btn.addEventListener('click',()=>openModule(Number(btn.dataset.module))));
    document.getElementById('moduleList').innerHTML = window.COURSE.map(module => `<button class="path-item" data-module="${module.id}"><span class="path-no">${state.completed.includes(module.id)?'✓':String(module.id).padStart(2,'0')}</span><span class="path-copy"><h3>${escapeHtml(module.title)}</h3><p>${escapeHtml(module.short)}</p></span><span class="path-meta">${escapeHtml(module.duration)}<br>${state.completed.includes(module.id)?'TERMINÉ':'OUVRIR →'}</span></button>`).join('');
    document.getElementById('moduleList').querySelectorAll('[data-module]').forEach(btn => btn.addEventListener('click',()=>openModule(Number(btn.dataset.module))));
  }
  function renderParagraphs(paragraphs){return paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join('');}
  function openModule(id){
    const module = window.COURSE.find(item=>item.id===id); if(!module) return;
    currentModule=id; document.getElementById('moduleWeek').textContent=module.week;
    const taskState = state.tasks[id] || [];
    const note = state.notes[id] || '';
    const quizChoice = state.quiz[id];
    const sectionHtml = module.sections.map((section,index)=>`<article class="lesson-section"><p class="eyebrow">LECTURE ${String(index+1).padStart(2,'0')}</p><h3>${escapeHtml(section.title)}</h3>${renderParagraphs(section.paragraphs)}</article>`).join('');
    const exerciseSteps = module.exercise.steps.map((step,index)=>`<li>${escapeHtml(step)}</li>`).join('');
    const checklist = module.checklist.map((item,index)=>`<label class="check-item"><input type="checkbox" data-task="${index}" ${taskState.includes(index)?'checked':''}> <span>${escapeHtml(item)}</span></label>`).join('');
    const quizOptions = module.quiz.options.map((option,index)=>`<button class="quiz-option ${quizChoice===index?'selected':''}" data-quiz-option="${index}">${String.fromCharCode(65+index)}. ${escapeHtml(option)}</button>`).join('');
    const quizFeedback = quizChoice === undefined ? '' : `<p class="quiz-feedback">${quizChoice===module.quiz.answer?'Bonne réponse. ':'À revoir. '}${escapeHtml(module.quiz.explain)}</p>`;
    document.getElementById('moduleDetail').innerHTML = `
      <section class="module-hero"><div><p class="eyebrow">${module.week} · MODULE ${String(module.id).padStart(2,'0')}</p><h2>${escapeHtml(module.title)}</h2><p>${escapeHtml(module.intro)}</p><div class="module-meta"><span class="pill">${escapeHtml(module.duration)}</span><span class="pill">Lecture + pratique</span><span class="pill">Cas réel</span></div></div><div class="module-hero-mark">${String(module.id).padStart(2,'0')}</div></section>
      <div class="lesson-layout"><div class="lesson-main">${sectionHtml}
        <article class="case-card"><p class="eyebrow">ÉTUDE DE CAS DOCUMENTÉE</p><h3>${escapeHtml(module.story.title)}</h3><p>${escapeHtml(module.story.body)}</p><a class="case-source" href="${escapeHtml(module.story.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(module.story.sourceLabel)} ↗</a></article>
        <article class="case-card"><p class="eyebrow">TRANSFERT AU CONTEXTE DE L’ASSOCIATION</p><h3>${escapeHtml(module.fieldCase.title)}</h3><p>${escapeHtml(module.fieldCase.body)}</p></article>
        <article class="exercise-card"><p class="eyebrow">EXERCICE PRATIQUE</p><h3>${escapeHtml(module.exercise.title)}</h3><ol>${exerciseSteps}</ol><div class="deliverable"><strong>LIVRABLE À PRODUIRE</strong><span>${escapeHtml(module.deliverable)}</span></div></article>
        <article class="assignment-card"><p class="eyebrow">CARNET D’APPLICATION</p><h3>Votre travail et vos observations</h3><p>Écrivez ici vos réponses, décisions et questions. Ces notes restent dans le navigateur de cet appareil jusqu’à leur exportation ou l’effacement des données.</p><label class="field-label" for="moduleNotes">Notes du module ${module.id}</label><textarea id="moduleNotes" placeholder="Décrivez votre travail, les preuves à réunir, les corrections à faire…">${escapeHtml(note)}</textarea><div class="assignment-actions"><button class="button button-primary button-small" id="saveNotes">Enregistrer les notes</button><button class="button button-outline button-small" id="downloadNotes">Télécharger mes notes</button></div></article>
        <article class="quiz-card"><p class="eyebrow">VÉRIFICATION DES ACQUIS</p><h3>${escapeHtml(module.quiz.q)}</h3>${quizOptions}<div id="quizFeedback">${quizFeedback}</div></article>
      </div><aside class="module-sidebar"><div class="side-card"><h4>À vérifier avant de terminer</h4><div class="checklist">${checklist}</div></div><div class="side-card"><h4>Livrable de la semaine</h4><p>${escapeHtml(module.deliverable)}</p><p>Faites relire le livrable par votre formateur et conservez une version finale.</p></div><div class="side-card"><h4>Règle de confidentialité</h4><p>N’inscrivez aucun nom d’enfant, donnée médicale, détail familial, adresse, photographie identifiable ou information de protection dans ce carnet.</p></div><button class="button ${state.completed.includes(id)?'button-outline':'button-primary'}" id="completeModule">${state.completed.includes(id)?'Marquer comme non terminé':'Valider le module ✓'}</button><button class="button button-outline" id="previousModule">← Module précédent</button>${id<8?'<button class="button button-outline" id="nextModule">Module suivant →</button>':''}</aside></div>`;
    document.querySelectorAll('[data-task]').forEach(input=>input.addEventListener('change',()=>{
      const selected = [...document.querySelectorAll('[data-task]:checked')].map(el=>Number(el.dataset.task)); state.tasks[id]=selected; saveState();
    }));
    document.getElementById('saveNotes').addEventListener('click',()=>{state.notes[id]=document.getElementById('moduleNotes').value;saveState();showToast('Notes enregistrées sur cet appareil.');});
    document.getElementById('downloadNotes').addEventListener('click',()=>downloadText(`ihh-module-${id}-notes.txt`,`MODULE ${id} — ${module.title}\n\n${document.getElementById('moduleNotes').value}`));
    document.querySelectorAll('[data-quiz-option]').forEach(btn=>btn.addEventListener('click',()=>{
      const choice=Number(btn.dataset.quizOption);state.quiz[id]=choice;saveState();
      document.querySelectorAll('[data-quiz-option]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.quizOption)===choice));
      document.getElementById('quizFeedback').innerHTML=`<p class="quiz-feedback">${choice===module.quiz.answer?'Bonne réponse. ':'À revoir. '}${escapeHtml(module.quiz.explain)}</p>`;
    }));
    document.getElementById('completeModule').addEventListener('click',()=>{
      state.completed = state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id].sort((a,b)=>a-b); saveState(); openModule(id); showToast(state.completed.includes(id)?'Module validé. Bravo !':'Validation retirée.');
    });
    document.getElementById('previousModule').addEventListener('click',()=>id>1?openModule(id-1):setView('parcours'));
    const nextBtn=document.getElementById('nextModule'); if(nextBtn) nextBtn.addEventListener('click',()=>openModule(id+1));
    setView('module');
  }
  function downloadText(filename,text){
    const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  }
  function renderTools(){
    document.getElementById('toolGrid').innerHTML=window.TOOLS.map(tool=>`<article class="tool-card"><div class="tool-icon">${tool.icon}</div><h3>${escapeHtml(tool.title)}</h3><p>${escapeHtml(tool.desc)}</p><textarea id="tool-${tool.id}" aria-label="Modèle ${escapeHtml(tool.title)}">${escapeHtml(tool.template)}</textarea><div class="tool-actions"><button class="button button-primary button-small" data-download-tool="${tool.id}">Télécharger</button><button class="button button-outline button-small" data-copy-tool="${tool.id}">Copier</button></div></article>`).join('');
    document.querySelectorAll('[data-download-tool]').forEach(btn=>btn.addEventListener('click',()=>{const tool=window.TOOLS.find(t=>t.id===btn.dataset.downloadTool);downloadText(`modele-${tool.id}.txt`,document.getElementById(`tool-${tool.id}`).value);showToast('Modèle téléchargé.');}));
    document.querySelectorAll('[data-copy-tool]').forEach(btn=>btn.addEventListener('click',async()=>{const text=document.getElementById(`tool-${btn.dataset.copyTool}`).value;try{await navigator.clipboard.writeText(text);showToast('Modèle copié.');}catch(e){showToast('Copie indisponible : sélectionnez le texte pour le copier.');}}));
  }
  function renderResources(){
    document.getElementById('resourceGroups').innerHTML=window.RESOURCES.map(group=>`<section class="resource-group"><h3>${escapeHtml(group.group)}</h3>${group.items.map(item=>`<a class="resource-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(item.title)} ↗</strong><span>${escapeHtml(item.desc)}</span></a>`).join('')}</section>`).join('');
  }
  function renderCapstone(){
    document.getElementById('capstoneChecks').innerHTML=window.CAPSTONE.map((item,index)=>`<label><input type="checkbox" data-capstone="${index}" ${state.capstone.includes(index)?'checked':''}> <span>${escapeHtml(item)}</span></label>`).join('');
    document.querySelectorAll('[data-capstone]').forEach(input=>input.addEventListener('change',()=>{state.capstone=[...document.querySelectorAll('[data-capstone]:checked')].map(el=>Number(el.dataset.capstone));saveState();}));
  }
  function exportAll(){
    const visibleNotes=document.getElementById('moduleNotes');
    if(visibleNotes) state.notes[currentModule]=visibleNotes.value;
    saveState();
    const payload={
      programme:'The Humanitarian Communication Lab',
      association:'Infant Health Heaven',
      apprenante:'Oriane',
      type:'remise-pedagogique',
      exportedAt:new Date().toISOString(),
      notice:'Fichier pédagogique. Ne pas ajouter de données identifiantes ou sensibles concernant des enfants ou familles.',
      progress:state
    };
    downloadText('travaux-oriane-infant-health-heaven.json',JSON.stringify(payload,null,2));
    showToast('Dossier téléchargé. Transmettez-le au formateur par le canal privé convenu.');
  }
  function bind(){
    document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>setView(btn.dataset.view)));
    document.querySelectorAll('[data-action="continue"]').forEach(btn=>btn.addEventListener('click',()=>{const next=window.COURSE.find(module=>!state.completed.includes(module.id))||window.COURSE[7];openModule(next.id);}));
    document.getElementById('menuToggle').addEventListener('click',()=>{const nav=document.getElementById('mainNav');nav.classList.toggle('open');document.getElementById('menuToggle').setAttribute('aria-expanded',String(nav.classList.contains('open')));});
    document.getElementById('exportProgress').addEventListener('click',exportAll);
    document.getElementById('importProgress').addEventListener('click',()=>document.getElementById('importProgressFile').click());
    document.getElementById('importProgressFile').addEventListener('change', async event=>{
      const file=event.target.files && event.target.files[0]; if(!file) return;
      try {
        const data=JSON.parse(await file.text()); const incoming=data.progress || data;
        if(!incoming || !Array.isArray(incoming.completed) || typeof incoming.notes!=='object') throw new Error('Format invalide');
        if(!confirm('Importer cette sauvegarde et remplacer la progression actuelle sur cet appareil ?')) return;
        const clean=emptyState();
        clean.completed=incoming.completed.filter(id=>Number.isInteger(id)&&id>=1&&id<=8);
        clean.notes=incoming.notes && typeof incoming.notes==='object'?incoming.notes:{};
        clean.tasks=incoming.tasks && typeof incoming.tasks==='object'?incoming.tasks:{};
        clean.quiz=incoming.quiz && typeof incoming.quiz==='object'?incoming.quiz:{};
        clean.capstone=Array.isArray(incoming.capstone)?incoming.capstone.filter(i=>Number.isInteger(i)&&i>=0&&i<window.CAPSTONE.length):[];
        Object.keys(state).forEach(key=>delete state[key]); Object.assign(state,clean); saveState(); renderCapstone();
        showToast('Sauvegarde importée.');
      } catch(error) { showToast('Fichier invalide ou illisible.'); } finally { event.target.value=''; }
    });
    document.getElementById('resetProgress').addEventListener('click',()=>{if(confirm('Effacer toute la progression et toutes les notes enregistrées sur cet appareil ? Exportez d’abord une sauvegarde si vous souhaitez conserver votre travail.')){Object.keys(state).forEach(key=>delete state[key]);Object.assign(state,emptyState());saveState();renderCapstone();showToast('Progression réinitialisée.');}});
  }
  function init(){
    bind();renderProgress();renderTools();renderResources();renderCapstone();
    if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./service-worker.js').catch(err=>console.info('Mode hors connexion non activé :',err));
  }
  document.addEventListener('DOMContentLoaded',init);
})();