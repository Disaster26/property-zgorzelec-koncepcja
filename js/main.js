(function(){
var d=document;
// cookies
var c=d.getElementById('ck');
if(c){try{if(!localStorage.getItem('ck'))c.hidden=false}catch(e){c.hidden=false}
d.getElementById('ck-b').onclick=function(){c.hidden=true;try{localStorage.setItem('ck','1')}catch(e){}}}
// menu mobilne
var b=d.querySelector('.burger'),n=d.getElementById('nav');
if(b){b.onclick=function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)}}
// filtr pieter i rodzaju
var box=d.querySelector('[data-lista]');
if(box){
 var cards=box.querySelectorAll('.card'),fp='all',fr='all',cnt=d.getElementById('cnt'),pu=d.getElementById('pusto');
 var run=function(){var k=0;cards.forEach(function(x){var v=(fp=='all'||x.dataset.p==fp)&&(fr=='all'||x.dataset.r==fr);x.hidden=!v;if(v)k++});
  d.querySelectorAll('.filtr [data-p]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.p==fp)});
  d.querySelectorAll('.filtr [data-r]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.r==fr)});
  if(cnt)cnt.textContent=k;if(pu)pu.hidden=k>0;box.scrollLeft=0};
 d.querySelectorAll('.filtr [data-p]').forEach(function(x){x.onclick=function(){fp=x.dataset.p;run()}});
 d.querySelectorAll('.filtr [data-r]').forEach(function(x){x.onclick=function(){fr=x.dataset.r;run()}});
 d.querySelectorAll('.tablica button[data-p]').forEach(function(x){x.onclick=function(){fp=x.dataset.p;run();var l=d.getElementById('lokale');if(l)l.scrollIntoView()}});
 var q=null;try{q=new URLSearchParams(location.search).get('p')}catch(e){}
 if(q!==null&&d.querySelector('.filtr [data-p="'+q+'"]')){fp=q;run()}
}
// karuzela na stronie glownej
var rail=d.getElementById('rail');
if(rail){
 d.querySelectorAll('.rail-nav button').forEach(function(x){x.onclick=function(){rail.scrollBy({left:340*x.dataset.k,behavior:'smooth'})}});
 var down=false,sx=0,sl=0,moved=false;
 rail.addEventListener('mousedown',function(e){down=true;moved=false;sx=e.pageX;sl=rail.scrollLeft});
 window.addEventListener('mousemove',function(e){if(!down)return;var dx=e.pageX-sx;if(Math.abs(dx)>5){moved=true;rail.classList.add('drag')}rail.scrollLeft=sl-dx});
 window.addEventListener('mouseup',function(){down=false;setTimeout(function(){rail.classList.remove('drag')},0)});
 rail.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
 rail.addEventListener('dragstart',function(e){e.preventDefault()});
}
// mapa po kliknieciu
var mb=d.getElementById('mapa-b');
if(mb){mb.onclick=function(){d.getElementById('mapa').innerHTML='<iframe title="Mapa: ul. Armii Krajowej 13, Zgorzelec" src="https://www.google.com/maps?q=51.150147,15.011112&z=17&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'}}
// formularze pokazowe
d.querySelectorAll('form.fm').forEach(function(f){f.onsubmit=function(e){e.preventDefault();f.querySelector('.f-msg').hidden=false}});
// galeria lokalu
var gi=d.getElementById('gimg');
if(gi){
 var th=[].slice.call(d.querySelectorAll('.thumbs button')),cur=0,lb=d.getElementById('lb'),li=lb.querySelector('img'),nr=d.getElementById('gnr');
 var srcs=th.length?th.map(function(x){return x.dataset.src}):[gi.currentSrc||gi.src];
 var show=function(i){cur=(i+srcs.length)%srcs.length;var t=th[cur];if(t){gi.srcset=t.dataset.srcset;gi.src=t.dataset.src;th.forEach(function(x){x.removeAttribute('aria-current')});t.setAttribute('aria-current','true');t.scrollIntoView({block:'nearest',inline:'nearest'})}if(nr)nr.textContent=cur+1;li.src=srcs[cur]};
 th.forEach(function(x,i){x.onclick=function(){show(i)}});
 d.querySelector('.gopen').onclick=function(){li.src=srcs[cur];if(lb.showModal)lb.showModal()};
 lb.querySelector('.lb-x').onclick=function(){lb.close()};
 lb.querySelector('.lb-p').onclick=function(){show(cur-1)};
 lb.querySelector('.lb-n').onclick=function(){show(cur+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
 d.addEventListener('keydown',function(e){if(!lb.open)return;if(e.key=='ArrowLeft')show(cur-1);if(e.key=='ArrowRight')show(cur+1)});
 var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));x0=null});
}
})();
