/* SHARY AQAR responsive + iPhone/Android Safari, admin RTL overflow, final logo, share, OG, open site. */
(function(){
var css=[
':root{--sa-yellow:#FFD400;--sa-ink:#191919;--sa-vh:1vh}',
'html{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth}',
'*,*::before,*::after{box-sizing:border-box}',
'html,body{max-width:100%;overflow-x:hidden}',
'body{min-height:100vh;min-height:calc(var(--sa-vh)*100);min-height:100dvh;padding-bottom:env(safe-area-inset-bottom)}',
'img,video,canvas,svg{max-width:100%;height:auto}',
'input,select,textarea,button{font-size:16px!important;-webkit-appearance:none;appearance:none;border-radius:10px}',
'button,a{-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
'header,.topbar,.nav{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
'.sa-logo{height:48px!important;width:auto!important;display:block}',
'.sa-share{position:fixed;inset-inline-end:16px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483000;background:var(--sa-yellow);color:var(--sa-ink);border:2px solid #fff;border-radius:999px;padding:12px 18px;font:800 15px system-ui,-apple-system,Arial;box-shadow:0 10px 26px rgba(0,0,0,.25);cursor:pointer;display:flex;gap:8px;align-items:center;min-height:48px}',
'.sa-share svg{width:20px;height:20px}',
'#leadGate,.lead-gate{display:none!important}',
'/* Admin RTL mobile overflow: controls never wider than card */',
'#app,.content,.panel,.card,.login-card,.form-grid,.fg,.search-row,.url-add,.coords,.pw-change,#saUpload{max-width:100%!important;min-width:0!important;box-sizing:border-box!important}',
'#app,.content{overflow-x:hidden!important}',
'input,select,textarea{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;margin-inline:0!important}',
'input[type=checkbox],input[type=radio],input[type=file]{width:auto!important;max-width:100%!important}',
'select{text-overflow:ellipsis;overflow:hidden;white-space:nowrap;padding-inline-end:28px!important}',
'.form-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))!important;gap:12px!important}',
'.fg{min-width:0!important}.fg.full{grid-column:1/-1!important}',
'.search-row,.url-add,.coords,.pw-change,.toolbar,.actions{display:flex!important;flex-wrap:wrap!important;gap:10px!important;min-width:0!important}',
'.search-row>*,.url-add>*,.coords>*,.pw-change>*{flex:1 1 160px!important;min-width:0!important;max-width:100%!important}',
'.search-row button,.url-add button,.coords button,.pw-change button{flex:0 1 auto!important}',
'.table-wrap{overflow-x:auto!important;-webkit-overflow-scrolling:touch;max-width:100%!important}',
'.flat-row{flex-wrap:wrap!important;min-width:0!important}.flat-row>*{min-width:0!important;max-width:100%!important}',
'.topbar{flex-wrap:wrap!important;gap:8px!important}.tabs{overflow-x:auto!important;-webkit-overflow-scrolling:touch;max-width:100%!important}',
'.login-wrap{padding:16px!important}.login-card{width:min(400px,calc(100vw - 32px))!important;margin-inline:auto!important}',
'.uploader,.drop{max-width:100%!important;overflow:hidden!important}.thumbs{display:flex!important;flex-wrap:wrap!important;gap:10px!important}.thumb{max-width:calc(50% - 5px)!important}',
'#saUpload{margin:12px!important}#saPrev figure{max-width:calc(50% - 6px)!important}#saPrev img{width:100%!important;height:auto!important}',
'@media(max-width:900px){.grid,.cards,.listings,.properties{grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))!important}h1{font-size:clamp(28px,8vw,44px)!important;line-height:1.15!important}h2{font-size:clamp(22px,6vw,32px)!important}}',
'@media(max-width:640px){body{font-size:16px}.container,main,section{width:100%!important;max-width:100%!important;padding-left:14px!important;padding-right:14px!important}.grid,.cards,.listings,.properties,.areas{grid-template-columns:1fr!important;gap:14px!important}.row,.filters,.search,.toolbar{flex-direction:column!important;grid-template-columns:1fr!important;align-items:stretch!important}table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}.modal,.dialog,.sheet{width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;max-height:calc(var(--sa-vh)*92)!important;max-height:92dvh!important;overflow:auto;-webkit-overflow-scrolling:touch}.sa-logo{height:40px!important}.sa-share{bottom:calc(76px + env(safe-area-inset-bottom));padding:11px 15px}nav{overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap;scrollbar-width:none}nav::-webkit-scrollbar{display:none}.content{padding:12px!important}.panel,.card{padding:14px!important;border-radius:14px!important}.form-grid{grid-template-columns:1fr!important}.fg{grid-column:1/-1!important}.search-row,.url-add,.coords,.pw-change{flex-direction:column!important;align-items:stretch!important}.search-row>*,.url-add>*,.coords>*,.pw-change>*{flex:1 1 auto!important;width:100%!important}.btn,button{min-height:44px}}',
'@media(max-width:380px){h1{font-size:27px!important}.sa-logo{height:36px!important}button,.btn,a.btn{min-height:44px}.content{padding:10px!important}.panel,.card{padding:12px!important}#saPrev figure{max-width:100%!important}}',
'@media(hover:none){.card:hover{transform:none!important}}'
].join('\n');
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
[['icon','sharyaqar-logo-transparent.png'],['apple-touch-icon','icon-192.png'],['mask-icon','sharyaqar-logo-transparent.png']].forEach(function(x){var l=document.querySelector('link[rel="'+x[0]+'"]');if(!l){l=document.createElement('link');l.rel=x[0];document.head.appendChild(l)}l.href=x[1]});
function fix(){
 document.querySelectorAll('dialog').forEach(function(d){if(/تسجيل الدخول بجوجل|أهلًا بيك/.test(d.textContent||'')){try{d.close()}catch(e){}d.style.display='none'}});
 document.querySelectorAll('#leadGate,.lead-gate').forEach(function(g){g.style.display='none'});
 if(document.body){document.body.style.overflow='auto'}
 document.querySelectorAll('a').forEach(function(a){if(a.href&&/201129847667|01129847667/.test(a.href))a.href=a.href.replace(/201129847667/g,'201032926503').replace(/01129847667/g,'01032926503')});
 if(document.body){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf('01129847667')>-1)n.nodeValue=n.nodeValue.replace(/01129847667/g,'01032926503')}}
 var brand=document.querySelector('header a,header .brand,header .logo,.brand,.logo');
 if(brand&&!document.querySelector('.sa-logo')){var i=document.createElement('img');i.src='sharyaqar-logo-transparent.png';i.alt='SHARY AQAR';i.className='sa-logo';brand.prepend(i)}
 document.querySelectorAll('img').forEach(function(i){i.loading=i.loading||'lazy';i.decoding='async'});
}
function share(){
 if(document.getElementById('saShare')||!document.body)return;
 var b=document.createElement('button');b.id='saShare';b.className='sa-share';b.type='button';b.setAttribute('aria-label','Share SHARY AQAR');
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>Share</span>';
 b.onclick=function(){
  var data={title:'SHARY AQAR',text:'SHARY AQAR - October & Sheikh Zayed real estate. Buy/rent, WhatsApp 01032926503',url:location.href};
  if(navigator.share){navigator.share(data).catch(function(){});return}
  if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){b.querySelector('span').textContent='Link copied';setTimeout(function(){b.querySelector('span').textContent='Share'},2000)});return}
  window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+data.url),'_blank','noopener');
 };
 document.body.appendChild(b);
}
function run(){fix();share()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setInterval(run,2000);
})();

/* Final logo professionally everywhere; share inline in header/footer, never floating */
(function(){
var css=[
'.sa-share{position:static!important;inset:auto!important;bottom:auto!important;box-shadow:none!important;padding:9px 14px!important;min-height:42px!important;font-size:14px!important;flex:0 0 auto}',
'header .sa-share{margin-inline-start:8px}',
'.sa-logo{height:48px!important;width:auto!important;max-width:170px;object-fit:contain;background:#fff;border-radius:12px;padding:2px}',
'footer .sa-logo{height:56px!important;margin-bottom:12px}',
'.login-card .sa-logo{height:64px!important;margin:0 auto 14px}',
'.sa-brand-old{display:none!important}',
'@media(max-width:640px){.sa-logo{height:40px!important;max-width:140px}header .sa-share{padding:8px 11px!important}.sa-share span{display:none}}'
].join('\n');
var s=document.createElement('style');s.id='sa-logo-share';s.textContent=css;document.head.appendChild(s);
function makeLogo(cls){var i=document.createElement('img');i.src='sharyaqar-logo-transparent.png';i.alt='SHARY AQAR';i.className='sa-logo '+(cls||'');i.loading='eager';i.decoding='async';return i}
function place(){
 var b=document.getElementById('saShare');
 var header=document.querySelector('header,.topbar');
 if(b&&header&&b.parentNode!==header){header.appendChild(b)}
 else if(b&&!header&&b.parentNode===document.body){var f=document.querySelector('footer');if(f)f.appendChild(b);else b.remove()}
 var brand=document.querySelector('header a,header .brand,header .logo,.brand,.logo');
 if(brand&&!brand.querySelector('.sa-logo'))brand.prepend(makeLogo());
 if(brand){brand.querySelectorAll('svg,.brand-icon,.logo-icon').forEach(function(el){el.classList.add('sa-brand-old')})}
 var footer=document.querySelector('footer');
 if(footer&&!footer.querySelector('.sa-logo'))footer.prepend(makeLogo());
 var login=document.querySelector('.login-card');
 if(login&&!login.querySelector('.sa-logo'))login.prepend(makeLogo());
 document.querySelectorAll('img[src*="icon-"],img[alt*="logo" i]').forEach(function(img){if(!img.classList.contains('sa-logo')){img.src='sharyaqar-logo-transparent.png';img.alt='SHARY AQAR';img.classList.add('sa-logo')}});
}
place();setInterval(place,1500);
})();

/* v4: logo only in brand, share inline in header actions, no floating */
(function(){var css=['header .brand-mark,header .brand-text,footer .brand-mark,footer .brand-text{display:none!important}','header .brand,footer .brand{display:inline-flex!important;align-items:center!important;gap:10px!important;text-decoration:none!important}','header .sa-logo{height:46px!important;max-width:170px!important;object-fit:contain!important;background:#fff!important;border-radius:10px!important;padding:3px 6px!important}','footer .sa-logo{height:54px!important;max-width:190px!important;object-fit:contain!important;background:#fff!important;border-radius:10px!important;padding:3px 6px!important}','.header-actions{display:inline-flex!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important}','header nav a,.main-nav a{white-space:nowrap!important}','.sa-share{position:static!important;inset:auto!important;bottom:auto!important;box-shadow:none!important;z-index:auto!important;margin-inline-start:8px!important}','@media(max-width:640px){header .sa-logo{height:38px!important;max-width:132px!important}.sa-share{padding:8px 10px!important}.sa-share span{display:none!important}}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v4';s.textContent=css;document.head.appendChild(s);function place(){var b=document.getElementById('saShare');var host=document.querySelector('.header-actions')||document.querySelector('header,.topbar');if(b&&host&&b.parentNode!==host)host.appendChild(b);document.querySelectorAll('header .brand,footer .brand').forEach(function(br){if(!br.querySelector('.sa-logo')){var i=document.createElement('img');i.src='sharyaqar-logo-transparent.png';i.alt='SHARY AQAR';i.className='sa-logo';br.prepend(i);}});}place();setInterval(place,1200);})();
/* v5: no duplicate old icons beside final logo */
(function(){var css=['.login-card .brand-mark,.login-card .login-icon,.login-card .logo-icon,header .brand-mark,footer .brand-mark{display:none!important}','.login-card .sa-logo{display:block!important;margin:0 auto 10px!important;height:64px!important;max-width:220px!important;object-fit:contain!important;background:#fff!important;border-radius:12px!important;padding:4px 8px!important}','header .brand>*:not(.sa-logo),footer .brand>*:not(.sa-logo){display:none!important}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v5';s.textContent=css;document.head.appendChild(s);})();
/* v6: share stays inline in header actions; one logo per header/footer */
(function(){function fix(){var b=document.getElementById('saShare');var host=document.querySelector('.header-actions');if(b&&host&&b.parentNode!==host)host.appendChild(b);['header','footer'].forEach(function(sel){var root=document.querySelector(sel);if(!root)return;var logos=root.querySelectorAll('.sa-logo');logos.forEach(function(l,i){if(i>0)l.remove();});});}fix();setInterval(fix,200);})();
/* v7: mobile header/banner overlap fix, iPhone/Android */
(function(){var css=[
'footer img.sa-logo+img.sa-logo,header img.sa-logo+img.sa-logo{display:none!important}',
'@media(max-width:900px){html,body{overflow-x:hidden!important;max-width:100%!important}body{padding-top:0!important}header,.site-header,.topbar{position:sticky!important;top:0!important;left:0!important;right:0!important;width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;z-index:1000!important;background:rgba(10,35,55,.98)!important;padding:0!important;margin:0!important}header>*,.site-header>*,.topbar>*{max-width:100%!important;box-sizing:border-box!important}header .container,header .header-inner,.site-header .container,.topbar .container{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important;width:100%!important;max-width:100%!important;padding:8px 12px!important;margin:0 auto!important}header .brand{order:1!important;flex:0 1 auto!important;min-width:0!important}header .sa-logo{height:38px!important;max-width:124px!important}.header-actions{order:2!important;margin-inline-start:auto!important;display:inline-flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important;min-width:0!important}.header-actions a,.header-actions button,header .sa-share{min-height:40px!important;padding:8px 10px!important;font-size:13px!important;white-space:nowrap!important;flex:0 1 auto!important;min-width:0!important}.header-actions button{max-width:42vw!important;overflow:hidden!important;text-overflow:ellipsis!important}header nav,.main-nav{order:3!important;flex:1 1 100%!important;width:100%!important;max-width:100%!important;display:flex!important;flex-wrap:nowrap!important;gap:4px!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;padding:2px 0 4px!important;margin:0!important}header nav::-webkit-scrollbar,.main-nav::-webkit-scrollbar{display:none!important}header nav a,.main-nav a{flex:0 0 auto!important;padding:8px 11px!important;font-size:14px!important;white-space:nowrap!important}.hero,.banner,.page-hero,section.hero{position:relative!important;min-height:0!important;height:auto!important;padding:30px 16px 26px!important;margin-top:0!important;background-position:center!important;overflow:hidden!important}.hero .container,.hero-content,.banner .container,.page-hero .container{width:100%!important;max-width:100%!important;padding-inline:0!important;margin:0 auto!important;box-sizing:border-box!important}.hero h1,.banner h1,.page-hero h1{font-size:clamp(30px,9vw,44px)!important;line-height:1.18!important;margin:10px 0!important;max-width:100%!important;overflow-wrap:break-word!important}.hero p,.banner p,.page-hero p{font-size:15px!important;line-height:1.75!important;max-width:100%!important}.hero .badge,.hero .pill,.eyebrow{position:static!important;display:inline-flex!important;max-width:100%!important;white-space:normal!important;margin:0 0 8px!important}.hero form,.search-card,.hero-search,.search-bar,.filter-card{width:100%!important;max-width:100%!important;margin:20px 0 0!important;padding:14px!important;display:grid!important;grid-template-columns:1fr!important;gap:10px!important;box-sizing:border-box!important}.hero form>*,.search-card>*,.hero-search>*,.search-bar>*{width:100%!important;max-width:100%!important;min-width:0!important}.hero input,.hero select,.hero button,.search-card input,.search-card select,.search-card button{width:100%!important;max-width:100%!important;min-height:48px!important}.hero .stats,.stats{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;width:100%!important;max-width:100%!important;margin-top:22px!important}.stats>*{min-width:0!important;text-align:center!important}section .container,main .container,footer .container{width:100%!important;max-width:100%!important;padding-inline:16px!important;box-sizing:border-box!important}img,video,iframe,table{max-width:100%!important}.leaflet-container{max-width:100%!important;height:320px!important;z-index:0!important}.modal,.dialog,[role=dialog]{max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 24px)!important;overflow:auto!important;margin:12px auto!important;box-sizing:border-box!important}.announcement,.top-banner,.alert-bar{position:static!important;width:100%!important;max-width:100%!important;padding:10px 14px!important;box-sizing:border-box!important;text-align:center!important}.whatsapp-float,.wa-float,.back-to-top{width:52px!important;height:52px!important;bottom:calc(16px + env(safe-area-inset-bottom))!important;z-index:900!important}footer .grid,footer .footer-grid{grid-template-columns:1fr!important;gap:18px!important}}',
'@media(max-width:480px){header .sa-logo{height:34px!important;max-width:104px!important}header .container,header .header-inner{padding:7px 10px!important;gap:6px!important}.header-actions{gap:5px!important}.header-actions a{font-size:0!important;padding:8px!important}.header-actions a svg{width:20px!important;height:20px!important}.header-actions button{font-size:12px!important;padding:7px 8px!important;max-width:36vw!important}header .sa-share{padding:8px!important}.hero,.banner,.page-hero{padding:24px 14px 22px!important}.hero h1{font-size:clamp(28px,9.5vw,38px)!important}}',
'@media(max-width:360px){header .sa-logo{max-width:88px!important;height:32px!important}.header-actions button{max-width:32vw!important;font-size:11px!important}header nav a{padding:7px 9px!important;font-size:13px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v7';s.textContent=css;document.head.appendChild(s);var m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m);}m.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');})();
/* v8: admin sticky topbar/banner/tabs never overlap on mobile */
(function(){var css=[
'.login-card .login-mark,.topbar .tm{display:none!important}',
'@media(max-width:900px){.topbar{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important;padding:10px 12px!important;height:auto!important;min-height:0!important}.topbar-brand,.topbar-actions{flex-wrap:wrap!important;min-width:0!important;max-width:100%!important}.topbar-actions{margin-inline-start:auto!important}.banner{position:static!important;top:auto!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important}.tabs{position:static!important;top:auto!important;display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch!important;max-width:100%!important}.tabs>*{flex:0 0 auto!important;white-space:nowrap!important}.content{padding:14px 12px calc(28px + env(safe-area-inset-bottom))!important}.panel{padding:16px 14px!important;border-radius:16px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v8';s.textContent=css;document.head.appendChild(s);})();
/* v9: exact site-header/drawer/hero/bottom-bar overlap fix */
(function(){var css=[
'@media(max-width:979px){.site-header{position:sticky!important;top:0!important}.header-inner{height:auto!important;min-height:58px!important;flex-wrap:wrap!important;gap:8px!important;padding-block:7px!important}.wrap{width:calc(100% - 1.6rem)!important;max-width:100%!important;box-sizing:border-box!important}#mainNav,.site-header .nav{position:absolute!important;top:100%!important;left:0!important;right:0!important;inset-inline:0!important;width:100%!important;max-width:100%!important;max-height:calc(100dvh - 72px)!important;overflow-y:auto!important;overflow-x:hidden!important;flex-direction:column!important;align-items:stretch!important;z-index:1001!important}#mainNav:not(.open),.site-header .nav:not(.open){visibility:hidden!important;opacity:0!important;pointer-events:none!important;transform:translateY(-12px)!important}#mainNav.open,.site-header .nav.open{visibility:visible!important;opacity:1!important;pointer-events:auto!important;transform:none!important}.page-hero{padding:2rem 0 2.2rem!important}.hero{min-height:0!important;padding-top:26px!important}.toast{top:calc(env(safe-area-inset-top) + 66px)!important;max-width:calc(100vw - 24px)!important}}',
'@media(max-width:760px){.wa-float{bottom:calc(5.4rem + env(safe-area-inset-bottom))!important;inset-inline-start:14px!important}.mobile-bar,.bottom-nav,.sticky-cta,.bottom-bar{position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:950!important;padding-bottom:env(safe-area-inset-bottom)!important;max-width:100%!important}.header-chip{max-width:34vw!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}.header-cta span{display:none!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v9';s.textContent=css;document.head.appendChild(s);})();
/* v10: admin upload panel never wider than card on mobile */
(function(){var css=[
'#saUpload{width:calc(100% - 24px)!important;max-width:1100px!important;margin:16px auto calc(24px + env(safe-area-inset-bottom))!important;box-sizing:border-box!important;overflow:hidden!important}',
'#saUpload *,#saUpload *::before,#saUpload *::after{box-sizing:border-box!important;min-width:0!important;max-width:100%!important}',
'#saUpload label{display:block!important;width:100%!important;max-width:100%!important}',
'#saUpload input,#saUpload select,#saUpload textarea{display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;margin-inline:0!important;font-size:16px!important}',
'#saUpload select{text-overflow:ellipsis!important;overflow:hidden!important;white-space:nowrap!important}',
'#saUpload input[type=file]{width:100%!important;max-width:100%!important;overflow:hidden!important;padding:10px!important}',
'#saUpload input[type=file]::file-selector-button{max-width:55%!important;margin-inline-end:10px!important;padding:9px 12px!important}',
'#saUpload .uploader,#saUpload .drop,#saUpload .actions,#saUpload .toolbar{display:flex!important;flex-wrap:wrap!important;gap:10px!important;width:100%!important;max-width:100%!important}',
'#saUpload button{flex:1 1 170px!important;max-width:100%!important;min-height:48px!important;white-space:normal!important}',
'#saUpload textarea{resize:vertical!important;overflow-wrap:anywhere!important;word-break:break-word!important}',
'#saUpload img,#saPrev img{max-width:100%!important;height:auto!important}#saPrev{display:flex!important;flex-wrap:wrap!important;gap:10px!important;max-width:100%!important}#saPrev figure{flex:1 1 140px!important;max-width:100%!important;margin:0!important}',
'@media(max-width:640px){#saUpload{width:calc(100% - 16px)!important;margin:12px auto calc(20px + env(safe-area-inset-bottom))!important;padding:14px!important;border-radius:16px!important}#saUpload h2{font-size:21px!important;line-height:1.3!important;overflow-wrap:break-word!important}#saUpload p{font-size:14px!important;line-height:1.65!important;overflow-wrap:break-word!important}#saUpload button{flex:1 1 100%!important;width:100%!important}#saUpload input[type=file]::file-selector-button{max-width:48%!important}.content,.panel{width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow-x:hidden!important}}',
'@media(max-width:380px){#saUpload{width:calc(100% - 12px)!important;padding:12px!important}#saUpload input,#saUpload select,#saUpload textarea{padding-inline:10px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v10';s.textContent=css;document.head.appendChild(s);})();
/* v11: upload panel professional colors + working default destination */
(function(){var css=[
'#saUpload{background:#fff!important;color:#16232f!important;border:1px solid #e6dfd2!important;border-top:5px solid #FFD400!important;border-radius:18px!important;box-shadow:0 10px 28px rgba(10,42,74,.10)!important;padding:20px!important}',
'#saUpload h2{color:#0a2a4a!important;margin:0 0 8px!important}#saUpload p{color:#6b7a89!important;margin:0 0 14px!important}',
'#saUpload label{color:#0a2a4a!important;font-weight:700!important;margin:12px 0 6px!important}',
'#saUpload input,#saUpload select,#saUpload textarea{background:#fff!important;color:#16232f!important;border:1.5px solid #d8dee6!important;border-radius:12px!important;padding:12px 14px!important;min-height:48px!important}',
'#saUpload input:focus,#saUpload select:focus,#saUpload textarea:focus{outline:3px solid rgba(255,212,0,.45)!important;border-color:#c8a24a!important}',
'#saUpload input[type=file]{background:#f7f3e8!important;border-style:dashed!important}',
'#saUpload input[type=file]::file-selector-button{background:#0a2a4a!important;color:#fff!important;border:0!important;border-radius:10px!important;font-weight:700!important;cursor:pointer!important}',
'#saGo{background:#FFD400!important;color:#191919!important;border:2px solid #0a2a4a!important;border-radius:12px!important;font-weight:800!important;cursor:pointer!important}',
'#saEasy{background:#fff!important;color:#0a2a4a!important;border:2px solid #0a2a4a!important;border-radius:12px!important;font-weight:800!important;cursor:pointer!important}',
'#saUrls{font-size:13px!important;direction:ltr!important;text-align:left!important;background:#fbfaf7!important}',
'#saMsg{margin-top:12px!important;padding:10px 12px!important;border-radius:10px!important;background:#f7f3e8!important;color:#0a2a4a!important;overflow-wrap:anywhere!important}',
'#saPrev figure{background:#fff!important;border:1px solid #e6dfd2!important;border-radius:12px!important;padding:8px!important}#saPrev figcaption{color:#6b7a89!important;font-size:12px!important;overflow-wrap:anywhere!important}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v11';s.textContent=css;document.head.appendChild(s);function fix(){var d=document.getElementById('saDest');if(d){var o=d.querySelector('option[value=storage]');if(o)o.textContent='Firebase Storage (needs Blaze plan)';if(d.value==='storage'&&!d.dataset.saUserPicked){d.value='firestore';d.dispatchEvent(new Event('change',{bubbles:true}));}if(!d.dataset.saBound){d.dataset.saBound='1';d.addEventListener('change',function(){d.dataset.saUserPicked='1';});}}var f=document.getElementById('saFiles');if(f){f.setAttribute('accept','image/*');f.setAttribute('multiple','');}var g=document.getElementById('saGo');if(g)g.type='button';var e=document.getElementById('saEasy');if(e)e.type='button';}fix();setInterval(fix,1000);})();
/* v12: unified SHARY AQAR colors site-wide, header + share icon */
(function(){var css=[
':root{--sa-navy:#0a2a4a;--sa-gold:#FFD400;--sa-cream:#f7f3e8;--sa-ink:#16232f;--sa-muted:#6b7a89;--sa-line:#e6dfd2}',
'body{background:#fbfaf7!important;color:var(--sa-ink)!important}',
'header,.site-header,.topbar{background:rgba(10,42,74,.97)!important;color:#fff!important;border-bottom:3px solid var(--sa-gold)!important;box-shadow:0 6px 22px rgba(10,42,74,.22)!important}',
'header .sa-logo,.topbar .sa-logo{background:#fff!important;border-radius:12px!important;padding:4px 8px!important}',
'header nav a,.main-nav a{color:#fff!important;border-radius:999px!important;padding:9px 14px!important}header nav a:hover,.main-nav a:hover,header nav a.active,.main-nav a.active{background:rgba(255,212,0,.18)!important;color:var(--sa-gold)!important}',
'.header-actions{align-items:center!important;gap:8px!important}',
'.header-chip,.header-actions .chip{background:rgba(255,255,255,.12)!important;color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;border-radius:999px!important}',
'.header-cta,.header-actions a[href*=wa\.me],.header-actions a[href*=whatsapp]{background:var(--sa-gold)!important;color:#191919!important;border:2px solid #fff!important;border-radius:999px!important;font-weight:800!important}',
'.sa-share{width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;margin:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;background:var(--sa-gold)!important;color:var(--sa-navy)!important;border:2px solid #fff!important;border-radius:999px!important;box-shadow:0 4px 14px rgba(0,0,0,.22)!important;position:static!important;flex:0 0 44px!important}',
'.sa-share span{display:none!important}.sa-share svg{width:20px!important;height:20px!important;display:block!important;color:var(--sa-navy)!important;stroke:currentColor!important;fill:none!important}',
'.hero .eyebrow,.hero .badge,.eyebrow{color:var(--sa-gold)!important;border-color:rgba(255,212,0,.65)!important}.hero h1 span,.hero .accent{color:var(--sa-gold)!important}',
'button,.btn,.button{border-radius:12px!important}.btn-primary,.primary,button[type=submit],.search-card button,.hero form button{background:var(--sa-gold)!important;color:#191919!important;border:2px solid var(--sa-navy)!important;font-weight:800!important}',
'.btn-secondary,.btn-outline{background:#fff!important;color:var(--sa-navy)!important;border:2px solid var(--sa-navy)!important;font-weight:800!important}',
'h1,h2,h3{color:var(--sa-navy)!important}.hero h1,.hero h2,.hero h3{color:#fff!important}.hero h1 span{color:var(--sa-gold)!important}',
'.card,.property-card,article.card,.panel,.stat-card{background:#fff!important;border:1px solid var(--sa-line)!important;border-radius:18px!important;box-shadow:0 8px 24px rgba(10,42,74,.07)!important}',
'.price,.stat-num,.stats strong{color:var(--sa-navy)!important}.badge,.tag,.chip-label{background:var(--sa-cream)!important;color:var(--sa-navy)!important;border:1px solid var(--sa-line)!important}',
'input,select,textarea{background:#fff!important;color:var(--sa-ink)!important;border:1.5px solid #d8dee6!important;border-radius:12px!important}input:focus,select:focus,textarea:focus{outline:3px solid rgba(255,212,0,.45)!important;border-color:#c8a24a!important}',
'footer{background:var(--sa-navy)!important;color:#fff!important;border-top:4px solid var(--sa-gold)!important}footer a{color:#fff!important}footer a:hover{color:var(--sa-gold)!important}footer h3,footer h4{color:var(--sa-gold)!important}',
'.tabs button{color:var(--sa-navy)!important;border-radius:999px!important}.tabs button.active{background:var(--sa-navy)!important;color:var(--sa-gold)!important}',
'.wa-float{background:#25d366!important;color:#fff!important;border:3px solid #fff!important;box-shadow:0 8px 22px rgba(0,0,0,.25)!important}',
'@media(max-width:640px){.sa-share{width:42px!important;height:42px!important;min-width:42px!important;flex-basis:42px!important}header nav a,.main-nav a{padding:8px 11px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v12';s.textContent=css;document.head.appendChild(s);function fix(){var b=document.getElementById('saShare');if(b){b.setAttribute('aria-label','Share SHARY AQAR');b.title='Share';var host=document.querySelector('.header-actions');if(host&&b.parentNode!==host)host.appendChild(b);}}fix();setInterval(fix,800);})();
/* v13: remove share icon/button entirely site-wide */
(function(){var s=document.createElement('style');s.id='sa-fixes-v13';s.textContent='#saShare,.sa-share{display:none!important;visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(s);function kill(){document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}kill();setInterval(kill,300);})();

/* v14: exact user logo site-wide + mobile zoom/crop fix, no share */
(function(){var LOGO='sharyaqar-logo-transparent.png';var css=['.sa-logo{object-fit:contain!important;background:#fff!important}','@media(max-width:760px){html{font-size:16px!important;-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}html,body{width:100%!important;max-width:100%!important;overflow-x:hidden!important}body{font-size:15px!important}.wrap,.container,main,section,footer{max-width:100%!important;box-sizing:border-box!important}.wrap{width:calc(100% - 24px)!important;margin-inline:auto!important}header .header-inner{gap:6px!important;padding-block:6px!important}header .sa-logo{height:36px!important;max-width:104px!important;width:auto!important}.header-actions{gap:6px!important}.header-chip{max-width:30vw!important;font-size:12px!important;padding:7px 9px!important}.header-cta{width:42px!important;height:42px!important;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}.header-cta span{display:none!important}.burger{width:42px!important;height:42px!important;flex:0 0 42px!important}.hero{padding:22px 0 24px!important}.hero h1{font-size:clamp(27px,8.2vw,36px)!important;line-height:1.22!important}.hero p{font-size:14.5px!important;line-height:1.7!important}.hero .search-card,.hero form{padding:12px!important}.stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}h2{font-size:clamp(22px,6.5vw,30px)!important;line-height:1.25!important}img{max-width:100%!important;height:auto!important}}','@media(max-width:420px){header .sa-logo{height:33px!important;max-width:92px!important}.header-chip{display:none!important}.hero h1{font-size:27px!important}}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v14';s.textContent=css;document.head.appendChild(s);var m=document.querySelector('meta[name=viewport]');if(m)m.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');function fix(){document.querySelectorAll('.sa-logo,header img,footer img,.login-card img').forEach(function(i){if(i.getAttribute('src')!==LOGO)i.src=LOGO;i.alt='SHARY AQAR';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href=LOGO;});document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}fix();setInterval(fix,600);})();

/* v15: cropped logo sizes, header Google visible, navy/orange colors */
(function(){var css=[
':root{--sa-navy:#10243e!important;--sa-gold:#f7941e!important;--sa-cream:#fff4e8!important;--sa-line:#eadfce!important}',
'header,.site-header,.topbar,footer{background:#10243e!important;border-color:#f7941e!important}',
'header .sa-logo{width:122px!important;height:50px!important;max-width:122px!important;object-fit:contain!important;background:#10243e!important;border-radius:10px!important;padding:2px!important}',
'footer .sa-logo{width:150px!important;height:62px!important;max-width:150px!important;object-fit:contain!important;background:#10243e!important;border-radius:12px!important;padding:2px!important}',
'.login-card .sa-logo{width:210px!important;height:158px!important;max-width:100%!important;object-fit:contain!important;background:#fff!important}',
'.header-chip,.header-actions .chip,.header-actions button{display:inline-flex!important;visibility:visible!important;opacity:1!important;align-items:center!important;gap:6px!important;max-width:38vw!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}',
'.header-chip img,.header-actions img{width:28px!important;height:28px!important;max-width:28px!important;object-fit:contain!important;background:#fff!important;border-radius:999px!important;padding:2px!important;flex:0 0 28px!important}',
'.header-cta,.btn-primary,.primary,button[type=submit],.search-card button,.hero form button,#saGo{background:#f7941e!important;color:#10243e!important;border-color:#10243e!important}',
'.hero .eyebrow,.hero h1 span,header nav a.active,.main-nav a.active,footer a:hover,footer h3,footer h4,.tabs button.active{color:#f7941e!important}',
'#saUpload{border-top-color:#f7941e!important}input:focus,select:focus,textarea:focus{outline-color:rgba(247,148,30,.45)!important;border-color:#f7941e!important}',
'@media(max-width:760px){header .sa-logo{width:104px!important;height:44px!important;max-width:104px!important}.header-chip{max-width:34vw!important;font-size:12px!important;padding:6px 8px!important}footer .sa-logo{width:132px!important;height:56px!important}}',
'@media(max-width:420px){header .sa-logo{width:94px!important;height:40px!important;max-width:94px!important}.header-chip{display:inline-flex!important;max-width:30vw!important;font-size:11px!important;padding:6px!important}.header-chip img{width:24px!important;height:24px!important;flex-basis:24px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v15';s.textContent=css;document.head.appendChild(s);function fix(){document.querySelectorAll('header .sa-logo,footer .sa-logo').forEach(function(i){if(i.getAttribute('src')!=='sharyaqar-logo-transparent.png')i.src='sharyaqar-logo-transparent.png';});document.querySelectorAll('.header-chip img,.header-actions img').forEach(function(i){if(!i.closest('.brand')&&i.getAttribute('src')!=='sharyaqar-logo-transparent.png')i.src='sharyaqar-logo-transparent.png';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href='sharyaqar-logo-transparent.png';});document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}fix();setInterval(fix,600);})();

/* v16: transparent cropped logo, keep inner white, no white box */
(function(){var L='sharyaqar-logo-transparent.png';var css=[
'.sa-logo,.sa-tlogo{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;object-fit:contain!important;filter:none!important;padding:0!important}',
'header .sa-logo,.topbar .sa-logo{width:auto!important;height:56px!important;max-width:52px!important;background:transparent!important}',
'footer .sa-logo{width:auto!important;height:72px!important;max-width:64px!important;background:transparent!important}',
'.login-card .sa-logo,.login-card img.sa-tlogo{width:auto!important;height:150px!important;max-width:80%!important;background:transparent!important}',
'.header-chip img,.header-actions img{width:auto!important;height:34px!important;max-width:32px!important;background:transparent!important;border-radius:0!important;padding:0!important}',
'.sa-brand-link{display:inline-flex!important;align-items:center!important;gap:10px!important;text-decoration:none!important;background:transparent!important;flex:0 0 auto!important}',
'.sa-brand-text{color:#fff!important;font-weight:900!important;letter-spacing:.5px!important;font-size:18px!important;line-height:1!important;white-space:nowrap!important;text-align:left!important;direction:ltr!important}',
'.sa-brand-text small{display:block!important;color:#f7941e!important;font-size:9px!important;letter-spacing:3px!important;margin-top:3px!important;font-weight:800!important}',
'footer .sa-brand-wrap{display:inline-flex!important;align-items:center!important;gap:10px!important}',
'@media(max-width:760px){header .sa-logo,.topbar .sa-logo{height:48px!important;max-width:44px!important}.sa-brand-text{font-size:15px!important}footer .sa-logo{height:60px!important}}',
'@media(max-width:420px){header .sa-logo,.topbar .sa-logo{height:44px!important;max-width:40px!important}.sa-brand-text{font-size:13px!important}.sa-brand-text small{letter-spacing:2px!important}}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v16';s.textContent=css;document.head.appendChild(s);function fix(){document.querySelectorAll('.sa-logo,header img,footer img,.login-card img,.topbar img,.header-chip img').forEach(function(i){if(i.src.indexOf(L)<0)i.src=L;i.classList.add('sa-tlogo');i.alt='SHARY AQAR';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href=L;});document.querySelectorAll('header .sa-logo,footer .sa-logo').forEach(function(img){var p=img.parentElement;if(!p)return;if(p.tagName==='A'){p.classList.add('sa-brand-link');if(!p.querySelector('.sa-brand-text')){var t=document.createElement('span');t.className='sa-brand-text';t.innerHTML='SHARY AQAR<small>REAL ESTATE</small>';p.appendChild(t);}}else if(!p.querySelector('.sa-brand-text')){p.classList.add('sa-brand-wrap');var t2=document.createElement('span');t2.className='sa-brand-text';t2.innerHTML='SHARY AQAR<small>REAL ESTATE</small>';img.after(t2);}});var b=document.getElementById('saShare');if(b)b.remove();}fix();setInterval(fix,800);})();

/* v17 professional review: every section, Drive/admin database, no errors */
(function(){var PH='01032926503',L='sharyaqar-logo-transparent.png';var css=[
':root{--sa-navy:#10243e;--sa-orange:#f7941e;--sa-cream:#fff8f1;--sa-line:#eadfce}',
'::selection{background:#f7941e;color:#10243e}:focus-visible{outline:3px solid #f7941e!important;outline-offset:2px!important}',
'#leadGate,.lead-gate,#saShare,.sa-share{display:none!important}body{overflow-x:hidden!important}',
'header,.topbar{background:#10243e!important;border-bottom:3px solid #f7941e!important;color:#fff!important}',
'footer{background:#10243e!important;color:#fff!important;border-top:3px solid #f7941e!important}',
'.btn-primary,button[type=submit],#saUpload button{background:#f7941e!important;color:#10243e!important;border-color:#f7941e!important;font-weight:900!important}',
'.card,.property-card,.flat-card,.panel,.login-card{border:1px solid #eadfce!important;box-shadow:0 10px 28px rgba(16,36,62,.10)!important;border-radius:16px!important}',
'.card img,.property-card img,.flat-card img{background:#fff8f1!important;object-fit:cover!important}',
'.eyebrow,.stat b,.stat strong{color:#f7941e!important}',
'.header-chip{display:inline-flex!important;visibility:visible!important;opacity:1!important;max-width:38vw!important}',
'#saUpload{background:#fff!important;color:#10243e!important;border:2px solid #f7941e!important;border-radius:16px!important;padding:16px!important;box-sizing:border-box!important}',
'#saUpload .sa-drive-note{background:#fff8f1!important;border:1px dashed #f7941e!important;border-radius:12px!important;padding:10px 12px!important;line-height:1.7!important;font-size:14px!important;margin:10px 0!important}',
'iframe{max-width:100%!important;border:0!important;border-radius:14px!important}',
'@media(max-width:760px){.header-chip{max-width:34vw!important}}'
].join('\n');var st=document.createElement('style');st.id='sa-fixes-v17';st.textContent=css;document.head.appendChild(st);function fix(){var g=document.getElementById('leadGate');if(g)g.remove();document.body.classList.remove('locked','no-scroll');document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('201129847667')>-1||h.indexOf('01129847667')>-1)a.href=h.replace('201129847667','201032926503').replace('01129847667',PH);if(a.href.indexOf('wa.me/')>-1){a.target='_blank';a.rel='noopener noreferrer';}if(a.textContent.indexOf('01129847667')>-1)a.textContent=a.textContent.replace(/01129847667/g,PH);});document.querySelectorAll('img').forEach(function(i){i.loading=i.closest('header')?'eager':'lazy';i.decoding='async';if(!i.alt)i.alt='SHARY AQAR';if(!i.dataset.saErr){i.dataset.saErr='1';i.addEventListener('error',function(){if(this.src.indexOf(L)<0){this.src=L;this.style.objectFit='contain';this.style.background='#fff8f1';}});}});document.querySelectorAll('iframe').forEach(function(f){f.loading='lazy';if(!f.title)f.title='SHARY AQAR map';});var cards=document.querySelectorAll('#grid .card,#grid .property-card,#grid .flat-card');var stats=document.querySelectorAll('.stat,.stat-card');if(cards.length&&stats.length>=4){var vals=[String(cards.length),'بيع / إيجار','واتساب','أكتوبر وزايد'];var labs=['وحدة معروضة','خيارات السكن','تواصل مباشر '+PH,'مناطق التركيز'];stats.forEach(function(s,idx){if(idx>3)return;var b=s.querySelector('b,strong,.num,.value');var sp=s.querySelector('span,small,p');if(b&&b.textContent!==vals[idx])b.textContent=vals[idx];if(sp&&sp.textContent!==labs[idx])sp.textContent=labs[idx];});}var up=document.getElementById('saUpload');if(up&&!up.querySelector('.sa-drive-note')){var n=document.createElement('div');n.className='sa-drive-note';n.textContent='رفع الصور: اختر صور الوحدة وسيتم ضغطها قبل الرفع. الحفظ الافتراضي في قاعدة بيانات Firebase داخل الوحدة. لاستخدام Google Drive: ارفع الصورة المضغوطة إلى Drive، اجعل المشاركة «أي شخص لديه الرابط»، ثم الصق الرابط في لوحة الرفع وسيتم تحويله تلقائيا إلى صورة مباشرة.';up.insertBefore(n,up.children[1]||null);}if(up){var sel=up.querySelector('select');if(sel&&!sel.dataset.saChecked){sel.dataset.saChecked='1';var opts=[].slice.call(sel.options);var db=opts.filter(function(o){return /firestore|database|قاعدة/i.test(o.textContent+' '+o.value);})[0];if(db)sel.value=db.value;}}var yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();}fix();setInterval(fix,1200);})();
