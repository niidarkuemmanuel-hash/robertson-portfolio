const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = fs.readFileSync(path.join(__dirname,'../js/analytics.js'),'utf8');
function run({host='robertson-portfolio.netlify.app',start=null,pathname='/',storageBlocked=false}={}) {
  const elements = Object.fromEntries(['settings','status','panel','allow','decline'].map(k=>[k,{hidden:true,listeners:{},focus(){},addEventListener(n,fn){this.listeners[n]=fn;}}]));
  const tags=[],cookies=[],events={};
  let entry=start?JSON.stringify(start):null,reloads=0;
  const localStorage={getItem(){if(storageBlocked)throw Error();return entry;},setItem(k,v){if(storageBlocked)throw Error();entry=v;}};
  const location={protocol:'https:',hostname:host,pathname,href:'https://'+host+pathname+'?email=example%40example.com',reload(){reloads++;}};
  const document={querySelector:s=>elements[s.match(/data-analytics-(\w+)/)[1]],createElement:()=>({}),head:{append:t=>tags.push(t)},referrer:'https://example.org/?email=private',get cookie(){return '_ga=abc; _ga_X=def; unrelated=x';},set cookie(v){cookies.push(v);}};
  const window={addEventListener:(n,fn)=>events[n]=fn};
  vm.runInNewContext(code,{window,document,location,localStorage,URL});
  return {elements,tags,cookies,window,events,get entry(){return JSON.parse(entry)},get reloads(){return reloads},click:k=>elements[k].listeners.click()};
}
let v=run(); assert.equal(v.tags.length,0);assert.equal(v.elements.panel.hidden,false);assert.equal(v.window['ga-disable-G-8KYX2CW379'],true);
v.click('decline');assert.equal(v.tags.length,0);assert.equal(v.entry.choice,'decline');assert.equal(v.elements.panel.hidden,true);
v.click('settings');v.click('allow');assert.equal(v.tags.length,1);assert.equal(v.entry.choice,'allow');
const commands=v.window.dataLayer.map(a=>Array.from(a));const config=commands.find(a=>a[0]==='config');
assert.equal(config[1],'G-8KYX2CW379');assert.equal(config[2].page_location,'https://robertson-portfolio.netlify.app/');assert.equal(config[2].page_referrer,'https://example.org/');
assert.equal(commands[0][2].analytics_storage,'denied');assert.equal(commands[1][2].analytics_storage,'granted');assert.equal(commands[1][2].ad_storage,'denied');
v.click('settings');v.click('allow');assert.equal(v.tags.length,1);v.click('settings');v.click('decline');assert.equal(v.window['ga-disable-G-8KYX2CW379'],true);assert.equal(v.reloads,1);assert(v.cookies.some(c=>c.startsWith('_ga=;')));assert(!v.cookies.some(c=>c.startsWith('unrelated=')));
const stamp=Date.now();assert.equal(run({start:{choice:'allow',at:stamp}}).tags.length,1);assert.equal(run({start:{choice:'decline',at:stamp}}).tags.length,0);
assert.equal(run({start:{choice:'allow',at:stamp-181*86400000}}).tags.length,0);
assert.equal(run({host:'draft--robertson-portfolio.netlify.app',start:{choice:'allow',at:stamp}}).tags.length,0);
assert.equal(run({pathname:'/privacy.html',start:{choice:'allow',at:stamp}}).tags.length,0);
assert.equal(run({storageBlocked:true}).tags.length,0);
console.log('PASS: default refusal, consent persistence, tag deduplication, withdrawal, cookie cleanup, ad denial, URL sanitation, expiry, draft/privacy exclusions and blocked storage');
