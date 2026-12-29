(function (root) {
  'use strict';
  const normalize = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()
    .replace(/\bp\s+v\s+t\b/g,'private').replace(/\bl\s+t\s+d\b/g,'limited')
    .replace(/\bpvt\b/g,'private').replace(/\bltd\b/g,'limited').replace(/\s+/g,' ');
  const core = name => normalize(name).replace(/\b(private|limited|llp|incorporated)\s*$/g,'').replace(/\b(private|limited|llp|incorporated)\s*$/g,'').trim();
  const compact = value => normalize(value).replace(/ /g,'');
  // Optimal string alignment edit distance; adjacent transpositions count as one.
  function distance(a,b) {
    const d = Array.from({length:a.length+1},(_,i)=>[i]);
    for(let j=0;j<=b.length;j++) d[0][j]=j;
    for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++){
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
    }
    return d[a.length][b.length];
  }
  function matchToken(q,t) {
    if(q===t) return 1;
    if(q.length>=2 && t.startsWith(q)) return .92;
    if(q.length>=4 && t.includes(q)) return .82;
    if(q.length<3 || Math.abs(q.length-t.length)>Math.min(2,Math.floor(q.length/4)+1)) return 0;
    const edits=distance(q,t);
    return edits<= (q.length>=7?2:1) ? .78-.1*(edits-1) : 0;
  }
  function nameScore(q, full, short, tokens) {
    if(!full) return 0;
    if(q===full) return 100;
    if(q===short) return 98;
    if(full.startsWith(q)) return 92;
    if(full.includes(q)) return 87;
    const qt=core(q).split(' ').filter(Boolean);
    if(!qt.length) return 0;
    const scores=qt.map(word=>Math.max(0,...tokens.map(token=>matchToken(word,token))));
    if(scores.every(s=>s>0)) return 55+30*scores.reduce((a,b)=>a+b,0)/scores.length - Math.max(0,tokens.length-qt.length)*1.5;
    const c=compact(q), s=compact(short);
    if(c.length>=4 && Math.abs(c.length-s.length)<=2 && distance(c,s)<=2) return 66;
    return 0;
  }
  function createSearch(rows) {
    const index=rows.map(company=>{
      const name=normalize(company.name), old=normalize(company.old_name), short=core(name), oldShort=core(old);
      return {company,name,old,short,oldShort,tokens:short.split(' '),oldTokens:oldShort.split(' '),number:compact(company.company_number)};
    });
    return function search(raw='',filters={}){
      const q=normalize(raw), number=compact(raw);
      if(String(raw).trim().length>120 || (String(raw).trim() && !q)) return [];
      const numberLike=/\d/.test(q) && !/\s/.test(number) && number.length>=3;
      let matches=[];
      for(const row of index){
        if(filters.state && filters.state!==row.company.state) continue;
        if(filters.status && filters.status!==row.company.status) continue;
        let score=0, matched='all';
        if(q){
          if(number===row.number){score=120;matched='number';}
          else if(number.length>=3 && row.number.includes(number)){score=105;matched='number';}
          else if(numberLike && number.length>=12 && Math.abs(number.length-row.number.length)<=1 && distance(number,row.number)<=1){score=96;matched='number';}
          else {
            const current=nameScore(q,row.name,row.short,row.tokens);
            const previous=nameScore(q,row.old,row.oldShort,row.oldTokens);
            score=Math.max(current,previous?previous-3:0); matched=previous-3>current?'old':'name';
          }
          if(!score) continue;
        }
        matches.push({company:row.company,score,matched});
      }
      matches.sort((a,b)=>b.score-a.score||a.company.name.localeCompare(b.company.name)||a.company.company_number.localeCompare(b.company.company_number));
      return matches;
    };
  }
  const api={normalize,distance,createSearch};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.CompanySearch=api;
})(globalThis);
