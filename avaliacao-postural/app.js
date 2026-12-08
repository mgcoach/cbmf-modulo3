{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fc=document.getElementById('flash');
if(fc&&window.FLASH){fc.innerHTML=FLASH.map(([f,b])=>`<div class="card" tabindex="0" role="button" aria-pressed="false"><span class="f">${esc(f)}</span><span class="b">${esc(b)}</span><small>toque para virar</small></div>`).join('');
fc.addEventListener('click',e=>{const c=e.target.closest('.card');if(c){c.classList.toggle('on');c.setAttribute('aria-pressed',c.classList.contains('on'))}});
fc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('.card');if(c){e.preventDefault();c.click()}}});}
const qz=document.getElementById('quiz');
if(qz&&window.QUIZ){let acc=0,done=0;
qz.innerHTML=QUIZ.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${esc(q.p)}</p>${q.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}<div class="ex">${esc(q.e)}</div></div>`).join('')+`<p class="score" id="score"></p>`;
qz.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.closest('.q');if(d.classList.contains('done'))return;
const q=QUIZ[d.dataset.i];const j=+b.dataset.j;d.classList.add('done');d.querySelectorAll('button')[q.c].classList.add('ok');if(j!==q.c)b.classList.add('no');else acc++;done++;
document.getElementById('score').textContent=`Você acertou ${acc} de ${done}${done===QUIZ.length?' — fim do teste':''}`;});}
}
