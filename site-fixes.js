/* SHARY AQAR responsive + iPhone Safari fixes, final logo, share button. */
(function(){
var css='
:root{--sa-yellow:#FFD400;--sa-ink:#191919;--sa-vh:1vh}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth}
*,*::before,*::after{box-sizing:border-box}
html,body{max-width:100%;overflow-x:hidden}
body{min-height:100vh;min-height:calc(var(--sa-vh)*100);min-height:100dvh;padding-bottom:env(safe-area-inset-bottom)}
img,video,canvas,svg{max-width:100%;height:auto}
input,select,textarea,button{font-size:16px!important;-webkit-appearance:none;appearance:none;border-radius:10px}
button,a{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
header,.topbar,.nav{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.sa-logo{height:52px;width:auto;display:block}
.sa-share{position:fixed;inset-inline-end:16px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9999;background:var(--sa-yellow);color:var(--sa-ink);border:2px solid #fff;border-radius:999px;padding:12px 18px;font:800 15px system-ui,-apple-system,Arial;box-shadow:0 10px 26px rgba(0,0,0,.25);cursor:pointer;display:flex;gap:8px;align-items:center;min-height:48px}
.sa-share svg{width:20px;height:20px}
@media(max-width:900px){.grid,.cards,.listings,.properties{grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))!important}h1{font-size:clamp(28px,8vw,44px)!important;line-height:1.15!important}h2{font-size:clamp(22px,6vw,32px)!important}}
@media(max-width:640px){
 body{font-size:16px}.container,main,section{width:100%!important;max-width:100%!important;padding-left:14px!important;padding-right:14px!important}
 .grid,.cards,.listings,.properties,.areas{grid-template-columns:1fr!important;gap:14px!important}
 .row,.filters,.search,.toolbar{flex-direction:column!important;grid-template-columns:1fr!important;align-items:stretch!important}
 table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
 .modal,.dialog,.sheet{width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;max-height:calc(var(--sa-vh)*92)!important;max-height:92dvh!important;overflow:auto;-webkit-overflow-scrolling:touch}
 .sa-logo{height:42px}.sa-share{bottom:calc(76px + env(safe-area-inset-bottom));padding:11px 15px}
 nav{overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap;scrollbar-width:none}nav::-webkit-scrollbar{display:none}
}
@media(max-width:380px){h1{font-size:27px!important}.sa-logo{height:36px}button,.btn,a.btn{min-height:44px}}
@media(hover:none){.card:hover{transform:none!important}}
';
var s=document.createElement('style');s.id='sa-fixes';s.textContent=css;document.head.appendChild(s);
function vh(){document.documentElement.style.setProperty('--sa-vh',(window.innerHeight*0.01)+'px')}
vh();window.addEventListener('resize',vh);window.addEventListener('orientationchange',function(){setTimeout(vh,250)});
function meta(p,v,attr){var m=document.querySelector('meta['+(attr||'property')+'="'+p+'"]');if(!m){m=document.createElement('meta');m.setAttribute(attr||'property',p);document.head.appendChild(m)}m.setAttribute('content',v)}
var base=location.origin+location.pathname.replace(/[^/]*$/,'');
meta('og:title','SHARY AQAR | October & Sheikh Zayed Real Estate');
meta('og:description','Buy and rent in 6th of October & Sheikh Zayed. Open listings, no sign-up gate. WhatsApp 01032926503.');
meta('og:image',base+'og-image.svg');meta('og:type','website');meta('og:url',location.href);
meta('twitter:card','summary_large_image','name');meta('twitter:image',base+'og-image.svg','name');
meta('theme-color','#FFD400','name');meta('apple-mobile-web-app-capable','yes','name');meta('apple-mobile-web-app-status-bar-style','default','name');meta('apple-mobile-web-app-title','SHARY AQAR','name');
[['icon','logo.svg'],['apple-touch-icon','icon-192.png'],['mask-icon','logo.svg']].forEach(function(x){var l=document.querySelector('link[rel="'+x[0]+'"]');if(!l){l=document.createElement('link');l.rel=x[0];document.head.appendChild(l)}l.href=x[1]});
function logo(){
 document.querySelectorAll('header img,.logo img,.brand img,img[alt*="logo" i],img[src*="icon-" i]').forEach(function(img){if(!img.dataset.sa){img.dataset.sa='1';img.src='logo.svg';img.alt='SHARY AQAR';img.classList.add('sa-logo')}});
 var host=document.querySelector('header .logo,header .brand,.logo,.brand');
 if(host&&!host.querySelector('.sa-logo')){var i=document.createElement('img');i.src='logo.svg';i.alt='SHARY AQAR';i.className='sa-logo';host.prepend(i)}
}
function share(){
 if(document.getElementById('saShare'))return;
 var b=document.createElement('button');b.id='saShare';b.className='sa-share';b.type='button';b.setAttribute('aria-label','Share SHARY AQAR');
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>Share</span>';
 b.onclick=async function(){
  var data={title:'SHARY AQAR',text:'SHARY AQAR — October & Sheikh Zayed real estate. Buy/rent, WhatsApp 01032926503',url:location.href};
  try{if(navigator.share){await navigator.share(data);return}throw 0}catch(e){if(e&&e.name==='AbortError')return;
   try{await navigator.clipboard.writeText(data.url);b.querySelector('span').textContent='Link copied';setTimeout(function(){b.querySelector('span').textContent='Share'},2000)}
   catch(_){window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+data.url),'_blank','noopener')}}
 };
 document.body.appendChild(b);
}
function images(){document.querySelectorAll('img').forEach(function(i){i.loading=i.loading||'lazy';i.decoding='async';if(!i.alt)i.alt='SHARY AQAR property'})}
function run(){logo();share();images()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setInterval(function(){logo();images()},3000);
})();

/* Admin RTL mobile overflow fix (iPhone/Android): controls never wider than card */
(function(){var css='
#app,.content,.panel,.card,.login-card,.form-grid,.fg,.search-row,.url-add,.coords,.pw-change,#saUpload{max-width:100%!important;min-width:0!important;box-sizing:border-box!important}
#app,.content{overflow-x:hidden!important}
input,select,textarea{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;margin-inline:0!important}
input[type=checkbox],input[type=radio],input[type=file]{width:auto!important;max-width:100%!important}
select{text-overflow:ellipsis;overflow:hidden;white-space:nowrap;padding-inline-end:28px!important;background-position:left 10px center}
[dir=rtl] select{background-position:left 10px center}
.form-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))!important;gap:12px!important}
.fg{min-width:0!important}.fg.full{grid-column:1/-1!important}
.search-row,.url-add,.coords,.pw-change,.toolbar,.actions{display:flex!important;flex-wrap:wrap!important;gap:10px!important;min-width:0!important}
.search-row>*,.url-add>*,.coords>*,.pw-change>*{flex:1 1 160px!important;min-width:0!important;max-width:100%!important}
.search-row button,.url-add button,.coords button,.pw-change button{flex:0 1 auto!important}
.table-wrap{overflow-x:auto!important;-webkit-overflow-scrolling:touch;max-width:100%!important}
.flat-row{flex-wrap:wrap!important;min-width:0!important}.flat-row>*{min-width:0!important;max-width:100%!important}
.topbar{flex-wrap:wrap!important;gap:8px!important}.tabs{overflow-x:auto!important;-webkit-overflow-scrolling:touch;max-width:100%!important}
.login-wrap{padding:16px!important}.login-card{width:min(400px,calc(100vw - 32px))!important;margin-inline:auto!important}
.uploader,.drop{max-width:100%!important;overflow:hidden!important}.thumbs{display:flex!important;flex-wrap:wrap!important;gap:10px!important}.thumb{max-width:calc(50% - 5px)!important}
#saUpload{margin:12px!important}#saUpload input,#saUpload select,#saUpload textarea{width:100%!important}#saPrev figure{max-width:calc(50% - 6px)!important}#saPrev img{width:100%!important;height:auto!important}
@media(max-width:640px){
 .content{padding:12px!important}.panel,.card{padding:14px!important;border-radius:14px!important}
 .form-grid{grid-template-columns:1fr!important}.fg{grid-column:1/-1!important}
 .search-row,.url-add,.coords,.pw-change{flex-direction:column!important;align-items:stretch!important}
 .search-row>*,.url-add>*,.coords>*,.pw-change>*{flex:1 1 auto!important;width:100%!important}
 .topbar h1,.topbar .title{font-size:20px!important}.btn,button{min-height:44px}
 .thumb{max-width:calc(50% - 5px)!important}
}
@media(max-width:380px){.content{padding:10px!important}.panel,.card{padding:12px!important}#saPrev figure{max-width:100%!important}}
';var s=document.createElement('style');s.id='sa-admin-mobile';s.textContent=css;document.head.appendChild(s);})();

/* Open site (no gate), new WhatsApp, final logo in header, share above overlays */
(function(){
var css='#leadGate,.lead-gate{display:none!important}body{overflow:auto!important}.sa-share{z-index:2147483000!important}header .brand,header .logo{display:flex;align-items:center;gap:10px}.sa-logo{height:48px!important;width:auto!important}@media(max-width:640px){.sa-logo{height:40px!important}}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
function fix(){
 document.querySelectorAll('#leadGate,.lead-gate').forEach(function(g){g.style.display='none';g.setAttribute('aria-hidden','true')});
 document.body.style.overflow='auto';document.documentElement.style.overflow='auto';
 document.querySelectorAll('a[href*="201129847667"],a[href*="01129847667"]').forEach(function(a){a.href=a.href.replace(/201129847667|01129847667/g,'201032926503')});
 document.querySelectorAll('a[href^="tel:"]').forEach(function(a){if(/1129847667/.test(a.href))a.href='tel:+201032926503'});
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=walker.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf('01129847667')>-1)n.nodeValue=n.nodeValue.replace(/01129847667/g,'01032926503')}
 var brand=document.querySelector('header a,header .brand,header .logo,.brand,.logo');
 if(brand&&!document.querySelector('.sa-logo')){var i=document.createElement('img');i.src='logo.svg';i.alt='SHARY AQAR';i.className='sa-logo';brand.prepend(i)}
}
fix();setInterval(fix,1500);
})();
