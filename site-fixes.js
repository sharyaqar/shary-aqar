if(!window.__saV29){window.__saV29=1;window.__saIds=[];window.__saLoad=1;var __saSI=setInterval;setInterval=function(){var i=__saSI.apply(window,arguments);if(window.__saLoad)__saIds.push(i);return i};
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
meta('og:title','شاري عقارات أكتوبر والشيخ زايد');meta('og:site_name','شاري عقارات أكتوبر والشيخ زايد');meta('twitter:title','شاري عقارات أكتوبر والشيخ زايد','name');
meta('og:description','شاري عقارات أكتوبر والشيخ زايد — وحدات مختارة بصور حقيقية وأسعار واضحة ومواقع على الخريطة في أكتوبر والشيخ زايد. شوف الوحدات وسجل اهتمامك في دقيقة.');meta('twitter:description','شاري عقارات أكتوبر والشيخ زايد — وحدات مختارة بصور حقيقية وأسعار واضحة ومواقع على الخريطة في أكتوبر والشيخ زايد. شوف الوحدات وسجل اهتمامك في دقيقة.','name');meta('description','شاري عقارات أكتوبر والشيخ زايد — شقق وفلل ومكاتب للبيع والإيجار في أكتوبر والشيخ زايد. صور، أسعار، ومواقع على الخريطة، وتواصل مباشر على واتساب.','name');
meta('og:image',base+'og-image.svg');meta('og:type','website');meta('og:url',location.href);
meta('twitter:card','summary_large_image','name');meta('twitter:image',base+'og-image.svg','name');
meta('theme-color','#FFD400','name');meta('apple-mobile-web-app-capable','yes','name');meta('apple-mobile-web-app-status-bar-style','default','name');meta('apple-mobile-web-app-title','شاري عقارات أكتوبر والشيخ زايد','name');
[['icon','sharyaqar-logo-transparent.png'],['apple-touch-icon','icon-192.png'],['mask-icon','sharyaqar-logo-transparent.png']].forEach(function(x){var l=document.querySelector('link[rel="'+x[0]+'"]');if(!l){l=document.createElement('link');l.rel=x[0];document.head.appendChild(l)}l.href=x[1]});
function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);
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
  var data={title:'شاري عقارات أكتوبر والشيخ زايد',text:'شاري عقارات أكتوبر والشيخ زايد — شقق وفلل ومكاتب للبيع والإيجار في أكتوبر والشيخ زايد. واتساب 01032926503',url:location.href};
  if(navigator.share){navigator.share(data).catch(function(){});return}
  if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){b.querySelector('span').textContent='Link copied';setTimeout(function(){b.querySelector('span').textContent='Share'},2000)});return}
  window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+data.url),'_blank','noopener');
 };
 document.body.appendChild(b);
}
function run(){fix();share()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var _n=0,_t=setInterval(function(){run();if(++_n>8)clearInterval(_t)},2000);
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
place();var _pn=0,_pt=setInterval(function(){place();if(++_pn>8)clearInterval(_pt)},1500);
})();

/* v4: logo only in brand, share inline in header actions, no floating */
(function(){var css=['header .brand-mark,header .brand-text,footer .brand-mark,footer .brand-text{display:none!important}','header .brand,footer .brand{display:inline-flex!important;align-items:center!important;gap:10px!important;text-decoration:none!important}','header .sa-logo{height:46px!important;max-width:170px!important;object-fit:contain!important;background:#fff!important;border-radius:10px!important;padding:3px 6px!important}','footer .sa-logo{height:54px!important;max-width:190px!important;object-fit:contain!important;background:#fff!important;border-radius:10px!important;padding:3px 6px!important}','.header-actions{display:inline-flex!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important}','header nav a,.main-nav a{white-space:nowrap!important}','.sa-share{position:static!important;inset:auto!important;bottom:auto!important;box-shadow:none!important;z-index:auto!important;margin-inline-start:8px!important}','@media(max-width:640px){header .sa-logo{height:38px!important;max-width:132px!important}.sa-share{padding:8px 10px!important}.sa-share span{display:none!important}}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v4';s.textContent=css;document.head.appendChild(s);function place(){var b=document.getElementById('saShare');var host=document.querySelector('.header-actions')||document.querySelector('header,.topbar');if(b&&host&&b.parentNode!==host)host.appendChild(b);document.querySelectorAll('header .brand,footer .brand').forEach(function(br){if(!br.querySelector('.sa-logo')){var i=document.createElement('img');i.src='sharyaqar-logo-transparent.png';i.alt='SHARY AQAR';i.className='sa-logo';br.prepend(i);}});}place();setInterval(place,1200);})();
/* v5: no duplicate old icons beside final logo */
(function(){var css=['.login-card .brand-mark,.login-card .login-icon,.login-card .logo-icon,header .brand-mark,footer .brand-mark{display:none!important}','.login-card .sa-logo{display:block!important;margin:0 auto 10px!important;height:64px!important;max-width:220px!important;object-fit:contain!important;background:#fff!important;border-radius:12px!important;padding:4px 8px!important}','header .brand>*:not(.sa-logo),footer .brand>*:not(.sa-logo){display:none!important}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v5';s.textContent=css;document.head.appendChild(s);})();
/* v6: share stays inline in header actions; one logo per header/footer */
(function(){function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);var b=document.getElementById('saShare');var host=document.querySelector('.header-actions');if(b&&host&&b.parentNode!==host)host.appendChild(b);['header','footer'].forEach(function(sel){var root=document.querySelector(sel);if(!root)return;var logos=root.querySelectorAll('.sa-logo');logos.forEach(function(l,i){if(i>0)l.remove();});});}fix();setInterval(fix,3000);})();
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
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v11';s.textContent=css;document.head.appendChild(s);function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);var d=document.getElementById('saDest');if(d){var o=d.querySelector('option[value=storage]');if(o)o.textContent='Firebase Storage (needs Blaze plan)';if(d.value==='storage'&&!d.dataset.saUserPicked){d.value='firestore';d.dispatchEvent(new Event('change',{bubbles:true}));}if(!d.dataset.saBound){d.dataset.saBound='1';d.addEventListener('change',function(){d.dataset.saUserPicked='1';});}}var f=document.getElementById('saFiles');if(f){f.setAttribute('accept','image/*');f.setAttribute('multiple','');}var g=document.getElementById('saGo');if(g)g.type='button';var e=document.getElementById('saEasy');if(e)e.type='button';}fix();setInterval(fix,1000);})();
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
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v12';s.textContent=css;document.head.appendChild(s);function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);var b=document.getElementById('saShare');if(b){b.setAttribute('aria-label','Share SHARY AQAR');b.title='Share';var host=document.querySelector('.header-actions');if(host&&b.parentNode!==host)host.appendChild(b);}}fix();setInterval(fix,800);})();
/* v13: remove share icon/button entirely site-wide */
(function(){var s=document.createElement('style');s.id='sa-fixes-v13';s.textContent='#saShare,.sa-share{display:none!important;visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(s);function kill(){document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}kill();setInterval(kill,300);})();

/* v14: exact user logo site-wide + mobile zoom/crop fix, no share */
(function(){var LOGO='sharyaqar-logo-transparent.png';var css=['.sa-logo{object-fit:contain!important;background:#fff!important}','@media(max-width:760px){html{font-size:16px!important;-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}html,body{width:100%!important;max-width:100%!important;overflow-x:hidden!important}body{font-size:15px!important}.wrap,.container,main,section,footer{max-width:100%!important;box-sizing:border-box!important}.wrap{width:calc(100% - 24px)!important;margin-inline:auto!important}header .header-inner{gap:6px!important;padding-block:6px!important}header .sa-logo{height:36px!important;max-width:104px!important;width:auto!important}.header-actions{gap:6px!important}.header-chip{max-width:30vw!important;font-size:12px!important;padding:7px 9px!important}.header-cta{width:42px!important;height:42px!important;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}.header-cta span{display:none!important}.burger{width:42px!important;height:42px!important;flex:0 0 42px!important}.hero{padding:22px 0 24px!important}.hero h1{font-size:clamp(27px,8.2vw,36px)!important;line-height:1.22!important}.hero p{font-size:14.5px!important;line-height:1.7!important}.hero .search-card,.hero form{padding:12px!important}.stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}h2{font-size:clamp(22px,6.5vw,30px)!important;line-height:1.25!important}img{max-width:100%!important;height:auto!important}}','@media(max-width:420px){header .sa-logo{height:33px!important;max-width:92px!important}.header-chip{display:none!important}.hero h1{font-size:27px!important}}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v14';s.textContent=css;document.head.appendChild(s);var m=document.querySelector('meta[name=viewport]');if(m)m.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);document.querySelectorAll('.sa-logo,header img,footer img,.login-card img').forEach(function(i){if(i.getAttribute('src')!==LOGO)i.src=LOGO;i.alt='SHARY AQAR';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href=LOGO;});document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}fix();setInterval(fix,600);})();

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
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v15';s.textContent=css;document.head.appendChild(s);function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);document.querySelectorAll('header .sa-logo,footer .sa-logo').forEach(function(i){if(i.getAttribute('src')!=='sharyaqar-logo-transparent.png')i.src='sharyaqar-logo-transparent.png';});document.querySelectorAll('.header-chip img,.header-actions img').forEach(function(i){if(!i.closest('.brand')&&i.getAttribute('src')!=='sharyaqar-logo-transparent.png')i.src='sharyaqar-logo-transparent.png';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href='sharyaqar-logo-transparent.png';});document.querySelectorAll('#saShare,.sa-share').forEach(function(b){b.remove();});}fix();setInterval(fix,600);})();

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
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v16';s.textContent=css;document.head.appendChild(s);function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);document.querySelectorAll('.sa-logo,header img,footer img,.login-card img,.topbar img,.header-chip img').forEach(function(i){if(i.src.indexOf(L)<0)i.src=L;i.classList.add('sa-tlogo');i.alt='SHARY AQAR';});document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.href=L;});document.querySelectorAll('header .sa-logo,footer .sa-logo').forEach(function(img){var p=img.parentElement;if(!p)return;if(p.tagName==='A'){p.classList.add('sa-brand-link');if(!p.querySelector('.sa-brand-text')){var t=document.createElement('span');t.className='sa-brand-text';t.innerHTML='SHARY AQAR<small>REAL ESTATE</small>';p.appendChild(t);}}else if(!p.querySelector('.sa-brand-text')){p.classList.add('sa-brand-wrap');var t2=document.createElement('span');t2.className='sa-brand-text';t2.innerHTML='SHARY AQAR<small>REAL ESTATE</small>';img.after(t2);}});var b=document.getElementById('saShare');if(b)b.remove();}fix();setInterval(fix,800);})();

/* v17 professional review: every section, Drive/admin database, no errors */
(function(){var PH='01032926503',L='sharyaqar-logo-transparent.png';var css=[
':root{--sa-navy:#10243e;--sa-orange:#f7941e;--sa-cream:#fff8f1;--sa-line:#eadfce}',
'::selection{background:#f7941e;color:#10243e}:focus-visible{outline:3px solid #f7941e!important;outline-offset:2px!important}',
'#saShare,.sa-share{display:none!important}body{overflow-x:hidden!important}',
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
].join('\n');var st=document.createElement('style');st.id='sa-fixes-v17';st.textContent=css;document.head.appendChild(st);function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);document.body.classList.remove('locked','no-scroll');document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('201129847667')>-1||h.indexOf('01129847667')>-1)a.href=h.replace('201129847667','201032926503').replace('01129847667',PH);if(a.href.indexOf('wa.me/')>-1){a.target='_blank';a.rel='noopener noreferrer';}if(a.textContent.indexOf('01129847667')>-1)a.textContent=a.textContent.replace(/01129847667/g,PH);});document.querySelectorAll('img').forEach(function(i){i.loading=i.closest('header')?'eager':'lazy';i.decoding='async';if(!i.alt)i.alt='SHARY AQAR';if(!i.dataset.saErr){i.dataset.saErr='1';i.addEventListener('error',function(){if(this.src.indexOf(L)<0){this.src=L;this.style.objectFit='contain';this.style.background='#fff8f1';}});}});document.querySelectorAll('iframe').forEach(function(f){f.loading='lazy';if(!f.title)f.title='SHARY AQAR map';});var cards=document.querySelectorAll('#grid .card,#grid .property-card,#grid .flat-card');var stats=document.querySelectorAll('.stat,.stat-card');if(cards.length&&stats.length>=4){var vals=[String(cards.length),'بيع / إيجار','واتساب','أكتوبر وزايد'];var labs=['وحدة معروضة','خيارات السكن','تواصل مباشر '+PH,'مناطق التركيز'];stats.forEach(function(s,idx){if(idx>3)return;var b=s.querySelector('b,strong,.num,.value');var sp=s.querySelector('span,small,p');if(b&&b.textContent!==vals[idx])b.textContent=vals[idx];if(sp&&sp.textContent!==labs[idx])sp.textContent=labs[idx];});}var up=document.getElementById('saUpload');if(up&&!up.querySelector('.sa-drive-note')){var n=document.createElement('div');n.className='sa-drive-note';n.textContent='رفع الصور: اختر صور الوحدة وسيتم ضغطها قبل الرفع. الحفظ الافتراضي في قاعدة بيانات Firebase داخل الوحدة. لاستخدام Google Drive: ارفع الصورة المضغوطة إلى Drive، اجعل المشاركة «أي شخص لديه الرابط»، ثم الصق الرابط في لوحة الرفع وسيتم تحويله تلقائيا إلى صورة مباشرة.';up.insertBefore(n,up.children[1]||null);}if(up){var sel=up.querySelector('select');if(sel&&!sel.dataset.saChecked){sel.dataset.saChecked='1';var opts=[].slice.call(sel.options);var db=opts.filter(function(o){return /firestore|database|قاعدة/i.test(o.textContent+' '+o.value);})[0];if(db)sel.value=db.value;}}var yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();}fix();setInterval(fix,1200);})();

/* v18: no login text header, auth hidden-state, image auto-attach to unit, Drive convert */
(function(){var css=[
'header [hidden],.topbar [hidden],.header-actions [hidden]{display:none!important}',
'#headerGoogleBtn,#headerSignOut,.sa-icon-only{font-size:0!important;line-height:0!important;padding:9px 11px!important;min-width:42px!important;min-height:42px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}',
'#headerGoogleBtn[hidden],#headerSignOut[hidden],.sa-icon-only[hidden]{display:none!important}',
'#headerGoogleBtn svg,#headerGoogleBtn img,.sa-icon-only svg,.sa-icon-only img{width:20px!important;height:20px!important;flex:0 0 auto!important}',
'#headerSignOut::before{content:"\\23FB";font-size:18px!important;line-height:1!important;color:#fff!important}',
'.header-chip span,.header-chip .chip-name{display:none!important}.header-chip{padding:4px!important}',
'header .brand-text{display:flex!important;flex-direction:column!important;color:#fff!important;visibility:visible!important;opacity:1!important}',
'header .sa-brand-text{display:none!important}',
'#saShare,.sa-share{display:none!important}',
'.sa-empty{grid-column:1/-1;text-align:center;padding:36px 18px;background:#fff8f1;border:1px dashed #f7941e;border-radius:16px;color:#10243e;line-height:1.8}'
].join('\n');var s=document.createElement('style');s.id='sa-fixes-v18';s.textContent=css;document.head.appendChild(s);var attached=window.__saAttached||(window.__saAttached={});function drive(u){var m=String(u||'').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^#]*id=)([\w-]{10,})/);return m?'https://drive.google.com/thumbnail?id='+m[1]+'&sz=w1600':u;}function fix(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);document.querySelectorAll('header button,.topbar button').forEach(function(b){if(/تسجيل الدخول|تسجيل الخروج/.test(b.textContent)){b.classList.add('sa-icon-only');b.title=b.textContent.trim();b.setAttribute('aria-label',b.textContent.trim());}});document.querySelectorAll('button,a').forEach(function(b){if(/^\s*(Share|مشاركة)\b/.test(b.textContent)&&b.closest('header,.topbar,body')){if(b.id==='saShare'||/Share/.test(b.textContent))b.remove();}});var imgUrl=document.getElementById('imgUrl'),addBtn=document.getElementById('addUrlBtn');if(imgUrl&&!imgUrl.dataset.saDrive){imgUrl.dataset.saDrive='1';imgUrl.addEventListener('change',function(){imgUrl.value=drive(imgUrl.value.trim());});imgUrl.placeholder='رابط صورة أو رابط Google Drive';}var up=document.getElementById('saUpload');if(up&&imgUrl&&addBtn){var ta=up.querySelector('textarea');if(ta&&ta.value){ta.value.split(/\n+/).map(function(x){return drive(x.trim());}).filter(Boolean).forEach(function(u){var key=u.slice(0,120);if(attached[key])return;var thumbs=document.getElementById('thumbs');if(thumbs&&[].some.call(thumbs.querySelectorAll('img'),function(i){return i.src.slice(0,120)===key;})){attached[key]=1;return;}imgUrl.value=u;imgUrl.dispatchEvent(new Event('input',{bubbles:true}));addBtn.click();attached[key]=1;var msg=up.querySelector('[role=status],.msg,.sa-msg');if(msg)msg.textContent='تم إرفاق الصورة بالوحدة في نموذج التحرير — احفظ الوحدة لتثبيتها في قاعدة البيانات.';});}}var grid=document.getElementById('grid');if(grid&&!grid.children.length&&Date.now()>window.__saT0+4000&&!grid.querySelector('.sa-empty')){grid.innerHTML='<div class="sa-empty"><b>لا توجد وحدات معروضة حاليا</b><br>تواصل معنا واتساب <a href="https://wa.me/201032926503" target="_blank" rel="noopener">01032926503</a> وسنساعدك في العثور على وحدة مناسبة في أكتوبر أو الشيخ زايد.</div>';}var cards=document.querySelectorAll('#grid .card,#grid .flat-card,#grid article');var stats=document.querySelectorAll('.stat,.stat-card');if(stats.length>=4){var vals=[cards.length?String(cards.length):'—','بيع / إيجار','واتساب','أكتوبر وزايد'];var labs=['وحدة معروضة','خيارات السكن','01032926503','مناطق التركيز'];stats.forEach(function(st,i){if(i>3)return;var b=st.querySelector('[data-count],b,strong,.stat-num,.num');if(b){b.removeAttribute('data-count');if(b.textContent!==vals[i])b.textContent=vals[i];}var sp=st.querySelector('.stat-label,span,small,p');if(sp&&sp.textContent!==labs[i])sp.textContent=labs[i];});}}window.__saT0=Date.now();fix();setInterval(fix,1000);})();

/* v19: brand text visible, flatsGrid fallback from Firestore database */
(function(){var css=['header .sa-brand-text{display:block!important;color:#fff!important}','header .brand-text{display:none!important}','#flatsGrid .sa-card{background:#fff;border:1px solid #eadfce;border-radius:16px;overflow:hidden;box-shadow:0 10px 28px rgba(16,36,62,.10)}','#flatsGrid .sa-card img{width:100%;height:220px;object-fit:cover;background:#fff8f1;display:block}','#flatsGrid .sa-card .sa-body{padding:16px;line-height:1.7;color:#10243e}','#flatsGrid .sa-price{color:#f7941e;font-weight:900;font-size:20px}'].join('\n');var s=document.createElement('style');s.id='sa-fixes-v19';s.textContent=css;document.head.appendChild(s);function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}function val(f){if(!f)return'';return f.stringValue||f.integerValue||f.doubleValue||f.booleanValue||'';}function imgs(f){try{return f.arrayValue.values.map(function(v){return v.stringValue;}).filter(Boolean);}catch(e){return[];}}setTimeout(function(){var g=document.getElementById('flatsGrid');if(!g||g.children.length)return;fetch('https://firestore.googleapis.com/v1/projects/shary-aqar/databases/(default)/documents/properties?pageSize=50').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(j){var docs=(j.documents||[]).filter(function(d){return val(d.fields.status)!=='hidden';});if(!docs.length)throw new Error('empty');if(g.children.length&&!g.querySelector('.sa-card'))return;g.innerHTML=docs.map(function(d){var f=d.fields||{};var im=imgs(f.images)[0]||'sharyaqar-logo-transparent.png';var price=Number(val(f.price)||0); if(price>0&&price<1000)price=Math.round(price*(/ايجار|إيجار|rent/i.test(val(f.purpose)||'')?1000:(price<100?1000000:1000)));var area=Number(val(f.area)||0);if(area>10000)area=Math.round(area/1000);return '<article class="sa-card card"><img src="'+esc(im)+'" alt="'+esc(val(f.title))+'" loading="lazy"><div class="sa-body"><h3>'+esc(val(f.title)||'وحدة سكنية')+'</h3><div>'+esc(val(f.district))+' '+(val(f.address)?esc(val(f.address))+' ':'')+esc(val(f.compound))+'</div>'+(val(f.description)?'<div>'+esc(val(f.description))+'</div>':'')+'<div>'+(area?area+' م² · ':'')+(val(f.rooms)?esc(val(f.rooms))+' غرف · ':'')+esc(/ايجار|إيجار|rent/i.test(val(f.purpose)||'')?'للإيجار':'للبيع')+'</div><div class="sa-price">'+(price?Math.round(price).toLocaleString('en-US')+' ج.م':'تواصل للسعر')+'</div><a href="https://wa.me/201032926503" target="_blank" rel="noopener">استفسر واتساب 01032926503</a></div></article>';}).join('');}).catch(function(){if(!g.children.length)g.innerHTML='<div class="sa-empty"><b>لا توجد وحدات معروضة حاليا</b><br>تواصل واتساب <a href="https://wa.me/201032926503">01032926503</a></div>';});},3500);})();

/* v24 stability (guard on line 1): earlier blocks fight forever - v4 re-adds a footer-brand logo every 1.2s while v6 deletes it every 3s (keeping the stray logo prepended directly to <footer>), v17/v18 rewrite hero stats with different labels, v18/v19 toggle header brand text, v17 strips body.locked while a dialog is open, and the share button is created then killed. That is the flicker/jitter and the duplicated, misaligned footer logo. This block makes the end state canonical (one aligned footer logo, one header logo, stable stats), hides chip/share duplicates the loops recreate, clips mobile overflow, then stops only this file's intervals after 20s. A MutationObserver (no polling) keeps it canonical if auth/data DOM changes later. */
(function(){
window.__saLoad=0;
var LOGO='sharyaqar-logo-transparent.png';
var css=[
'html,body{overflow-x:clip!important;max-width:100%}',
'body{min-height:100svh!important}',
'header.site-header,footer.site-footer{max-width:100%!important;overflow-x:clip!important}',
'footer>.sa-logo,footer>.sa-brand-text{display:none!important}',
'footer .brand{display:flex!important;align-items:center!important;gap:12px!important;max-width:100%;min-width:0}',
'footer .brand .brand-mark,footer .brand .brand-text{display:none!important}',
'footer .brand .sa-logo{display:block!important;height:64px!important;width:auto!important;max-width:58px!important;object-fit:contain!important;flex:0 0 auto!important;margin:0!important}',
'footer .brand .sa-brand-text{display:flex!important;flex-direction:column!important;justify-content:center!important;line-height:1.2!important;min-width:0!important}',
'footer .brand .sa-brand-text b{color:#fff!important;font-size:20px!important;letter-spacing:.05em;white-space:nowrap}',
'footer .brand .sa-brand-text small{color:#f7941e!important;font-size:11px!important;letter-spacing:.32em;white-space:nowrap}',
'header .brand{display:flex!important;align-items:center!important;gap:10px!important;min-width:0}',
'header .brand .sa-logo{display:block!important;height:50px!important;width:auto!important;max-width:46px!important;object-fit:contain!important;flex:0 0 auto!important;margin:0!important}',
'header .brand .brand-mark,header .brand .brand-text,header .brand .sa-brand-text{display:none!important}',
'.header-chip img,.sa-user-chip img,#headerChipImg{display:none!important}',
'#saShare,#saShareBtn,.sa-share{display:none!important}',
'img,video,iframe{max-width:100%}',
'.stats .stat{min-width:0}',
'.stats .stat b{font-variant-numeric:tabular-nums;white-space:nowrap}',
'@media(max-width:640px){footer .brand .sa-logo{height:52px!important;max-width:48px!important}footer .brand .sa-brand-text b{font-size:17px!important}header .brand .sa-logo{height:42px!important;max-width:40px!important}.stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}}'
].join('\n');
var st=document.createElement('style');st.id='sa-v24-stable';st.textContent=css;document.head.appendChild(st);
function makeText(){var s=document.createElement('span');s.className='sa-brand-text';s.innerHTML='<b>SHARY AQAR</b><small>REAL ESTATE</small>';return s;}
function dedupe(brand){
var logos=brand.querySelectorAll('.sa-logo'),logo=logos[0],i;
for(i=1;i<logos.length;i++)logos[i].remove();
if(!logo){logo=document.createElement('img');logo.className='sa-logo';logo.alt='SHARY AQAR';brand.insertBefore(logo,brand.firstChild);}
if(logo.getAttribute('src')!==LOGO)logo.src=LOGO;
var texts=brand.querySelectorAll('.sa-brand-text');
if(!texts.length)brand.appendChild(makeText());
for(i=1;i<texts.length;i++)texts[i].remove();
}
function normalize(){var ls=document.getElementById('leadSection'),fl=document.querySelector('.search-card');if(ls&&fl&&fl.parentNode&&fl.previousElementSibling!==ls)fl.parentNode.insertBefore(ls,fl);
document.querySelectorAll('footer').forEach(function(f){
var brand=f.querySelector('.brand');
Array.prototype.slice.call(f.children).forEach(function(ch){
if(ch.classList&&(ch.classList.contains('sa-logo')||ch.classList.contains('sa-brand-text')))ch.remove();
});
if(brand)dedupe(brand);
});
document.querySelectorAll('header .brand').forEach(function(b){dedupe(b);});
var vals=[String(document.querySelectorAll('#flatsGrid article,#flatsGrid .sa-card').length||'—'),'بيع / إيجار','01032926503'],labs=['وحدة متاحة','خيارات السكن','تواصل مباشر'];
document.querySelectorAll('#stats .stat').forEach(function(s,i){
if(i>2)return;
var n=s.querySelector('b'),l=s.querySelector('span');
if(n&&n.textContent!==vals[i])n.textContent=vals[i];
if(l&&l.textContent!==labs[i])l.textContent=labs[i];
});
var detail=document.getElementById('detail');
if(document.body&&((detail&&!detail.hidden)))document.body.classList.add('locked');
var chip=document.getElementById('headerChip'),logged=!!(chip&&!chip.hidden);
try{logged=logged||!!localStorage.getItem('sa_user');}catch(e){}
var lo=document.getElementById('logoutBtn');
if(lo&&!lo.hidden&&lo.offsetParent)logged=true;
['addBtn','adminBtn','addPropertyBtn'].forEach(function(id){
var el=document.getElementById(id);
if(el)el.classList.toggle('sa-hide-admin',!logged);
});
}
normalize();
var mo=new MutationObserver(function(){
mo.disconnect();
try{normalize();}catch(e){}
watch();
});
function watch(){
var opts={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden']};
document.querySelectorAll('header,footer,#stats,#detail').forEach(function(el){mo.observe(el,opts);});
if(document.body)mo.observe(document.body,{attributes:true,attributeFilter:['class']});
}
watch();
setTimeout(function(){
(window.__saIds||[]).forEach(function(id){clearInterval(id);});
window.__saIds=[];
mo.disconnect();try{normalize();}catch(e){}watch();
},20000);(function(){if(window.__saV30)return;window.__saV30=1;var st={};st.textContent='.reveal{opacity:1!important;transform:none!important}section h2,section h3{color:inherit!important}.page-hero h1,.page-hero p{color:#fff!important}header .brand .sa-brand-text,header .brand-text{display:block!important;visibility:visible!important;opacity:1!important}html,body{max-width:100%;overflow-x:hidden}img,iframe{max-width:100%}#map iframe{width:100%;height:360px;border:0;display:block;border-radius:16px}input,select,textarea{font-size:16px}@media(max-width:640px){header .brand .sa-brand-text,header .brand-text{font-size:12px!important;max-width:34vw;line-height:1.25}.hero h1{font-size:32px!important;line-height:1.3}.search-card,.lead-card{width:100%!important;box-sizing:border-box}section{scroll-margin-top:76px}}';function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}function setOpts(b,vals,ph){var cur=qa('option',b).map(function(o){return o.textContent.trim()}).join('|');if(cur.indexOf(vals[0])>-1)return;var sel=b.value;b.innerHTML='';var o0=document.createElement('option');o0.value='';o0.textContent=ph;b.appendChild(o0);vals.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v;b.appendChild(o)});if(vals.indexOf(sel)>-1)b.value=sel}var tick=0;function fix(){try{qa('.reveal').forEach(function(e){e.classList.add('in');e.style.opacity='1';e.style.transform='none'});qa('a[data-tel]').forEach(function(a){a.href='tel:+201032926503'});qa('a[data-email]').forEach(function(a){a.href='https://wa.me/201032926503';if(/@|example/.test(a.textContent))a.textContent='01032926503'});qa('[data-phone]').forEach(function(e){if(/100 000|example/.test(e.textContent))e.textContent='01032926503'});var t=document.getElementById('leadType'),b=document.getElementById('leadBudget');if(t&&b){if(/إيجار/.test(t.value||''))setOpts(b,['10-20 ألف','20-30 ألف','أكثر من 30 ألف'],'اختر الميزانية الشهرية');else if(qa('option',b).some(function(o){return /10-20/.test(o.textContent)}))setOpts(b,['أقل من 3 مليون','3-5 مليون','5-8 مليون','أكثر من 8 مليون'],'اختر الميزانية')}var cards=qa('#flatsGrid article,#flatsGrid .sa-card');if(cards.length){var cats={},areas={};cards.forEach(function(c){var x=c.textContent||'';var m=x.match(/شقة|فيلا|مكتب|محل|دوبلكس|بنتهاوس|استوديو/);if(m)cats[m[0]]=1;var a=x.match(/حدائق أكتوبر|6 أكتوبر|الشيخ زايد|أكتوبر|زايد/);if(a)areas[a[0]]=1});qa('select').forEach(function(s){var first=s.options[0]?s.options[0].textContent:'';var vals=null;if(/الفئات/.test(first))vals=Object.keys(cats);if(/المناطق/.test(first))vals=Object.keys(areas);if(vals&&s.options.length<=1){s.__saV30pop=1;vals.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v;s.appendChild(o)});}if(vals&&s.__saV30pop&&!s.__saV30){s.__saV30=1;s.addEventListener('change',function(){var v=s.value;cards.forEach(function(c){c.style.display=(!v||(c.textContent||'').indexOf(v)>-1)?'':'none'})})}})}}catch(e){}}fix();document.addEventListener('change',function(e){if(e.target&&e.target.id==='leadType')setTimeout(fix,60)},true);(function loop(){tick++;fix();if(tick<45)setTimeout(loop,1000)})();if('serviceWorker' in navigator){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){})}})();
})();
}

/* v31: three-dots menu (admin/about/etc), unit detail photos carousel, WhatsApp auto code message, remove footer social icons */
(function(){
if(window.__saV31)return;window.__saV31=1;
var PHONE='201032926503';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
ready(function(){
var st=document.createElement('style');st.id='sa-v31-style';st.textContent=[
'footer .socials{display:none!important}',
'#saDotsMenu{position:fixed;z-index:2147483000;min-width:240px;background:#fff;color:#14213d;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.28);padding:8px;display:none}',
'#saDotsMenu.open{display:block}',
'#saDotsMenu a{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;color:#14213d;text-decoration:none;font-weight:700}',
'#saDotsMenu a:hover,#saDotsMenu a:focus{background:#fff4d6}',
'#flatsGrid article{cursor:pointer}',
'.sa-code-chip{display:inline-block;background:#fff4d6;border:1px solid #f5a400;color:#7a5200;border-radius:999px;padding:2px 10px;font-weight:800;font-size:13px;margin:4px 0}',
'#saDetail{position:fixed;inset:0;z-index:2147483001;background:rgba(8,18,38,.8);display:none;align-items:center;justify-content:center;padding:14px}',
'#saDetail.open{display:flex}',
'.sa-d-box{background:#fff;color:#14213d;width:min(980px,100%);max-height:94dvh;overflow:auto;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.45)}',
'.sa-d-car{position:relative;background:#0b1f3a;aspect-ratio:16/9;max-height:56dvh}',
'.sa-d-car>img{width:100%;height:100%;object-fit:cover;display:block}',
'.sa-d-nav{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.94);font-size:30px;line-height:1;cursor:pointer;z-index:2}',
'.sa-d-prev{inset-inline-start:12px}.sa-d-next{inset-inline-end:12px}',
'.sa-d-count{position:absolute;bottom:12px;inset-inline-start:12px;background:rgba(0,0,0,.68);color:#fff;padding:4px 12px;border-radius:999px;font-weight:800}',
'.sa-d-close{position:absolute;top:12px;inset-inline-end:12px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.96);font-size:22px;cursor:pointer;z-index:3}',
'.sa-d-thumbs{display:flex;gap:8px;overflow:auto;padding:10px 18px 0}',
'.sa-d-thumbs button{border:3px solid transparent;border-radius:10px;padding:0;background:none;cursor:pointer;flex:0 0 78px}',
'.sa-d-thumbs button.on{border-color:#f5a400}',
'.sa-d-thumbs img{width:78px;height:54px;object-fit:cover;border-radius:7px;display:block}',
'.sa-d-body{padding:16px 22px 24px}',
'.sa-d-body h3{margin:8px 0 4px;font-size:26px}',
'.sa-d-price{color:#b97d00;font-size:24px;font-weight:900}',
'.sa-d-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0}',
'.sa-d-grid div{background:#f6f8fb;border-radius:12px;padding:10px 12px}',
'.sa-d-grid b{display:block;color:#64748b;font-size:13px;margin-bottom:2px}',
'.sa-d-wa{display:block;text-align:center;background:#25d366;color:#fff!important;text-decoration:none;font-weight:900;padding:15px;border-radius:14px;margin-top:18px;font-size:18px}',
'.sa-d-map{display:block;text-align:center;background:#14213d;color:#fff!important;text-decoration:none;font-weight:800;padding:12px;border-radius:14px;margin-top:10px}'
].join('');document.head.appendChild(st);
function killSocials(){document.querySelectorAll('footer .socials').forEach(function(e){e.remove()})}
killSocials();setInterval(killSocials,1500);
var units=[],byCode={},byTitle={},cur=null,idx=0;
function price(u){return u&&u.price?Number(u.price).toLocaleString('ar-EG')+' ج.م':''}
function waUrl(u){var msg='السلام عليكم، أنا مهتم بالوحدة كود '+u.code+(u.title?' — '+u.title:'')+(price(u)?'\nالسعر: '+price(u):'')+'\nممكن تفاصيل أكثر وصور الوحدة؟\n'+location.origin+location.pathname+'#unit-'+encodeURIComponent(u.code);return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg)}
var detail=document.createElement('div');detail.id='saDetail';detail.setAttribute('role','dialog');detail.setAttribute('aria-modal','true');
detail.innerHTML='<div class="sa-d-box"><div class="sa-d-car"><img alt="صور الوحدة"><button class="sa-d-close" aria-label="إغلاق">✕</button><button class="sa-d-nav sa-d-prev" aria-label="الصورة السابقة">›</button><button class="sa-d-nav sa-d-next" aria-label="الصورة التالية">‹</button><span class="sa-d-count"></span></div><div class="sa-d-thumbs"></div><div class="sa-d-body"><span class="sa-code-chip sa-d-code"></span><h3></h3><div class="sa-d-price"></div><div class="sa-d-grid"></div><p class="sa-d-desc"></p><a class="sa-d-wa" target="_blank" rel="noopener">💬 واتساب — الاستفسار عن هذه الوحدة</a><a class="sa-d-map" target="_blank" rel="noopener" hidden>📍 فتح الموقع على الخريطة</a></div></div>';
document.body.appendChild(detail);
function imgs(u){var a=(u.images&&u.images.length?u.images:[u.image||u.cover||'']).filter(Boolean);return a.length?a:['logo-wide.svg']}
function show(i){if(!cur)return;var a=imgs(cur);idx=(i+a.length)%a.length;detail.querySelector('.sa-d-car>img').src=a[idx];detail.querySelector('.sa-d-count').textContent=(idx+1)+' / '+a.length;detail.querySelectorAll('.sa-d-thumbs button').forEach(function(b,j){b.classList.toggle('on',j===idx)});var many=a.length>1;detail.querySelector('.sa-d-prev').style.display=many?'':'none';detail.querySelector('.sa-d-next').style.display=many?'':'none';detail.querySelector('.sa-d-thumbs').style.display=many?'flex':'none'}
function openDetail(u){cur=u;detail.querySelector('.sa-d-code').textContent='كود الوحدة: '+u.code;detail.querySelector('h3').textContent=u.title||'وحدة عقارية';detail.querySelector('.sa-d-price').textContent=price(u);detail.querySelector('.sa-d-desc').textContent=u.description||u.desc||'';var rows=[['كود الوحدة',u.code],['السعر',price(u)],['الغرض',u.purpose],['النوع',u.type],['المساحة',u.area?u.area+' م²':''],['الغرف',u.rooms],['الحمامات',u.baths],['الدور',u.floor],['المنطقة',u.district],['الكمبوند',u.compound],['التشطيب',u.finishing],['العنوان',u.address]];detail.querySelector('.sa-d-grid').innerHTML=rows.filter(function(r){return r[1]!==''&&r[1]!=null}).map(function(r){return '<div><b>'+esc(r[0])+'</b>'+esc(r[1])+'</div>'}).join('');detail.querySelector('.sa-d-wa').href=waUrl(u);var mp=detail.querySelector('.sa-d-map');if(u.mapsUrl){mp.href=u.mapsUrl;mp.hidden=false}else mp.hidden=true;detail.querySelector('.sa-d-thumbs').innerHTML=imgs(u).map(function(s,j){return '<button data-j="'+j+'" aria-label="صورة '+(j+1)+'"><img src="'+esc(s)+'" alt=""></button>'}).join('');show(0);detail.classList.add('open');document.body.style.overflow='hidden';try{history.replaceState(null,'','#unit-'+encodeURIComponent(u.code))}catch(e){}}
function closeDetail(){if(!detail.classList.contains('open'))return;detail.classList.remove('open');document.body.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
detail.addEventListener('click',function(e){if(e.target===detail)closeDetail();if(e.target.closest('.sa-d-close'))closeDetail();if(e.target.closest('.sa-d-prev'))show(idx-1);if(e.target.closest('.sa-d-next'))show(idx+1);var th=e.target.closest('.sa-d-thumbs button');if(th)show(Number(th.dataset.j))});
var tx=null;detail.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});detail.addEventListener('touchend',function(e){if(tx==null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(idx+(d<0?1:-1));tx=null},{passive:true});
document.addEventListener('keydown',function(e){if(!detail.classList.contains('open'))return;if(e.key==='Escape')closeDetail();if(e.key==='ArrowLeft')show(idx+1);if(e.key==='ArrowRight')show(idx-1)});
var burger=document.getElementById('burger');
if(burger&&!document.getElementById('saDotsMenu')){
var menu=document.createElement('div');menu.id='saDotsMenu';menu.setAttribute('role','menu');
var links=[].slice.call(document.querySelectorAll('#mainNav a.nav-extra'));
if(!links.length)links=[['admin.html','🛡️ لوحة الإدارة'],['about.html','ℹ️ تعريف بالموقع'],['terms.html','📜 الشروط والأحكام'],['privacy.html','🔒 سياسة الخصوصية']].map(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];return a});
links.forEach(function(a){var c=document.createElement('a');c.href=a.getAttribute('href');c.textContent=a.textContent.trim();c.setAttribute('role','menuitem');menu.appendChild(c)});
document.body.appendChild(menu);burger.setAttribute('aria-haspopup','menu');burger.setAttribute('aria-expanded','false');
function place(){var r=burger.getBoundingClientRect();menu.style.top=(r.bottom+10)+'px';menu.style.left=Math.max(10,Math.min(r.left,innerWidth-260))+'px'}
function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}
burger.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();place();var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false')},true);
document.addEventListener('click',function(e){if(!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
addEventListener('resize',function(){if(menu.classList.contains('open'))place()});
}
function val(f){if(!f)return'';if(f.stringValue!=null)return f.stringValue;if(f.integerValue!=null)return Number(f.integerValue);if(f.doubleValue!=null)return f.doubleValue;if(f.booleanValue!=null)return f.booleanValue;if(f.arrayValue)return (f.arrayValue.values||[]).map(val);if(f.mapValue){var o={};Object.keys(f.mapValue.fields||{}).forEach(function(k){o[k]=val(f.mapValue.fields[k])});return o}return''}
function parse(doc){var f=doc.fields||{},o={_doc:doc.name.split('/').pop()};Object.keys(f).forEach(function(k){o[k]=val(f[k])});o.code=String(o.code||o.id||o._doc);return o}
function matchCard(card,i){var c=card.dataset.saCode||card.dataset.id;if(c&&byCode[c])return byCode[c];var h=card.querySelector('h3'),t=h?h.textContent.trim():'';if(t&&byTitle[t])return byTitle[t];return units[i]||null}
function enhance(){document.querySelectorAll('#flatsGrid article').forEach(function(card,i){var u=matchCard(card,i);if(!u)return;card.dataset.saCode=u.code;card.setAttribute('tabindex','0');card.setAttribute('role','button');card.setAttribute('aria-label',(u.title||'وحدة')+' — كود '+u.code);card.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function(a){a.href=waUrl(u);a.target='_blank';a.rel='noopener'});if(!card.querySelector('.sa-code-chip')){var chip=document.createElement('span');chip.className='sa-code-chip';chip.textContent='كود الوحدة: '+u.code;var h=card.querySelector('h3');if(h&&h.parentNode)h.parentNode.insertBefore(chip,h.nextSibling);else card.appendChild(chip)}})}
document.addEventListener('click',function(e){var card=e.target.closest?e.target.closest('#flatsGrid article'):null;if(!card)return;var cards=[].slice.call(document.querySelectorAll('#flatsGrid article')),u=matchCard(card,cards.indexOf(card));if(!u)return;var a=e.target.closest('a');if(a){if(/wa\.me|whatsapp/.test(a.href))a.href=waUrl(u);return}e.preventDefault();e.stopPropagation();openDetail(u)},true);
document.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var card=e.target.closest?e.target.closest('#flatsGrid article'):null;if(!card||e.target.closest('a'))return;var cards=[].slice.call(document.querySelectorAll('#flatsGrid article')),u=matchCard(card,cards.indexOf(card));if(u)openDetail(u)});
if(document.getElementById('flatsGrid')){
fetch('https://firestore.googleapis.com/v1/projects/shary-aqar/databases/(default)/documents/properties?pageSize=100').then(function(r){return r.json()}).then(function(j){units=(j.documents||[]).map(parse);units.forEach(function(u){byCode[u.code]=u;byCode[u._doc]=u;if(u.id!=null)byCode[String(u.id)]=u});enhance();setInterval(enhance,1200);var m=location.hash.match(/unit-([^&]+)/);if(m&&byCode[decodeURIComponent(m[1])])openDetail(byCode[decodeURIComponent(m[1])])}).catch(function(){});
}
});
})();

/* v32: remove footer social icons (data-social links, keep map) */
(function(){function kill(){document.querySelectorAll('footer .socials,footer a[data-social]:not([data-social="maps"])').forEach(function(e){e.remove()})}if(document.readyState!=='loading')kill();else document.addEventListener('DOMContentLoaded',kill);setInterval(kill,1200)})();

/* v33: full three-dots menu, restored original areas, WhatsApp icon in unit detail (link/message unchanged). */
(function(){
'use strict';
var AREAS=['الشيخ زايد','6 أكتوبر','حدائق أكتوبر'];
var MENU=[['العقارات','#flats'],['الخريطة','#map'],['تعريف بالموقع','about.html'],['الشروط','terms.html'],['سياسة الخصوصية','privacy.html'],['سجل اهتمامك','#lead'],['اتصل بنا','#contact'],['صفحة الأدمن','admin.html']];
function isHome(){return /(^|\/)(index\.html)?$/.test(location.pathname);}
function hrefFor(h){if(h.charAt(0)==='#')return isHome()?h:'index.html'+h;return h;}
function fixMenu(){var m=document.getElementById('saDotsMenu');if(!m)return;m.style.maxHeight='calc(100dvh - 90px)';m.style.overflowY='auto';var labels=[].map.call(m.querySelectorAll('a'),function(a){return a.textContent.trim();});if(labels.join('|')===MENU.map(function(x){return x[0];}).join('|'))return;m.innerHTML='';MENU.forEach(function(x){var a=document.createElement('a');a.href=hrefFor(x[1]);a.textContent=x[0];m.appendChild(a);});}
function ensureSelect(sel,first,last){if(!sel)return;var vals=[].map.call(sel.options,function(o){return o.value;});if(!AREAS.some(function(a){return vals.indexOf(a)<0;}))return;var cur=sel.value;var extra=vals.filter(function(v){return v&&AREAS.indexOf(v)<0&&v!=='غيرها'&&v!=='مفتوح';});var all=[first].concat(AREAS.map(function(a){return [a,a];})).concat(extra.map(function(v){return [v,v];}));if(last)all.push(last);sel.innerHTML='';all.forEach(function(p){var o=document.createElement('option');o.value=p[0];o.textContent=p[1];sel.appendChild(o);});sel.value=cur;}
function fixAreas(){ensureSelect(document.getElementById('districtFilter'),['','كل المناطق'],null);ensureSelect(document.getElementById('leadArea'),['مفتوح','مفتوح لأي منطقة'],['غيرها','غيرها']);}
function fixWa(){document.querySelectorAll('.sa-d-wa,#dWa').forEach(function(a){if(a.querySelector('svg.sa-wa-ico'))return;var txt=(a.textContent||'').replace(/💬/g,'').replace(/\s+/g,' ').trim()||'واتساب';a.innerHTML='<svg class="sa-wa-ico" viewBox="0 0 32 32" width="25" height="25" aria-hidden="true" focusable="false" style="flex:0 0 auto;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))"><path fill="#fff" d="M16 2.8A13.2 13.2 0 0 0 4.9 22.2L2.8 29.2l7.2-1.9A13.2 13.2 0 1 0 16 2.8z"/><path fill="#128C4B" transform="translate(7.4 7.4) scale(.72)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';var s=document.createElement('span');s.textContent=txt;a.appendChild(s);a.style.display='flex';a.style.width='100%';a.style.boxSizing='border-box';a.style.alignItems='center';a.style.justifyContent='center';a.style.gap='9px';});}
function run(){try{fixMenu();}catch(e){}try{fixAreas();}catch(e){}try{fixWa();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
run();setInterval(run,700);
})();

/* v34: dots menu in site identity (navy #0A2540 / orange #F28C28). */
(function(){var st=document.createElement('style');st.id='sa-v34-menu-style';st.textContent=[
'#saDotsMenu{background:linear-gradient(160deg,#0A2540,#081C33)!important;border:2px solid #F28C28!important;border-radius:16px!important;box-shadow:0 18px 44px rgba(8,28,51,.45)!important;padding:8px!important;min-width:248px!important}',
'#saDotsMenu a{color:#fff!important;padding:11px 14px!important;border-bottom:1px solid rgba(255,255,255,.13);border-radius:10px!important;font-weight:700}',
'#saDotsMenu a:last-child{border-bottom:0}',
'#saDotsMenu a:hover,#saDotsMenu a:focus{background:#F28C28!important;color:#0A2540!important;outline:none}',
'#burger{background:#0A2540!important;color:#F28C28!important;border:2px solid #F28C28!important;box-shadow:0 6px 18px rgba(8,28,51,.35)}'
].join('');document.head.appendChild(st);})();

/* v35: animate three-dots menu opening (staggered items, reduced-motion safe). */
(function(){var st=document.createElement('style');st.id='sa-v35-menu-animation';st.textContent=[
'@keyframes saDotsIn{from{opacity:0;transform:translateY(-10px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}',
'@keyframes saDotsItem{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:translateX(0)}}',
'#saDotsMenu.open{animation:saDotsIn .28s cubic-bezier(.2,.9,.25,1.15) both;transform-origin:top left}',
'#saDotsMenu.open a{animation:saDotsItem .3s ease both}',
'#saDotsMenu.open a:nth-child(2){animation-delay:.03s}#saDotsMenu.open a:nth-child(3){animation-delay:.06s}#saDotsMenu.open a:nth-child(4){animation-delay:.09s}#saDotsMenu.open a:nth-child(5){animation-delay:.12s}#saDotsMenu.open a:nth-child(6){animation-delay:.15s}#saDotsMenu.open a:nth-child(7){animation-delay:.18s}#saDotsMenu.open a:nth-child(8){animation-delay:.21s}',
'@media (prefers-reduced-motion:reduce){#saDotsMenu.open,#saDotsMenu.open a{animation:none}}'
].join('');document.head.appendChild(st);})();

/* v36: exact site identity colors for dots menu (navy #10243E / orange #F7941E). */
(function(){var st=document.createElement('style');st.id='sa-v36-menu-identity';st.textContent='#saDotsMenu{background:linear-gradient(160deg,#10243E,#0B1A2E)!important;border-color:#F7941E!important}#saDotsMenu a:hover,#saDotsMenu a:focus{background:#F7941E!important;color:#10243E!important}#burger{background:#10243E!important;color:#F7941E!important;border-color:#F7941E!important}';document.head.appendChild(st);})();

/* v37: strong animations (menu, section reveal, unit cards, images). Transform/opacity only; reduced-motion safe. */
(function(){
'use strict';
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var st=document.createElement('style');st.id='sa-v37-animations';st.textContent=[
'@keyframes saReveal{from{opacity:0;transform:translateY(36px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}',
'@keyframes saCardIn{from{opacity:0;transform:translateY(42px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}',
'@keyframes saImgIn{from{opacity:.35;transform:scale(1.06)}to{opacity:1;transform:scale(1)}}',
'@keyframes saHeroZoom{from{transform:scale(1)}to{transform:scale(1.07)}}',
'.sa-pre{opacity:0;transform:translateY(36px) scale(.985)}',
'.sa-in{animation:saReveal .8s cubic-bezier(.16,1,.3,1) both}',
'.sa-card-pre{opacity:0;transform:translateY(42px) scale(.96)}',
'.sa-card-in{animation:saCardIn .7s cubic-bezier(.16,1,.3,1) both}',
'#flatsGrid article{transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s ease}',
'#flatsGrid article:hover{transform:translateY(-7px) scale(1.012);box-shadow:0 22px 44px rgba(16,36,62,.22)}',
'#flatsGrid article img{transition:transform .65s cubic-bezier(.16,1,.3,1),opacity .4s ease}',
'#flatsGrid article:hover img{transform:scale(1.08)}',
'.hero img,.hero-bg img{animation:saHeroZoom 14s ease-in-out infinite alternate}',
'.sa-img-in{animation:saImgIn .55s cubic-bezier(.16,1,.3,1) both}',
'#saDotsMenu.open{animation-duration:.38s}',
'#burger{transition:transform .3s cubic-bezier(.16,1,.3,1),background .3s ease}',
'#burger[aria-expanded="true"]{transform:rotate(90deg) scale(1.06)}',
'@media (prefers-reduced-motion:reduce){.sa-pre,.sa-card-pre{opacity:1;transform:none}.sa-in,.sa-card-in,.sa-img-in,.hero img,.hero-bg img{animation:none}#flatsGrid article,#flatsGrid article img,#burger{transition:none}}'
].join('');document.head.appendChild(st);
function reveal(el,card){var d=parseInt(el.dataset.saDelay||'0',10);el.classList.remove('sa-pre','sa-card-pre');el.style.animationDelay=d+'ms';el.classList.add(card?'sa-card-in':'sa-in');setTimeout(function(){el.classList.remove('sa-in','sa-card-in');el.style.animationDelay='';},950+d);}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);reveal(en.target,en.target.dataset.saCard==='1');}});},{threshold:.1,rootMargin:'0px 0px -6% 0px'}):null;
function watch(el,card,delay){if(!el||el.dataset.saWatch)return;el.dataset.saWatch='1';el.dataset.saCard=card?'1':'0';el.dataset.saDelay=String(delay||0);var r=el.getBoundingClientRect();if(!io||r.top<innerHeight*.94){reveal(el,card);}else{el.classList.add(card?'sa-card-pre':'sa-pre');io.observe(el);}}
function scan(){document.querySelectorAll('main section,section[id],.sec-head,.feature,.service-card,.area-chip').forEach(function(el,i){watch(el,false,0);});document.querySelectorAll('#flatsGrid article').forEach(function(el,i){watch(el,true,(i%8)*65);});document.querySelectorAll('.sa-d img,#detailModal img,.modal img').forEach(function(img){if(img.dataset.saSrc!==img.src){img.dataset.saSrc=img.src;img.classList.remove('sa-img-in');void img.offsetWidth;img.classList.add('sa-img-in');}});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);scan();setInterval(scan,900);
})();

/* v38: unit-detail gallery image transition. */
(function(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;function scan(){document.querySelectorAll('.sa-d-car>img').forEach(function(img){if(img.dataset.saSrc!==img.src){img.dataset.saSrc=img.src;img.classList.remove('sa-img-in');void img.offsetWidth;img.classList.add('sa-img-in');}});}scan();setInterval(scan,600);})();

/* v38b: about/terms page-hero heading contrast (white on navy). */
(function(){var st=document.createElement('style');st.id='sa-v38-hero-contrast';st.textContent='.page-hero h1{color:#fff!important;text-shadow:0 2px 14px rgba(0,0,0,.35)}.page-hero p{color:#E6EEF7!important}.page-hero .breadcrumb,.page-hero .breadcrumb a,.page-hero .breadcrumb span{color:#CBD8E8!important}.page-hero .breadcrumb a:hover{color:#F7941E!important}';document.head.appendChild(st);})();

/* v39: map rescue (Leaflet fallback + area markers), correct fDistrict/leadArea/lead link. */
(function(){
'use strict';
var AREAS=['الشيخ زايد','6 أكتوبر','حدائق أكتوبر'];
function ensure(sel,first,last){if(!sel)return;var vals=[].map.call(sel.options,function(o){return o.value;});if(!AREAS.some(function(a){return vals.indexOf(a)<0;}))return;var cur=sel.value;var extra=vals.filter(function(v){return v&&AREAS.indexOf(v)<0&&v!=='غيرها';});var all=[first].concat(AREAS.map(function(a){return[a,a];})).concat(extra.map(function(v){return[v,v];}));if(last)all.push(last);sel.innerHTML='';all.forEach(function(p){var o=document.createElement('option');o.value=p[0];o.textContent=p[1];sel.appendChild(o);});sel.value=cur;}
function fix(){ensure(document.getElementById('fDistrict'),['','كل المناطق'],null);ensure(document.getElementById('leadArea'),['','مفتوح'],['غيرها','غيرها']);document.querySelectorAll('#saDotsMenu a').forEach(function(a){if(a.getAttribute('href')==='#lead'||a.getAttribute('href')==='index.html#lead')a.setAttribute('href',a.getAttribute('href').replace('#lead','#leadSection'));});}
fix();setInterval(fix,700);
var map=null,tries=0;
function addCss(){if(document.querySelector('link[href*="leaflet"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(l);}
function init(){var el=document.getElementById('mapCanvas');if(!el||map)return true;if(el.classList.contains('leaflet-container'))return true;if(!window.L)return false;addCss();el.style.minHeight='420px';el.style.width='100%';try{map=L.map(el,{scrollWheelZoom:false}).setView([29.985,30.955],11);}catch(e){return true;}
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
var pts=[['الشيخ زايد',30.0131,30.9876],['6 أكتوبر',29.9765,30.9295],['حدائق أكتوبر',29.902,30.91]];
var icon=L.divIcon({className:'',html:'<div style="width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#F7941E;border:3px solid #10243E;box-shadow:0 6px 14px rgba(0,0,0,.35)"></div>',iconSize:[26,26],iconAnchor:[13,24]});
var bounds=[];pts.forEach(function(p){L.marker([p[1],p[2]],{icon:icon}).addTo(map).bindPopup('<b>'+p[0]+'</b>');bounds.push([p[1],p[2]]);});
map.fitBounds(bounds,{padding:[36,36]});
var list=document.getElementById('mapList');if(list&&!list.querySelector('[data-mapid]')){list.innerHTML='';pts.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='map-item';b.textContent='📍 '+p[0];b.onclick=function(){map.flyTo([p[1],p[2]],13,{duration:.8});};list.appendChild(b);});}
setTimeout(function(){if(map)map.invalidateSize();},350);
if('IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[0].isIntersecting&&map)setTimeout(function(){map.invalidateSize();},120);}).observe(el);}
return true;}
function attempt(){tries++;if(init())return;if(tries===2&&!window.L){addCss();var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=function(){init();};document.head.appendChild(s);}if(tries<24)setTimeout(attempt,1000);}
(function(){if(window.__saV40)return;window.__saV40=1;var css=['#flatsGrid .card{display:flex;flex-direction:column;height:100%;min-width:0;overflow:hidden}','#flatsGrid .card-media{position:relative;flex:0 0 auto;overflow:hidden}','#flatsGrid .card-media img{width:100%;height:220px;object-fit:cover;display:block}','#flatsGrid .card-badges{flex-wrap:wrap;max-width:calc(100% - 24px)}','#flatsGrid .card-code{max-width:calc(100% - 24px);white-space:normal;overflow-wrap:anywhere;text-align:center}','#flatsGrid .card-price{inset-inline-start:.7rem;inset-inline-end:auto;max-width:calc(100% - 160px);white-space:normal;overflow-wrap:anywhere;text-align:center}','#flatsGrid .card-body{display:flex;flex-direction:column;gap:.55rem;flex:1 1 auto;min-width:0;padding:16px}','#flatsGrid .card-title,#flatsGrid .card-loc,#flatsGrid .card-desc{display:block;overflow:visible;-webkit-line-clamp:unset;white-space:normal;overflow-wrap:anywhere;min-width:0;max-width:100%}','#flatsGrid .card-title{font-size:1.05rem;line-height:1.5}','#flatsGrid .card-specs{display:flex;flex-wrap:wrap;gap:8px 14px;min-width:0}','#flatsGrid .card-specs>*{min-width:0;overflow-wrap:anywhere}','#flatsGrid .price-line,#flatsGrid .sa-old-price{margin-top:auto;white-space:normal;overflow-wrap:anywhere;min-width:0;font-weight:900;color:#c2410c;font-size:1.15rem}','#flatsGrid .card-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}','#flatsGrid .card-actions>*{flex:1 1 130px;min-width:0;text-align:center;white-space:normal}','#flatsGrid .sa-old-wa{background:#25d366;color:#fff;border-radius:12px;padding:12px;text-decoration:none;font-weight:800}','#flatsGrid .sa-old-details{border:1px solid #d8c9ae;border-radius:12px;padding:12px;text-decoration:none;font-weight:800;color:#10243e;background:#fff}','@media(max-width:640px){#flatsGrid .card{padding:0!important}#flatsGrid .card-price{max-width:calc(100% - 24px);bottom:3.4rem}#flatsGrid .card-body{padding:14px}}'].join(' ');var st=document.createElement('style');st.id='sa-v40-card';st.textContent=css;document.head.appendChild(st);function oldCard(c){if(c.dataset.saOld)return;var body=c.querySelector('.sa-body');if(!body)return;c.dataset.saOld='1';var kids=Array.prototype.slice.call(body.children);var titleEl=kids[0];var priceEl=body.querySelector('.sa-price');var wa=body.querySelector('a');var others=kids.filter(function(k){return k!==titleEl&&k!==priceEl&&k!==wa;});var m=(body.textContent||'').match(/كود الوحدة[ :：]*([A-Za-z0-9_-]+)/);var code=m?m[1]:'';var img=c.querySelector('img');if(img){var media=document.createElement('div');media.className='card-media sa-old-media';c.insertBefore(media,body);media.appendChild(img);if(code){var chip=document.createElement('span');chip.className='card-code sa-old-code';chip.textContent='كود: '+code;media.appendChild(chip);}}body.className='card-body sa-old-body';if(titleEl)titleEl.className='card-title sa-old-title';others.forEach(function(k,i){var t=k.textContent||'';if(code&&t.indexOf('كود الوحدة')>-1&&t.replace('كود الوحدة','').replace(code,'').replace(':','').trim()===''){k.remove();return;}if(t.indexOf('·')>-1){var parts=t.split('·').map(function(p){return p.trim();}).filter(function(p){return p;});k.className='card-specs sa-old-specs';k.innerHTML='';parts.forEach(function(p){var sp=document.createElement('span');sp.textContent=p;k.appendChild(sp);});}else{k.className=(i===0?'card-loc':'card-desc')+' sa-old-line';}});if(priceEl)priceEl.className='price-line sa-old-price';if(wa){var act=document.createElement('div');act.className='card-actions sa-old-actions';body.appendChild(act);var det=document.createElement('a');det.className='btn btn-ghost sa-old-details';det.href='#leadSection';det.textContent='اطلب الوحدة';wa.className='btn btn-wa sa-old-wa';act.appendChild(det);act.appendChild(wa);}}function scan(){document.querySelectorAll('#flatsGrid .sa-card').forEach(oldCard);}scan();var n=0;var iv=setInterval(function(){scan();n++;if(n>40)clearInterval(iv);},500);var g=document.getElementById('flatsGrid');if(g&&window.MutationObserver)new MutationObserver(scan).observe(g,{childList:true});})();setTimeout(attempt,1800);
})();


/* v41: unit card outside specs in order: compound, area, floor, rooms, bathrooms. */
(function(){if(window.__saV41)return;window.__saV41=1;
var css='.sa-outside-specs{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;padding:10px 0 2px;margin-top:4px;border-top:1px dashed #e6dfd2;font-size:13.5px;line-height:1.7;color:#16232f}.sa-outside-specs span{min-width:0;overflow-wrap:anywhere}.sa-outside-specs b{color:#7a8794;font-weight:700}.sa-outside-specs .sa-spec-compound{grid-column:1/-1}';
function style(){if(document.head&&!document.getElementById('saV41Style')){var s=document.createElement('style');s.id='saV41Style';s.textContent=css;document.head.appendChild(s)}}
function val(v){if(!v)return '';if(v.stringValue!==undefined)return v.stringValue;if(v.integerValue!==undefined)return v.integerValue;if(v.doubleValue!==undefined)return v.doubleValue;if(v.booleanValue!==undefined)return v.booleanValue;return ''}
function parse(doc){var f=doc.fields||{},o={_doc:(doc.name||'').split('/').pop()};Object.keys(f).forEach(function(k){o[k]=val(f[k])});return o}
function pick(o,keys){for(var i=0;i<keys.length;i++){var v=o[keys[i]];if(v!==undefined&&v!==null&&String(v).trim()!=='')return String(v).trim()}return ''}
function num(v){var n=parseFloat(String(v).replace(/[^0-9.]/g,''));return isNaN(n)?0:n}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function specsHtml(o){var compound=pick(o,['compound','compoundName','project','projectName']);var area=pick(o,['area','size','areaM2','squareMeters']);var floor=pick(o,['floor','floorNumber','level']);var rooms=pick(o,['rooms','bedrooms','beds','roomCount']);var baths=pick(o,['baths','bathrooms','bathroomCount']);var items=[];if(compound)items.push('<span class="sa-spec-compound"><b>الكمبوند:</b> '+esc(compound)+'</span>');if(num(area)>0)items.push('<span><b>المساحة:</b> '+esc(String(num(area)))+'م</span>');if(floor&&(num(floor)>0||isNaN(parseFloat(floor))))items.push('<span><b>الدور:</b> '+esc(floor)+'</span>');if(num(rooms)>0)items.push('<span><b>عدد الغرف:</b> '+esc(String(num(rooms)))+'</span>');if(num(baths)>0)items.push('<span><b>عدد الحمامات:</b> '+esc(String(num(baths)))+'</span>');return items.join('')}
function apply(list){style();document.querySelectorAll('#flatsGrid article.card,#flatsGrid .card').forEach(function(card){var code=(card.getAttribute('data-id')||'').trim();var titleEl=card.querySelector('.card-title,h3');var title=titleEl?titleEl.textContent.trim():'';var o=null;list.forEach(function(x){if(o)return;var ids=[x.id,x.code,x._doc].map(function(v){return String(v||'').trim()});if(code&&ids.indexOf(code)>-1)o=x});if(!o)return;var html=specsHtml(o);if(!html)return;var body=card.querySelector('.card-body')||card;var existing=body.querySelector('.sa-outside-specs');if(!existing||existing.getAttribute('data-sa-html')!==html){if(existing)existing.remove();var div=document.createElement('div');div.className='sa-outside-specs';div.setAttribute('data-sa-html',html);div.innerHTML=html;var old=body.querySelector('.card-specs');var price=body.querySelector('.card-price-line');var actions=body.querySelector('.card-actions');if(old&&old.parentNode)old.parentNode.insertBefore(div,old);else if(price&&price.parentNode)price.parentNode.insertBefore(div,price);else if(actions&&actions.parentNode)actions.parentNode.insertBefore(div,actions);else body.appendChild(div)}var oldSpecs=body.querySelector('.card-specs');if(oldSpecs&&oldSpecs.style.display!=='none')oldSpecs.style.display='none';var compound=pick(o,['compound','compoundName','project','projectName']);var district=pick(o,['district','areaName','region','city']);var loc=body.querySelector('.card-loc');if(loc&&compound&&district&&loc.textContent.trim()!==district)loc.textContent=district})}
var data=null;function run(){if(data){apply(data);return}fetch('https://firestore.googleapis.com/v1/projects/shary-aqar/databases/(default)/documents/properties?pageSize=100').then(function(r){return r.json()}).then(function(j){data=(j.documents||[]).map(parse);apply(data)}).catch(function(){})}
function start(){style();run();[600,1600,3500,7000].forEach(function(t){setTimeout(run,t)});var grid=document.getElementById('flatsGrid');if(grid&&window.MutationObserver){var timer=null;new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(run,250)}).observe(grid,{childList:true,subtree:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* v43: remove purpose filter; restore outside specs labels in order, hide zero/missing. */
(function(){if(window.__saV43)return;window.__saV43=1;var css='#purposeChips{display:none!important}.sa-outside-specs{display:grid!important;grid-template-columns:1fr 1fr;gap:6px 14px;padding:10px 0 2px;margin-top:4px;border-top:1px dashed #e6dfd2;font-size:13.5px;line-height:1.7;color:#16232f}.sa-outside-specs b{color:#8a6d00;font-weight:800}.sa-outside-specs .sa-spec-compound{grid-column:1/-1}';function style(){if(document.head&&!document.getElementById('saV43Style')){var s=document.createElement('style');s.id='saV43Style';s.textContent=css;document.head.appendChild(s)}}function hidePurpose(){var c=document.getElementById('purposeChips');if(c)c.style.display='none';var s=document.getElementById('fPurpose');if(s){if(s.value)s.value='';var p=s.parentElement;if(p&&p.querySelectorAll('select,input').length===1)p.style.display='none';else{s.style.display='none';var l=s.previousElementSibling;if(l)l.style.display='none'}}}function val(v){if(!v)return'';if(v.stringValue!==undefined)return v.stringValue;if(v.integerValue!==undefined)return v.integerValue;if(v.doubleValue!==undefined)return v.doubleValue;if(v.booleanValue!==undefined)return v.booleanValue;return''}function parse(doc){var f=doc.fields||{},o={_doc:(doc.name||'').split('/').pop()};Object.keys(f).forEach(function(k){o[k]=val(f[k])});return o}function pick(o,keys){for(var i=0;i<keys.length;i++){var v=o[keys[i]];if(v!==undefined&&v!==null&&String(v).trim()!=='')return String(v).trim()}return''}function num(v){var n=parseFloat(String(v).replace(/[^0-9.]/g,''));return isNaN(n)?0:n}function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}function specsHtml(o){var compound=pick(o,['compound','compoundName','project','projectName']);var area=pick(o,['area','size','areaM2','squareMeters']);var floor=pick(o,['floor','floorNumber']);var rooms=pick(o,['rooms','bedrooms','beds']);var baths=pick(o,['bathrooms','baths','wc']);var rows=[];if(compound)rows.push('<span class="sa-spec-compound"><b>الكمبوند:</b> '+esc(compound)+'</span>');if(num(area)>0)rows.push('<span><b>المساحة:</b> '+esc(area)+'م²</span>');if(num(floor)>0)rows.push('<span><b>الدور:</b> '+esc(floor)+'</span>');if(num(rooms)>0)rows.push('<span><b>عدد الغرف:</b> '+esc(rooms)+'</span>');if(num(baths)>0)rows.push('<span><b>عدد الحمامات:</b> '+esc(baths)+'</span>');return rows.join('')}function apply(list){style();hidePurpose();document.querySelectorAll('#flatsGrid article.card,#flatsGrid .card').forEach(function(card){var code=(card.getAttribute('data-id')||'').trim();var o=null;list.forEach(function(x){var ids=[x.id,x.code,x._doc].map(function(v){return v==null?'':String(v)});if(code&&ids.indexOf(code)>-1)o=x});if(!o)return;var html=specsHtml(o);if(!html)return;var native=card.querySelector('.card-specs');if(native)native.style.display='none';var box=card.querySelector('.sa-outside-specs');if(!box){box=document.createElement('div');box.className='sa-outside-specs';var price=card.querySelector('.card-price-line,.card-price,.price-line');if(price&&price.parentNode)price.parentNode.insertBefore(box,price);else{var body=card.querySelector('.card-body')||card;body.appendChild(box)}}if(box.dataset.saHtml!==html){box.innerHTML=html;box.dataset.saHtml=html}})}var data=null;function run(){hidePurpose();if(data){apply(data);return}fetch('https://firestore.googleapis.com/v1/projects/shary-aqar/databases/(default)/documents/properties?pageSize=100').then(function(r){return r.json()}).then(function(j){data=(j.documents||[]).map(parse);apply(data)}).catch(function(){})}function start(){style();run();setInterval(run,1200)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();})();

/* v44: specs via MutationObserver + timeout loop. */
(function(){if(window.__saV44)return;window.__saV44=1;function val(v){if(!v)return'';if(v.stringValue!==undefined)return v.stringValue;if(v.integerValue!==undefined)return v.integerValue;if(v.doubleValue!==undefined)return v.doubleValue;return''}function parse(d){var f=d.fields||{},o={_doc:(d.name||'').split('/').pop()};Object.keys(f).forEach(function(k){o[k]=val(f[k])});return o}function pick(o,ks){for(var i=0;i<ks.length;i++){var v=o[ks[i]];if(v!==undefined&&v!==null&&String(v).trim()!=='')return String(v).trim()}return''}function num(v){var n=parseFloat(String(v).replace(/[^0-9.]/g,''));return isNaN(n)?0:n}function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}function html(o){var c=pick(o,['compound','compoundName','project']);var a=pick(o,['area','size']);var f=pick(o,['floor','floorNumber']);var r=pick(o,['rooms','bedrooms']);var b=pick(o,['bathrooms','baths']);var rows=[];if(c)rows.push('<span class="sa-spec-compound"><b>الكمبوند:</b> '+esc(c)+'</span>');if(num(a)>0)rows.push('<span><b>المساحة:</b> '+esc(a)+'م²</span>');if(num(f)>0)rows.push('<span><b>الدور:</b> '+esc(f)+'</span>');if(num(r)>0)rows.push('<span><b>عدد الغرف:</b> '+esc(r)+'</span>');if(num(b)>0)rows.push('<span><b>عدد الحمامات:</b> '+esc(b)+'</span>');return rows.join('')}var data=null,busy=false;function apply(){if(!data)return;document.querySelectorAll('#flatsGrid .card').forEach(function(card){var code=(card.getAttribute('data-id')||'').trim();var o=null;data.forEach(function(x){var ids=[x.id,x.code,x._doc].map(function(v){return v==null?'':String(v)});if(code&&ids.indexOf(code)>-1)o=x});if(!o)return;var h=html(o);if(!h)return;var n=card.querySelector('.card-specs');if(n)n.style.display='none';var box=card.querySelector('.sa-outside-specs');if(!box){box=document.createElement('div');box.className='sa-outside-specs';var p=card.querySelector('.card-price-line');if(p&&p.parentNode)p.parentNode.insertBefore(box,p);else card.appendChild(box)}if(box.dataset.saHtml!==h){box.innerHTML=h;box.dataset.saHtml=h}})}function load(){if(data){apply();return}if(busy)return;busy=true;fetch('https://firestore.googleapis.com/v1/projects/shary-aqar/databases/(default)/documents/properties?pageSize=100').then(function(r){return r.json()}).then(function(j){data=(j.documents||[]).map(parse);busy=false;apply()}).catch(function(){busy=false})}function start(){load();[300,800,1500,3000,6000,10000].forEach(function(t){setTimeout(load,t)});var grid=document.getElementById('flatsGrid');if(grid&&window.MutationObserver){new MutationObserver(function(){load()}).observe(grid,{childList:true})}var n=0;(function loop(){load();if(++n<40)setTimeout(loop,1500)})()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();})();
