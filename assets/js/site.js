(function(){
var I=window.IMPACT;
if(I){var info=document.getElementById('info');
function sel(k){document.querySelectorAll('.mapbox path,.chip').forEach(function(e){e.classList.toggle('sel',e.dataset.k===k)});
if(I[k])info.innerHTML='<h3 style="margin:0 0 6px">'+I[k][0]+' County</h3>'+I[k][1]}
document.querySelectorAll('.mapbox path.on,.chip').forEach(function(e){e.addEventListener('click',function(){sel(e.dataset.k)})})}
var a=document.getElementById('amts');
if(a)a.addEventListener('click',function(e){if(e.target.tagName=='BUTTON'){[].forEach.call(a.children,function(b){b.classList.remove('sel')});e.target.classList.add('sel');document.getElementById('give').href='mailto:derrickwanjala@coexist.co.ke?subject=Sikiza%20donation%20'+encodeURIComponent(e.target.textContent)}});
var lb=document.getElementById('lb');
if(lb){var im=lb.querySelector('img'),cp=lb.querySelector('p');
document.querySelectorAll('[data-lb]').forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();im.src=t.getAttribute('href');cp.textContent=t.dataset.lb;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
})();
