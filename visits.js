// Counts a visit. Sends one fixed name for the site and nothing else: no cookies, no page address, no details.
(function(){try{
var c='enrapt',l=location,n=navigator;
if(!/^(www\.)?enrapt\.io$/.test(l.hostname)||n.webdriver||window!==window.top)return;
var i=new Image();i.referrerPolicy='no-referrer';
i.src='https://'+c+'.goatcounter.com/count?p='+(/^\/liquor-license-radar(\/|$)/.test(l.pathname)?'/radar':'/enrapt')+'&rnd='+Math.random().toString(36).slice(2,8);
}catch(e){}})();
