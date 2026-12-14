/* Pure calculation functions: browser and Node.js share the same implementation. */
(function(root){
'use strict';
const day=s=>Math.round(Date.parse(s+'T00:00:00Z')/86400000);
const iso=n=>new Date(n*86400000).toISOString().slice(0,10);
const key=(dep,drug,lot,exp)=>[dep,drug,lot,exp].join('|');
// Calendar-month subtraction: month-end stays month-end, otherwise clamp the day.
function monthsBefore(date,months){const x=new Date(date+'T00:00:00Z'),last=x.getUTCDate()===new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate();const target=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()-months+1,0));return new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth(),last?target.getUTCDate():Math.min(x.getUTCDate(),target.getUTCDate()))).toISOString().slice(0,10);}
const useUntil=(data,expiry)=>data.policy?monthsBefore(expiry,data.policy.stopMonths):expiry;
const findBy=(data,expiry)=>monthsBefore(expiry,data.policy?.findMonths??3);
function canAssess(data,dep,drug){if(analysisContext?.data===data)return analysisContext.usage.has(dep+'|'+drug);return data.uses.some(u=>u.department===dep&&u.drugId===drug&&u.date>=data.historyStart&&u.date<=data.historyEnd);}
function restricted(data,state){return lots(data,state).filter(l=>useUntil(data,l.expiry)<data.asOf).map(l=>({...l,useUntil:useUntil(data,l.expiry)}));}
let analysisContext=null;
const active=t=>['accepted','in_transit','received'].includes(t.status);
const shipped=t=>['in_transit','received'].includes(t.status);
function layers(data,state){
 const out=data.receipts.filter(r=>r.date<=data.asOf).map(r=>({...r,remaining:r.quantity}));
 function consume(dep,drug,lot,qty,expiry,receiptId){
  for(const r of out.filter(r=>r.department===dep&&r.drugId===drug&&r.lot===lot&&(!expiry||r.expiry===expiry)&&(!receiptId||r.id===receiptId))){const n=Math.min(qty,r.remaining);r.remaining-=n;qty-=n;if(qty<=0)break;}
  if(qty>1e-7)throw Error('在庫が不足しています。台帳を確認してください。');
 }
 for(const u of data.uses.filter(u=>data.inventoryMode!=='snapshot'&&u.date<=data.asOf))consume(u.department,u.drugId,u.lot,u.quantity);
 for(const t of state.transfers){
  if(shipped(t)) for(const a of t.allocations)consume(t.from,t.drugId,t.lot,a.quantity,t.expiry,a.receiptId);
  if(t.status==='received')for(const [i,a] of t.allocations.entries())out.push({id:t.id+'-'+i,date:data.asOf,department:t.to,drugId:t.drugId,lot:t.lot,expiry:t.expiry,quantity:a.quantity,remaining:a.quantity,supplier:a.supplier,unitPrice:a.unitPrice,originReceiptId:a.receiptId,transferId:t.id});
 }
 for(const u of state.actualUses){let q=u.quantity;for(const r of out.filter(r=>r.transferId===u.transferId)){const n=Math.min(q,r.remaining);r.remaining-=n;q-=n;}if(q>1e-7)throw Error('受領数量を超える使用です。');}
 for(const a of data.adjustments){if(a.quantity<0)consume(a.department,a.drugId,a.lot,-a.quantity,a.expiry,a.receiptId);else out.push({...a,id:a.id,remaining:a.quantity});}
 return out;
}
function lots(data,state){if(analysisContext?.data===data&&analysisContext.lots.has(state))return analysisContext.lots.get(state);const map=new Map();for(const r of layers(data,state)){if(!r.remaining)continue;const k=key(r.department,r.drugId,r.lot,r.expiry);if(!map.has(k))map.set(k,{key:k,department:r.department,drugId:r.drugId,lot:r.lot,expiry:r.expiry,quantity:0,value:0,layers:[]});const l=map.get(k);l.quantity+=r.remaining;l.value+=r.remaining*r.unitPrice;l.layers.push(r);}const result=[...map.values()];if(analysisContext?.data===data)analysisContext.lots.set(state,result);return result;}
function demand(data,state,department,drugId,cutoff){
 const n=Math.max(0,day(cutoff)-day(data.asOf)+1);
 const qty=analysisContext?.data===data?(analysisContext.usage.get(department+'|'+drugId)||0):data.uses.filter(u=>u.department===department&&u.drugId===drugId&&u.date>=data.historyStart&&u.date<=data.historyEnd).reduce((s,u)=>s+u.quantity,0);
 // 6 complete months, converted to a 30-day month for an explicit baseline.
 const forecast=qty/6*n/30;
 const confirmed=data.scheduledUses.filter(u=>u.department===department&&u.drugId===drugId&&u.date>=data.asOf&&u.date<=cutoff).reduce((s,u)=>s+u.quantity,0);
 const used=state.actualUses.filter(u=>u.department===department&&u.drugId===drugId).reduce((s,u)=>s+u.quantity,0);
 return {days:n,forecast,confirmed,used,total:Math.max(0,Math.max(forecast,confirmed)-used)};
}
function simulate(data,state,department,drugId,cutoff){
 const stock=lots(data,state).filter(l=>l.department===department&&l.drugId===drugId).map(l=>({...l,remaining:l.quantity,arrival:data.asOf}));
 // Accepted stock is reserved at source and included once as projected supply at destination.
 for(const t of state.transfers.filter(t=>active(t)&&t.drugId===drugId)){
  if(t.from===department&&t.status==='accepted'){const l=stock.find(l=>l.lot===t.lot&&l.expiry===t.expiry);if(l)l.remaining-=t.quantity;}
  if(t.to===department&&['accepted','in_transit'].includes(t.status))stock.push({lot:t.lot,expiry:t.expiry,remaining:t.quantity,arrival:data.asOf,key:'projected-'+t.id});
 }
 for(const r of data.incoming.filter(r=>r.department===department&&r.drugId===drugId&&r.date<=cutoff))stock.push({...r,remaining:r.quantity,arrival:r.date,key:r.id});
 const dm=demand(data,state,department,drugId,cutoff);const daily=dm.days?dm.total/dm.days:0;let shortage=0;
 for(let n=day(data.asOf);n<=day(cutoff);n++){
  const date=iso(n);let need=daily;
  for(const l of stock.filter(l=>l.arrival<=date&&useUntil(data,l.expiry)>=date&&l.remaining>0).sort((a,b)=>a.expiry.localeCompare(b.expiry)||a.key.localeCompare(b.key))){const take=Math.min(need,l.remaining);l.remaining-=take;need-=take;if(need<1e-8)break;}
  shortage+=Math.max(0,need);
 }
 return {stock,shortage,demand:dm};
}
function analyze(data,state){const previous=analysisContext;const usage=new Map();for(const u of data.uses)if(u.date>=data.historyStart&&u.date<=data.historyEnd){const k=u.department+'|'+u.drugId;usage.set(k,(usage.get(k)||0)+u.quantity);}analysisContext={data,usage,lots:new WeakMap()};try{return analyzeCore(data,state);}finally{analysisContext=previous;}}
function analyzeCore(data,state){
 const rows=[];
 for(const l of lots(data,state)){
  const days=day(l.expiry)-day(data.asOf)+1;
  if(data.stocktakeBlocks?.includes(l.department+'|'+l.drugId))continue;
  if(days<1||days>data.nearExpiryDays||useUntil(data,l.expiry)<data.asOf||!canAssess(data,l.department,l.drugId))continue;
  const cutoff=useUntil(data,l.expiry);
  const sim=simulate(data,state,l.department,l.drugId,cutoff);
  const own=sim.stock.find(x=>x.key===l.key);const reserved=state.transfers.filter(t=>t.status==='accepted'&&t.from===l.department&&t.drugId===l.drugId&&t.lot===l.lot&&t.expiry===l.expiry).reduce((s,t)=>s+t.quantity,0);
  const surplus=Math.min(Math.max(0,Math.floor((own?.remaining||0)+1e-7)),Math.max(0,l.quantity-reserved));
  if(!surplus)continue;
  const candidates=data.departments.filter(d=>d.id!==l.department).map(dep=>{
   const target=simulate(data,state,dep.id,l.drugId,cutoff);const current=lots(data,state).filter(x=>x.department===dep.id&&x.drugId===l.drugId).reduce((s,x)=>s+x.quantity,0);
   const incoming=data.incoming.filter(x=>x.department===dep.id&&x.drugId===l.drugId&&x.date<=cutoff).reduce((s,x)=>s+x.quantity,0);
   const supported=!data.stocktakeBlocks?.includes(dep.id+'|'+l.drugId)&&(analysisContext?.usage.get(dep.id+'|'+l.drugId)||0)>0;
   return {department:dep.id,current,incoming,...target.demand,capacity:supported?Math.floor(target.shortage+1e-7):0,supported,assessed:canAssess(data,dep.id,l.drugId)};
  }).sort((a,b)=>b.capacity-a.capacity||a.department.localeCompare(b.department));
  rows.push({...l,useUntil:cutoff,findBy:findBy(data,l.expiry),days,reserved,surplus,demand:sim.demand,candidates,proposals:[],proposed:0});
 }
 // Deterministic global allocation: earlier expiry first, then department/lot key.
 rows.sort((a,b)=>a.expiry.localeCompare(b.expiry)||a.key.localeCompare(b.key));
 const planning=JSON.parse(JSON.stringify(state));let planId=0;
 for(const r of rows){
  let left=r.surplus;
  // Re-simulate after earlier proposals, even when expiry dates differ.
  for(const c of r.candidates){const target=simulate(data,planning,c.department,r.drugId,r.useUntil);const cap=c.supported?Math.max(0,Math.floor(target.shortage+1e-7)):0;const q=Math.min(left,cap);if(q){r.proposals.push({...c,quantity:q});planning.transfers.push({id:'PLAN-'+planId++,sourceKey:r.key,from:r.department,to:c.department,drugId:r.drugId,lot:r.lot,expiry:r.expiry,quantity:q,status:'accepted',allocations:[]});left-=q;}}
  r.proposed=r.surplus-left;r.residual=left;r.case=r.proposed===0?'none':r.residual===0?'full':'partial';
 }
 return rows;
}
function request(data,state,rowKey,to,quantity){
 const row=analyze(data,state).find(r=>r.key===rowKey);const p=row?.proposals.find(p=>p.department===to);
 if(!p||!Number.isInteger(quantity)||quantity<1||quantity>p.quantity)throw Error('最新の提案可能数量を確認してください。');
 if(state.transfers.some(t=>t.sourceKey===rowKey&&t.to===to&&['requested','accepted','in_transit'].includes(t.status)))throw Error('この組合せには進行中の相談があります。');
 const t={id:'T-'+String(state.nextId++).padStart(3,'0'),sourceKey:rowKey,from:row.department,to,drugId:row.drugId,lot:row.lot,expiry:row.expiry,quantity,status:'requested',allocations:[]};
 state.transfers.push(t);state.history.push({transferId:t.id,event:'引取依頼',at:new Date().toISOString(),quantity});return t;
}
function advance(data,state,id){
 const t=state.transfers.find(t=>t.id===id);if(!t)throw Error('相談が見つかりません。');if(useUntil(data,t.expiry)<data.asOf)throw Error('院内使用終了日を過ぎているため移動を進められません。');
 if(t.status==='requested'){
  const r=analyze(data,state).find(r=>r.key===t.sourceKey);const p=r?.proposals.find(p=>p.department===t.to);if(!p||p.quantity<t.quantity)throw Error('他の受入で在庫または需要が変わりました。取消して再相談してください。');
  const reserved=new Map();for(const a of state.transfers.filter(x=>x.status==='accepted').flatMap(x=>x.allocations))reserved.set(a.receiptId,(reserved.get(a.receiptId)||0)+a.quantity);
  let q=t.quantity;for(const l of layers(data,state).filter(l=>l.department===t.from&&l.drugId===t.drugId&&l.lot===t.lot&&l.expiry===t.expiry)){const take=Math.min(q,Math.max(0,l.remaining-(reserved.get(l.id)||0)));if(take){t.allocations.push({receiptId:l.id,quantity:take,supplier:l.supplier,unitPrice:l.unitPrice});q-=take;}if(!q)break;}if(q)throw Error('確保できる在庫が不足しています。');t.status='accepted';
 }else if(t.status==='accepted')t.status='in_transit';else if(t.status==='in_transit')t.status='received';else throw Error('これ以上進められません。');
 state.history.push({transferId:t.id,event:{accepted:'受入確認・数量確保',in_transit:'移動開始',received:'受領確認'}[t.status],at:new Date().toISOString(),quantity:t.quantity});
}
function cancel(state,id){const t=state.transfers.find(t=>t.id===id);if(!t||!['requested','accepted'].includes(t.status))throw Error('取消できるのは移動前だけです。');t.status='cancelled';state.history.push({transferId:id,event:'取消・確保解除',at:new Date().toISOString(),quantity:t.quantity});}
function recordUse(data,state,id,quantity){const t=state.transfers.find(t=>t.id===id);const used=state.actualUses.filter(u=>u.transferId===id).reduce((s,u)=>s+u.quantity,0);if(!t||useUntil(data,t.expiry)<data.asOf||t.status!=='received'||!Number.isInteger(quantity)||quantity<1||quantity>t.quantity-used)throw Error('受領後の未使用数量以内で入力してください。');let left=quantity;const allocations=[];for(const l of layers(data,state).filter(l=>l.transferId===id)){const q=Math.min(left,l.remaining);if(q){allocations.push({receiptId:l.originReceiptId,quantity:q,unitPrice:l.unitPrice,supplier:l.supplier});left-=q;}if(!left)break;}state.actualUses.push({id:'USE-'+state.history.length,transferId:id,date:data.asOf,department:t.to,drugId:t.drugId,lot:t.lot,expiry:t.expiry,quantity,allocations});state.history.push({transferId:id,event:'模擬患者使用',at:new Date().toISOString(),quantity});}
function emptyState(){return {version:1,nextId:1,transfers:[],actualUses:[],history:[]};}
const api={day,key,monthsBefore,useUntil,findBy,canAssess,restricted,layers,lots,demand,simulate,analyze,request,advance,cancel,recordUse,emptyState};if(typeof module!=='undefined')module.exports=api;root.InventoryEngine=api;
})(typeof window!=='undefined'?window:globalThis);
