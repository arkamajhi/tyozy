(function(){var g=document.querySelector('.rvg');if(!g)return;var bar=document.querySelector('.rf'),st=document.querySelector('.rfs'),cards=[].slice.call(g.querySelectorAll('.rv'));
var rm0=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function hh(){var hd=document.querySelector('header');document.documentElement.style.setProperty('--hh',(hd?hd.offsetHeight:0)+'px')}hh();window.addEventListener('resize',hh);
function apply(f,go){var n=0;cards.forEach(function(c){var ok=f==='all'||c.getAttribute('data-t')===f;c.hidden=!ok;if(ok)n++});
[].forEach.call(bar.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===f?'true':'false')});
st.textContent=st.getAttribute('data-tpl').replace('{n}',n).replace('{t}',st.getAttribute('data-total'));try{history.replaceState(null,'',f==='all'?location.pathname:'#'+f)}catch(e){}
if(go){var wrap=bar.parentNode,hd=document.querySelector('header'),off=(hd?hd.offsetHeight:0)+wrap.offsetHeight+12,first=g.querySelector('.rv:not([hidden])');if(first){var y=first.getBoundingClientRect().top+window.pageYOffset-off;window.scrollTo({top:Math.max(0,y),behavior:rm0?'auto':'smooth'})}}}
bar.hidden=false;bar.addEventListener('click',function(e){var b=e.target.closest('button');if(b)apply(b.getAttribute('data-f'),true)});
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
[].forEach.call(document.querySelectorAll('.rfade'),function(box){var im=box.querySelectorAll('img'),ds=box.querySelectorAll('.rfd button');if(im.length<2)return;var i=0,tm=null,hov=false,vis=false,paused=false,fi=(document.documentElement.lang||'').indexOf('fi')==0,pb=document.createElement('button');pb.type='button';pb.className='rfp';function pl(){pb.setAttribute('aria-label',paused?(fi?'Käynnistä kuvien vaihto':'Play photo slideshow'):(fi?'Pysäytä kuvien vaihto':'Pause photo slideshow'));pb.textContent=paused?'\u25B6':'\u275A\u275A'}pb.onclick=function(){paused=!paused;if(paused)clearTimeout(tm);else start();pl()};pl();box.appendChild(pb);
function show(n){i=(n+im.length)%im.length;[].forEach.call(im,function(x,k){x.classList.toggle('on',k===i)});[].forEach.call(ds,function(d,k){d.setAttribute('aria-current',k===i?'true':'false')})}
function tick(){clearTimeout(tm);if(rm||hov||paused||!vis)return;tm=setTimeout(function(){show(i+1);tick()},5000)}
show(0);
var off=Math.round(Math.random()*5000);
function start(){clearTimeout(tm);if(rm||hov||paused||!vis)return;tm=setTimeout(function(){show(i+1);tick()},5000+(started?0:off));started=true}
var started=false;
var pv=box.querySelector('.rfa.p'),nx=box.querySelector('.rfa.n');pv.addEventListener('click',function(){show(i-1);started=true;start()});nx.addEventListener('click',function(){show(i+1);started=true;start()});
[].forEach.call(ds,function(d,k){d.addEventListener('click',function(){show(k);started=true;start()})});
box.addEventListener('mouseenter',function(){hov=true;clearTimeout(tm)});box.addEventListener('mouseleave',function(){hov=false;start()});
if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;vis?start():clearTimeout(tm)}).observe(box)}else{vis=true;start()}});
var h=(location.hash||'').slice(1);apply(h==='moving'||h==='m'?'m':h==='cleaning'||h==='c'?'c':'all')})();
