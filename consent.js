/* Tyozy cookie consent: Google Analytics and Microsoft Clarity load only after Accept. */
(function(){
  var K='tyozy-consent',fi=(document.documentElement.lang||'en').indexOf('fi')===0;
  var T=fi?{t:'Evästeet',p:'Käytämme Google Analyticsia ja Microsoft Clarityä sivuston käytön analysointiin vain suostumuksellasi. Muita kuin välttämättömiä evästeitä ei aseteta ennen valintaasi.',a:'Hyväksy',d:'Hylkää',m:'Lue lisää',s:'Evästeasetukset',u:'tietosuoja/'}:{t:'Cookies',p:'We use Google Analytics and Microsoft Clarity to understand how the site is used, only with your consent. No non-essential cookies are set before you choose.',a:'Accept',d:'Decline',m:'Read more',s:'Cookie settings',u:'privacy/'};
  var me=document.currentScript,base=me?me.src.replace(/consent\.js(\?.*)?$/,''):'';
  function get(){try{return localStorage.getItem(K)}catch(e){return null}}
  function set(v){try{localStorage.setItem(K,v)}catch(e){}}
  function load(){
    if(window.__tz)return;window.__tz=1;
    if(location.protocol!=='file:'){
      var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=G-JJG4L8LD2N';document.head.appendChild(g);
      window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-JJG4L8LD2N');
    }
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script','yfdwgm4zne');
  }
  function bar(){
    if(document.getElementById('ckb'))return;
    var d=document.createElement('div');d.id='ckb';d.setAttribute('role','dialog');d.setAttribute('aria-label',T.t);
    d.innerHTML='<p><b>'+T.t+'</b> '+T.p+' <a href="'+base+(fi?'fi/':'')+T.u+'">'+T.m+'</a></p><div><button type="button" class="btn" id="cka">'+T.a+'</button><button type="button" class="btn o" id="ckd">'+T.d+'</button></div>';
    document.body.appendChild(d);
    document.getElementById('cka').onclick=function(){set('yes');d.remove();load()};
    document.getElementById('ckd').onclick=function(){set('no');d.remove();if(window.__tz)location.reload()};
  }
  function link(){
    var f=document.querySelector('footer p:last-child');if(!f||document.getElementById('ckl'))return;
    var a=document.createElement('a');a.href='#';a.id='ckl';a.textContent=T.s;a.style.marginLeft='12px';
    a.onclick=function(e){e.preventDefault();bar()};f.appendChild(a);
  }
  function init(){link();var v=get();if(v==='yes')load();else if(v!=='no')bar()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* conversion events: only reach analytics if the visitor accepted (gtag/clarity exist only then) */
(function(){
  function ev(n,p){try{if(typeof window.gtag==='function')window.gtag('event',n,p||{});if(typeof window.clarity==='function')window.clarity('event',n)}catch(e){}}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,button');if(!a)return;
    var h=a.getAttribute('href')||'',id=a.id||'';
    if(h.indexOf('tel:')===0)ev('contact_call',{method:'phone'});
    else if(h.indexOf('wa.me')>-1)ev('contact_whatsapp',{method:'whatsapp'});
    else if(h.indexOf('mailto:')===0)ev('contact_email',{method:'email'});
    else if(/(quote|tarjouspyynto)\/(index\.html)?(\?|$)/.test(h))ev('quote_click',{});
    else if(id==='wa'||id==='vwa'){ev('generate_lead',{method:'whatsapp_form'})}
    else if(id==='em'||id==='vem'){ev('generate_lead',{method:'email_form'})}
    else if(h.indexOf('maps.app.goo.gl')>-1)ev('review_click',{});
  },true);
})();
