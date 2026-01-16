export function ringLayout(container, players){
  const N = players.length; const R = container.clientWidth/2 - 70;
  players.forEach((p, i)=>{ const deg=(360/N)*i - 90, rad=deg*Math.PI/180; const x=container.clientWidth/2 + R*Math.cos(rad); const y=container.clientHeight/2 + R*Math.sin(rad); p.style.left=x+'px'; p.style.top=y+'px'; });
}
export function stepper(el, onChange){ const minus=el.querySelector('[data-act="-"]'); const plus=el.querySelector('[data-act="+"]'); const val=el.querySelector('[data-val]'); const read=()=>parseInt(val.textContent||'0',10)||0; const write=n=>{ val.textContent=String(Math.max(0,n)); onChange?.(read()); }; minus.addEventListener('click',()=>write(read()-1)); plus.addEventListener('click',()=>write(read()+1)); }
export function setProgress(bar, current, total){ const p = total>0 ? Math.min(100, Math.max(0, current/total*100)) : 0; bar.style.width = p + '%'; }
