'use strict';
const fields=[...document.querySelectorAll('#fields > div')];
const msg=document.querySelector('#copy-status');
async function copyText(value,button){
 try {
  if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
  await navigator.clipboard.writeText(value);
 } catch {
  const t=document.createElement('textarea'); t.value=value;t.readOnly=true;t.style.cssText='position:fixed;left:-9999px';
  document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();
  if(!ok){msg.textContent='Copy unavailable. Select the details and copy them manually.';return;}
 }
 const prior=button.dataset.original||button.textContent;button.dataset.original=prior;button.textContent='Copied';
 msg.textContent='Copied to clipboard.';
 clearTimeout(button.copyTimer);button.copyTimer=setTimeout(()=>{button.textContent=prior},1500);
}
for(const row of fields){const b=row.querySelector('button');b.addEventListener('click',()=>copyText(row.querySelector('span').textContent,b));}
const copyAll=document.querySelector('#copy-all');copyAll.addEventListener('click',()=>copyText(fields.map(row=>row.querySelector('dt').textContent+': '+row.querySelector('span').textContent).join('\n'),copyAll));
if(Date.now()>=Date.parse('2026-12-16T00:00:00+05:30'))document.querySelector('#window-status').textContent='Entry window closed';
