/* Keep IME composition intact: do not redraw a search field until conversion ends. */
(function(root){'use strict';
function normalize(value){return String(value).normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));}
function bind(doc,id,update){const composing=new WeakSet();function commit(event){const input=event.target;if(input.id!==id||composing.has(input)||event.isComposing)return;update(input.value,input.selectionStart,input.selectionEnd);}
 doc.addEventListener('compositionstart',e=>{if(e.target.id===id)composing.add(e.target);});
 doc.addEventListener('compositionend',e=>{if(e.target.id!==id)return;composing.delete(e.target);commit(e);});
 doc.addEventListener('input',commit);
}
const api={normalize,bind};root.WardSearchInput=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
