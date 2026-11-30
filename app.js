var b=document.querySelector('.ham'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('[data-cta]').forEach(function(a){a.addEventListener('click',function(){if(typeof gtag==='function')gtag('event','cta_click',{cta_id:a.dataset.cta,page_path:location.pathname})})});
