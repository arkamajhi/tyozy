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



/*map*/
(function(){
  function init(){[].forEach.call(document.querySelectorAll('.mapph'),function(b){var bt=b.querySelector('button');if(!bt)return;bt.addEventListener('click',function(){
    var i=document.createElement('iframe');i.src=b.getAttribute('data-src');i.title=b.getAttribute('data-title')||'Map';i.loading='lazy';i.referrerPolicy='no-referrer-when-downgrade';i.setAttribute('allowfullscreen','');i.style.cssText='border:0;width:100%;height:100%;display:block';
    b.innerHTML='';b.appendChild(i);b.classList.add('on')})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();







/*lang*/
(function(){
  var K='tyozy-lang',H=document.documentElement,cur=(H.lang||'en').slice(0,2);
  var N={fi:'Suomi',en:'English',sv:'Svenska',et:'Eesti',ru:'Русский',ar:'العربية',hi:'हिन्दी',bn:'বাংলা',zh:'中文',es:'Español'};
  var G={sv:'sv',et:'et',ru:'ru',ar:'ar',hi:'hi',bn:'bn',zh:'zh-CN',es:'es'};
  var M={
   sv:['Den här webbplatsen finns på engelska och finska. Vill du översätta den till svenska med Google Translate? Sidans text skickas då till Google.','Översätt','Nej tack','Visa original','Språk'],
   et:['See sait on inglise ja soome keeles. Kas tõlkida see eesti keelde Google Translate\'iga? Lehe tekst saadetakse Google\'ile.','Tõlgi','Ei, aitäh','Näita originaali','Keel'],
   ru:['Сайт доступен на английском и финском языках. Перевести его на русский с помощью Google Translate? Текст страницы будет отправлен в Google.','Перевести','Нет, спасибо','Показать оригинал','Язык'],
   ar:['الموقع متوفر باللغتين الإنجليزية والفنلندية. هل تريد ترجمته إلى العربية عبر Google Translate؟ سيتم إرسال نص الصفحة إلى Google.','ترجمة','لا، شكرًا','عرض الأصل','اللغة'],
   hi:['यह वेबसाइट अंग्रेज़ी और फ़िनिश में है। क्या आप इसे Google Translate से हिंदी में अनुवाद करना चाहेंगे? पेज का टेक्स्ट Google को भेजा जाएगा।','अनुवाद करें','नहीं, धन्यवाद','मूल दिखाएं','भाषा'],
   bn:['এই ওয়েবসাইটটি ইংরেজি ও ফিনিশ ভাষায় আছে। Google Translate দিয়ে বাংলায় অনুবাদ করতে চান? পৃষ্ঠার লেখা Google-এ পাঠানো হবে।','অনুবাদ করুন','না, ধন্যবাদ','মূল দেখান','ভাষা'],
   zh:['本网站提供英语和芬兰语版本。是否使用 Google 翻译将其翻译成中文？页面文字将发送给 Google。','翻译','不用了','显示原文','语言'],
   es:['Este sitio está en inglés y finés. ¿Quieres traducirlo al español con Google Translate? El texto de la página se enviará a Google.','Traducir','No, gracias','Ver original','Idioma']};
  function get(){try{return localStorage.getItem(K)}catch(e){return null}}
  function set(v){try{localStorage.setItem(K,v)}catch(e){}}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
  function alt(code){var a=document.querySelector('a.lang');return a&&(a.getAttribute('hreflang')||'')===code?a.href:null}
  function cookie(v){var d=location.hostname,x=v?'':';expires=Thu, 01 Jan 1970 00:00:00 GMT';document.cookie='googtrans='+v+x+';path=/';if(d.indexOf('.')>-1){document.cookie='googtrans='+v+x+';path=/;domain='+d;document.cookie='googtrans='+v+x+';path=/;domain=.'+d.replace(/^www\./,'')}}
  var translated=false;
  function loadGT(code){
    if(translated||location.protocol==='file:')return;translated=true;
    var el=document.createElement('div');el.id='gt_el';el.setAttribute('translate','no');el.style.cssText='position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden';document.body.appendChild(el);
    window.tzGT=function(){try{new google.translate.TranslateElement({pageLanguage:cur,includedLanguages:Object.keys(G).map(function(k){return G[k]}).join(','),autoDisplay:false},'gt_el')}catch(e){}};
    var s=document.createElement('script');s.async=true;s.src='https://translate.google.com/translate_a/element.js?cb=tzGT';document.head.appendChild(s);
  }
  function startTranslate(code){set(code);cookie('/'+cur+'/'+G[code]);loadGT(code);showOrig(code)}
  function original(){cookie('');set(cur);location.reload()}
  function bar(){var b=document.getElementById('lgb');if(b)b.remove();b=document.createElement('div');b.id='lgb';b.setAttribute('role','region');b.setAttribute('translate','no');return b}
  function showOffer(code){
    var m=M[code],b=bar();b.lang=code;b.dir=code==='ar'?'rtl':'ltr';
    b.innerHTML='<p></p><div><button type="button" class="btn" data-a="y"></button><button type="button" class="btn o" data-a="n"></button></div>';
    b.querySelector('p').textContent=m[0];b.querySelector('[data-a=y]').textContent=m[1];b.querySelector('[data-a=n]').textContent=m[2];
    b.onclick=function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');if(a==='y'){startTranslate(code)}else if(a==='n'){ss('tyozy-no',code);b.remove()}};
    document.body.insertBefore(b,document.body.firstChild);
  }
  function showOrig(code){
    var m=M[code],b=bar();b.lang=code;b.dir=code==='ar'?'rtl':'ltr';b.className='lgo';
    b.innerHTML='<p>Google Translate &middot; '+N[code]+'</p><div><button type="button" class="btn o"></button></div>';b.querySelector('button').textContent=m[3];
    b.querySelector('button').onclick=original;document.body.insertBefore(b,document.body.firstChild);
  }
  function go(code){/* fi or en */
    set(code);cookie('');var u=cur===code?null:alt(code);if(u)location.href=u;else if(translated||document.getElementById('lgb'))location.reload();
  }
  function picker(){
    var f=document.querySelector('footer .w')||document.querySelector('footer');if(!f||document.getElementById('lgp'))return;
    var p=document.createElement('p');p.id='lgp';p.setAttribute('translate','no');p.appendChild(document.createTextNode((cur==='fi'?'Kieli':'Language')+': '));
    Object.keys(N).forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=N[c];b.lang=c;b.dir=c==='ar'?'rtl':'ltr';b.onclick=function(){if(c==='fi'||c==='en')go(c);else{cookie('');ss('tyozy-no','');startTranslate(c)}};p.appendChild(b)});
    f.appendChild(p);
  }
  function detect(){
    var ls=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
    for(var i=0;i<ls.length;i++){var c=String(ls[i]).toLowerCase().slice(0,2);if(N[c])return c}return 'en'
  }
  function init(){
    picker();
    var st=get(),want=st||detect();
    if(want==='fi'){if(cur==='en'){var u=alt('fi');if(u&&!ss('tyozy-r')){ss('tyozy-r','1');location.replace(u);return}}return}
    if(want==='en'){if(cur==='fi'&&st==='en'){var u2=alt('en');if(u2&&!ss('tyozy-r')){ss('tyozy-r','1');location.replace(u2)}}return}
    if(!G[want])return;
    if(st===want){startTranslate(want);return}
    if(ss('tyozy-no')!==want)showOffer(want);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
