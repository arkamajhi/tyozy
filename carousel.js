(function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;document.querySelectorAll('[data-cr]').forEach(function(c){var u=c.querySelector('ul'),L=u.children,n=L.length,d=c.querySelector('.cd2'),i=0,t,B=[];
for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(k+1)+'/'+n);b.onclick=function(){go(k,1)};d.appendChild(b);B.push(b)})(k)}
function mark(){B.forEach(function(b,k){b.setAttribute('aria-current',k==i)})}
function go(k,user){i=(k+n)%n;u.scrollTo({left:L[i].offsetLeft-u.offsetLeft,behavior:rm?'auto':'smooth'});mark();if(user)stop()}
function stop(){clearInterval(t);t=null}
function play(){if(rm||t)return;t=setInterval(function(){go(i+1)},4200)}
c.querySelector('.p').onclick=function(){go(i-1,1)};c.querySelector('.n').onclick=function(){go(i+1,1)};
var q;u.addEventListener('scroll',function(){clearTimeout(q);q=setTimeout(function(){var w=u.clientWidth||1,k=Math.round(u.scrollLeft/w);if(k!=i){i=k;mark()}},80)});
c.addEventListener('mouseenter',stop);c.addEventListener('focusin',stop);c.addEventListener('touchstart',stop,{passive:true});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){e[0].isIntersecting?play():stop()}).observe(c)}else play();mark()})})();
(function(){document.querySelectorAll('.cmp').forEach(function(f){var m=f.getAttribute('data-cmp');if(m=='toggle'){var b=f.querySelectorAll('.cmpb button');function set(v){f.setAttribute('data-v',v);b.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-v')==v)})}b.forEach(function(x){x.onclick=function(){set(x.getAttribute('data-v'))}});f.querySelector('.cmpi').onclick=function(){set(f.getAttribute('data-v')=='1'?'0':'1')}}else{var r=f.querySelector('input'),i=f.querySelector('.cmpi');function u(){i.style.setProperty('--p',r.value+'%')}r.addEventListener('input',u);u()}})})();
