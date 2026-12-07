(() => {
  const root = document.getElementById('wc-conference-companion');
  if (!root || !window.WCCC_CONFIG) return;
  const cfg = window.WCCC_CONFIG;
  const state = { records: [], tab: 'overview', busy: false, notice: '', filter: '' };
  const labels = { conference: 'Conferences', session: 'Session notes', contact: 'Contacts', exhibitor: 'Exhibitors', task: 'Follow-ups', idea: 'Ideas' };
  const icons = { conference: '▦', session: '▤', contact: '◎', exhibitor: '▣', task: '✓', idea: '✦' };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = (s) => { if (!s) return ''; const d = new Date(s); return isNaN(d) ? esc(s) : d.toLocaleDateString(); };
  const api = async (url, options={}) => {
    const res = await fetch(url, { credentials:'same-origin', ...options, headers: { 'X-WP-Nonce':cfg.nonce, ...(options.headers||{}) } });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
    return data;
  };
  const all = (kind) => state.records.filter(r => !kind || r.kind === kind);
  const count = (kind) => all(kind).length;
  const confName = (id) => state.records.find(r => String(r.id) === String(id))?.title || 'General';
  const nav = [
    ['overview','Overview','⌂'],['conference','Conferences','▦'],['session','Session notes','▤'],
    ['contact','Contacts','◎'],['exhibitor','Exhibitors','▣'],['task','Follow-ups','✓'],['idea','Ideas','✦'],['export','Export','⇩']
  ];
  function notice() { return state.notice ? '<div class="wccc-notice" role="status">'+esc(state.notice)+'</div>' : ''; }
  function header() {
    return '<header class="wccc-header"><div class="wccc-brand"><span class="wccc-mark">W</span><div><b>WorkersCompensation.com</b><small>CONFERENCE COMPANION</small></div></div><div class="wccc-user">Hello, '+esc(cfg.userName)+'</div></header>';
  }
  function navHtml() {
    return '<nav class="wccc-nav" aria-label="Conference tools">'+nav.map(([id,label,icon])=>'<button data-tab="'+id+'" class="'+(state.tab===id?'active':'')+'"><span>'+icon+'</span>'+label+'</button>').join('')+'</nav>';
  }
  function card(r) {
    const d = r.data || {};
    const detail = d.person ? d.person : (d.speaker || d.company || d.due || d.date || '');
    const image = d.imageUrl ? '<img class="wccc-thumb" src="'+esc(d.imageUrl)+'" alt="Attachment">' : '';
    return '<article class="wccc-record">'+image+'<div class="wccc-record-main"><div class="wccc-record-top"><span class="wccc-pill">'+esc(labels[r.kind] || r.kind)+'</span><time>'+fmt(r.created)+'</time></div><h3>'+esc(r.title)+'</h3>'+(detail?'<p>'+esc(detail)+'</p>':'')+(d.notes?'<p class="wccc-snippet">'+esc(d.notes)+'</p>':'')+(d.email?'<p>'+esc(d.email)+'</p>':'')+(d.status?'<small class="wccc-status">'+esc(d.status)+'</small>':'')+'</div><button class="wccc-delete" data-delete="'+r.id+'" aria-label="Delete '+esc(r.title)+'" title="Delete">×</button></article>';
  }
  function overview() {
    const recent = state.records.slice(0,5);
    return '<section class="wccc-welcome"><div><span class="wccc-eyebrow">YOUR CONFERENCE WORKSPACE</span><h1>Make every conference count.</h1><p>Keep what you learn, who you meet and what happens next — all in one place.</p></div><div class="wccc-welcome-icon">✦</div></section>'+
      '<div class="wccc-stats">'+[['conference','Conferences'],['session','Sessions'],['contact','Contacts'],['exhibitor','Exhibitors'],['task','Follow-ups']].map(([k,l])=>'<div class="wccc-stat"><strong>'+count(k)+'</strong><span>'+l+'</span></div>').join('')+'</div>'+
      '<div class="wccc-section-head"><div><span class="wccc-eyebrow">GET ORGANIZED</span><h2>What would you like to capture?</h2></div></div>'+
      '<div class="wccc-quick">'+[['conference','New conference','Set up your event'],['session','Session notes','Capture takeaways and slides'],['contact','New contact','Remember someone you met'],['exhibitor','Exhibitor visit','Track a booth or vendor'],['task','Follow-up task','Turn a conversation into action'],['idea','Save an idea','Keep a thought for later']].map(([k,t,s])=>'<button class="wccc-quick-card" data-new="'+k+'"><span class="wccc-quick-icon">'+icons[k]+'</span><b>'+t+'</b><small>'+s+'</small><span class="wccc-plus">+</span></button>').join('')+'</div>'+
      '<div class="wccc-section-head"><div><span class="wccc-eyebrow">RECENT ACTIVITY</span><h2>Your latest records</h2></div></div>'+
      (recent.length?'<div class="wccc-records">'+recent.map(card).join('')+'</div>':'<div class="wccc-empty"><b>Your workspace is ready.</b><p>Create your first conference to get started.</p><button class="wccc-button" data-new="conference">Create a conference</button></div>');
  }
  function listPage(kind) {
    const items = all(kind);
    return '<div class="wccc-section-head"><div><span class="wccc-eyebrow">YOUR WORKSPACE</span><h1>'+labels[kind]+'</h1><p class="wccc-subtitle">Your records are private to your account.</p></div><button class="wccc-button" data-new="'+kind+'">+ Add '+(kind==='session'?'session':kind==='contact'?'contact':kind==='exhibitor'?'exhibitor':kind==='task'?'task':kind)+'</button></div>'+
      (items.length?'<div class="wccc-records">'+items.map(card).join('')+'</div>':'<div class="wccc-empty"><b>No '+labels[kind].toLowerCase()+' yet.</b><p>Add your first record and it will be saved to your account.</p><button class="wccc-button" data-new="'+kind+'">Add '+labels[kind].toLowerCase().replace(/s$/,'')+'</button></div>');
  }
  function render() {
    const content = state.tab==='overview'?overview():state.tab==='export'?exportPage():listPage(state.tab);
    root.innerHTML = header()+'<div class="wccc-shell">'+navHtml()+'<main class="wccc-main">'+notice()+content+'</main></div><footer class="wccc-footer">A free professional tool from <b>WorkersCompensation.com</b></footer>';
  }
  function exportPage() {
    return '<div class="wccc-section-head"><div><span class="wccc-eyebrow">TAKE IT WITH YOU</span><h1>Export your conference data</h1><p class="wccc-subtitle">Download a backup of your saved workspace.</p></div></div><div class="wccc-export"><h3>Your records, in one file</h3><p>Export includes conference details, notes, contact details, exhibitor visits and follow-up tasks. Uploaded images remain in your WordPress Media Library.</p><button class="wccc-button" id="wccc-export">Download JSON backup</button></div>';
  }
  function form(kind) {
    const fields = {
      conference:[['title','Conference name','text',true],['venue','Location / venue','text'],['date','Start date','date'],['endDate','End date','date'],['notes','Goals or general notes','textarea']],
      session:[['title','Session title','text',true],['speaker','Speaker / presenter','text'],['date','Date and time','datetime-local'],['conferenceId','Conference','conference'],['notes','Session notes and key takeaways','textarea'],['actionItems','Action items','textarea']],
      contact:[['title','Name','text',true],['person','Job title','text'],['company','Company','text'],['email','Email','email'],['phone','Phone','tel'],['conferenceId','Conference','conference'],['notes','Where you met / conversation notes','textarea'],['followUp','Follow-up needed','checkbox']],
      exhibitor:[['title','Company / exhibitor','text',true],['person','Representative','text'],['booth','Booth number','text'],['conferenceId','Conference','conference'],['products','Products or services discussed','textarea'],['notes','Conversation notes / materials requested','textarea'],['followUp','Follow-up needed','checkbox']],
      task:[['title','Follow-up or action item','text',true],['due','Due date','date'],['related','Related person, company or session','text'],['conferenceId','Conference','conference'],['status','Status','select'],['notes','Details','textarea']],
      idea:[['title','Idea or observation','text',true],['conferenceId','Conference','conference'],['notes','Details','textarea']]
    };
    const config = fields[kind];
    const fieldHtml = config.map(([key,label,type,required])=>{
      let control='';
      if(type==='textarea') control='<textarea name="'+key+'" rows="4" placeholder="Add details…"></textarea>';
      else if(type==='conference') control='<select name="conferenceId"><option value="">General / not linked</option>'+all('conference').map(c=>'<option value="'+c.id+'">'+esc(c.title)+'</option>').join('')+'</select>';
      else if(type==='checkbox') control='<label class="wccc-check"><input type="checkbox" name="'+key+'"> Yes</label>';
      else if(type==='select') control='<select name="'+key+'"><option>Not started</option><option>In progress</option><option>Completed</option></select>';
      else control='<input name="'+key+'" type="'+type+'" '+(required?'required':'')+' />';
      return '<label class="wccc-field"><span>'+label+(required?' *':'')+'</span>'+control+'</label>';
    }).join('');
    return '<div class="wccc-modal-backdrop" data-close><section class="wccc-modal" role="dialog" aria-modal="true" aria-labelledby="wccc-form-title"><div class="wccc-modal-head"><div><span class="wccc-eyebrow">ADD TO YOUR WORKSPACE</span><h2 id="wccc-form-title">New '+(labels[kind]||kind).replace(/s$/,'')+'</h2></div><button type="button" class="wccc-close" data-close aria-label="Close">×</button></div><form id="wccc-record-form" data-kind="'+kind+'">'+fieldHtml+
      (kind==='session'||kind==='contact'||kind==='exhibitor'?'<label class="wccc-field"><span>Attach a photo or document</span><input name="attachment" type="file" accept="image/*,.pdf" capture="environment"><small>For example, a presentation slide or business card. The file is stored in your WordPress account media library.</small></label>':'')+
      '<div class="wccc-form-actions"><button type="button" class="wccc-button wccc-button-light" data-close>Cancel</button><button class="wccc-button" type="submit">Save to my workspace</button></div></form></section></div>';
  }
  async function upload(file) {
    const form = new FormData(); form.append('file',file);
    const item = await api(cfg.mediaRoot,{method:'POST',body:form});
    return { id:item.id, url:item.source_url, name:item.title?.rendered || file.name };
  }
  async function refresh() {
    state.records = await api(cfg.apiRoot);
    state.records.sort((a,b)=>new Date(b.created)-new Date(a.created));
    render();
  }
  function openForm(kind) {
    root.insertAdjacentHTML('beforeend',form(kind));
    const modal=root.querySelector('.wccc-modal-backdrop');
    modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-close]')) modal.remove();});
    const formEl=modal.querySelector('form');
    formEl.addEventListener('submit',async e=>{
      e.preventDefault(); const btn=formEl.querySelector('[type=submit]'); btn.disabled=true; btn.textContent='Saving…';
      try {
        const fd=new FormData(formEl), data={};
        for (const [k,v] of fd.entries()) if(k!=='attachment') data[k]=v;
        data.followUp=formEl.querySelector('[name=followUp]')?.checked||false;
        const file=formEl.querySelector('[name=attachment]')?.files?.[0];
        if(file){ if(file.size>cfg.maxUpload) throw new Error('That file is larger than the WordPress upload limit.'); data.attachment=await upload(file); data.imageUrl=data.attachment.url; }
        const title=String(data.title||'').trim(); delete data.title;
        await api(cfg.apiRoot,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,title,data})});
        modal.remove(); state.notice='Saved to your private workspace.'; await refresh(); setTimeout(()=>{state.notice='';render();},2800);
      } catch(err){ alert(err.message); btn.disabled=false; btn.textContent='Save to my workspace'; }
    });
  }
  root.addEventListener('click',async e=>{
    const tab=e.target.closest('[data-tab]'); if(tab){state.tab=tab.dataset.tab;state.notice='';render();return;}
    const add=e.target.closest('[data-new]'); if(add){openForm(add.dataset.new);return;}
    const del=e.target.closest('[data-delete]'); if(del){if(!confirm('Delete this record? This cannot be undone.'))return;try{await api(cfg.apiRoot+'/'+del.dataset.delete,{method:'DELETE'});state.notice='Record deleted.';await refresh();}catch(err){alert(err.message);}return;}
    if(e.target.id==='wccc-export'){const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),records:state.records},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='conference-companion-backup.json';a.click();URL.revokeObjectURL(a.href);}
  });
  refresh().catch(err=>{root.innerHTML=header()+'<div class="wccc-error">Unable to load your workspace: '+esc(err.message)+'</div>';});
})();
