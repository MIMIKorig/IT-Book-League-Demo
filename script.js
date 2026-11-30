const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

function openModal(id){
  const modal = document.getElementById(id);
  if(!modal) return;
  modal.classList.add('open');
  document.body.style.overflow='hidden';
  const focusable = $('input,button,select', modal);
  if(focusable) setTimeout(()=>focusable.focus(),80);
}
function closeModal(modal){
  modal.classList.remove('open');
  if(!$('.modal-backdrop.open')) document.body.style.overflow='';
}
$$('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openModal(btn.dataset.open)));
$$('[data-close]').forEach(btn=>btn.addEventListener('click',()=>closeModal(btn.closest('.modal-backdrop'))));
$$('.modal-close').forEach(btn=>btn.addEventListener('click',()=>closeModal(btn.closest('.modal-backdrop'))));
$$('.modal-backdrop').forEach(backdrop=>{
  backdrop.addEventListener('click',e=>{if(e.target===backdrop) closeModal(backdrop)});
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') $$('.modal-backdrop.open').forEach(closeModal);
});

const menuToggle=$('#menuToggle'), nav=$('#mainNav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

$('#joinForm').addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const name=String(data.get('name')).trim();
  const format=String(data.get('format'));
  $('#formMessage').textContent=`Спасибо, ${name}! Демо-заявка (${format}) принята только в этом браузере. Реальная регистрация пока не подключена.`;
  e.currentTarget.reset();
});
