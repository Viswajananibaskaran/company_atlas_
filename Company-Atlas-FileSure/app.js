'use strict';
const $=id=>document.getElementById(id);
const records=globalThis.COMPANIES;
const search=CompanySearch.createSearch(records);
const pageSize=10;
let page=1, timer;
const query=$('query'), state=$('state'), status=$('status'), sort=$('sort'), results=$('results');
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const fmtDate=date=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
const fmtMoney=value=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(value));
const statusHtml=c=>`<span class="status ${escapeHtml(c.status.toLowerCase().replace(/ /g,'-'))}">${escapeHtml(c.status)}</span>`;
const field=(label,value)=>`<div><span class="meta-label">${escapeHtml(label)}</span><span class="meta-value">${escapeHtml(value)}</span></div>`;
function fillSelect(el,key){for(const val of [...new Set(records.map(r=>r[key]))].sort())el.add(new Option(val,val));}
fillSelect(state,'state');fillSelect(status,'status');
function card({company:c,matched}){
 const initials=c.name.split(' ').slice(0,2).map(v=>v[0]).join('').toUpperCase();
 return `<article class="company-card"><div class="card-top"><div class="company-icon" aria-hidden="true">${escapeHtml(initials)}</div><div class="card-name"><button class="name-button" data-detail="${escapeHtml(c.company_number)}">${escapeHtml(c.name)}</button><div class="cin">${escapeHtml(c.company_number)}</div></div>${statusHtml(c)}</div><div class="metadata">${field('State',c.state)}${field('Incorporated',fmtDate(c.incorporated))}${field('Paid-up capital',fmtMoney(c.paid_up_capital_inr))}</div>${c.old_name?`<div class="former">Formerly <strong>${escapeHtml(c.old_name)}</strong>${matched==='old'?'<span class="match">Former name match</span>':''}</div>`:''}</article>`;
}
function render(){
 const raw=query.value.trim(), tooLong=raw.length>120;
 let list=search(raw,{state:state.value,status:status.value});
 if(sort.value==='az')list.sort((a,b)=>a.company.name.localeCompare(b.company.name));
 if(sort.value==='newest')list.sort((a,b)=>b.company.incorporated.localeCompare(a.company.incorporated)||a.company.name.localeCompare(b.company.name));
 $('clear-query').classList.toggle('hidden',!query.value);
 $('results-heading').textContent=raw?'Search results':'Companies';
 const totalPages=Math.max(1,Math.ceil(list.length/pageSize));
 page=Math.min(page,totalPages);
 const start=(page-1)*pageSize;
 $('result-count').textContent=list.length?`Showing ${start+1}–${Math.min(start+pageSize,list.length)} of ${list.length} companies`:'0 companies found';
 $('active-filters').innerHTML=[['state',state.value],['status',status.value]].filter(([,v])=>v).map(([id,v])=>`<button class="chip" data-remove="${id}" aria-label="Remove ${escapeHtml(v)} filter">${escapeHtml(v)} ×</button>`).join('');
 if(!list.length){
  results.innerHTML=`<div class="empty"><h3>${tooLong?'Search is too long':'No companies found'}</h3><p>${tooLong?'Try a company name or company number under 120 characters.':'Check the spelling, search using fewer words or a former name, or remove your filters.'}</p><button type="button" class="primary" id="reset-all">Clear search and filters</button></div>`;
 }else results.innerHTML=list.slice(start,start+pageSize).map(card).join('');
 const pages=new Set([1,totalPages,page-1,page,page+1].filter(n=>n>=1&&n<=totalPages));
 let phtml=`<button class="page-btn" data-page="${page-1}" ${page===1?'disabled':''}>Previous</button>`,last=0;
 for(const n of [...pages].sort((a,b)=>a-b)){if(last&&n-last>1)phtml+='<span aria-hidden="true">…</span>';phtml+=`<button class="page-btn ${page===n?'current':''}" data-page="${n}" ${page===n?'aria-current="page"':''}>${n}</button>`;last=n;}
 phtml+=`<button class="page-btn" data-page="${page+1}" ${page===totalPages?'disabled':''}>Next</button>`;
 $('pagination').innerHTML=totalPages>1?phtml:'';
}
function update(){clearTimeout(timer);page=1;render();}
query.addEventListener('input',()=>{clearTimeout(timer);page=1;timer=setTimeout(render,130);});
$('search-form').addEventListener('submit',e=>{e.preventDefault();update();});
$('clear-query').addEventListener('click',()=>{query.value='';update();query.focus();});
[state,status,sort].forEach(el=>el.addEventListener('change',update));
$('reset-filters').addEventListener('click',()=>{state.value=status.value='';update();});
document.querySelectorAll('[data-example]').forEach(btn=>btn.addEventListener('click',()=>{query.value=btn.dataset.example;state.value=status.value='';sort.value='relevance';update();query.focus();}));
$('active-filters').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){$(b.dataset.remove).value='';update();}});
$('pagination').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b&&!b.disabled){page=Number(b.dataset.page);render();$('results-heading').scrollIntoView({behavior:'smooth',block:'start'});}});
results.addEventListener('click',e=>{
 const b=e.target.closest('[data-detail]');
 if(b)showDetail(records.find(c=>c.company_number===b.dataset.detail));
 if(e.target.id==='reset-all'){query.value=state.value=status.value='';sort.value='relevance';update();query.focus();}
});
function showDetail(c){
 $('detail-content').innerHTML=`<h2 class="detail-title">${escapeHtml(c.name)}</h2>${statusHtml(c)}<div class="detail-fields">${field('Registered state',c.state)}${field('Incorporation date',fmtDate(c.incorporated))}${field('Paid-up capital',fmtMoney(c.paid_up_capital_inr))}${field('Former name',c.old_name||'Not recorded')}</div><div class="detail-cin">${field('Company number (CIN)',c.company_number)}<button type="button" class="copy-btn" id="copy-cin">Copy CIN</button><span id="copy-status" aria-live="polite"></span></div>`;
 $('copy-cin').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(c.company_number);$('copy-status').textContent=' Copied';}catch{$('copy-status').textContent=' Select the CIN to copy manually.';}});
 $('detail').showModal();
}
$('close-detail').addEventListener('click',()=>$('detail').close());
$('detail').addEventListener('click',e=>{if(e.target===$('detail'))$('detail').close();});
render();
