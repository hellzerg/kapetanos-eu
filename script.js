const header=document.getElementById('siteHeader');
const nav=document.getElementById('mainNav');
const toggle=document.getElementById('navToggle');

window.addEventListener('scroll',()=>{
  header.classList.toggle('scrolled',window.scrollY>10);
},{passive:true});

toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',open);
});

nav.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  });
});

document.getElementById('year').textContent=new Date().getFullYear();
