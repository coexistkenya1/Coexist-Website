(function(){const I=window.IMPACT;if(!I)return;const info=document.getElementById('info');
function sel(k){document.querySelectorAll('.mapbox path,.chip').forEach(e=>e.classList.toggle('sel',e.dataset.k===k));
if(I[k])info.innerHTML='<h3 style="margin:0 0 6px">'+I[k][0]+' County</h3>'+I[k][1]}
document.querySelectorAll('.mapbox path.on,.chip').forEach(e=>e.addEventListener('click',()=>sel(e.dataset.k)));
const a=document.getElementById('amts');if(a)a.addEventListener('click',e=>{if(e.target.tagName=='BUTTON'){[...a.children].forEach(b=>b.classList.remove('sel'));e.target.classList.add('sel');document.getElementById('give').href='mailto:derrickwanjala113@gmail.com?subject=Sikiza%20donation%20'+encodeURIComponent(e.target.textContent)}})})();
