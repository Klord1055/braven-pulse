import vm from 'node:vm';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const source=fs.readFileSync(new URL('../Braven_Pulse_v2.0.0.html',import.meta.url),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const nodes=new Map();
const el=id=>{
 if(!nodes.has(id)) nodes.set(id,{value:'',addEventListener(k,fn){this[k]=fn},setAttribute(){},appendChild(){},focus(){},scrollIntoView(){},classList:{add(){},remove(){}},querySelector:()=>null,querySelectorAll:()=>[],style:{},innerHTML:''});
 return nodes.get(id);
};
const context={document:{getElementById:el,createElement:()=>el('created'),querySelector:s=>el(s),querySelectorAll:()=>[],addEventListener(){}},console,window:{},setTimeout(){}};
vm.runInNewContext(source.replace('let state = loadState();','let state = loadState(); globalThis.inspect=()=>state; globalThis.open=t=>{state.activeTab=t;render()};'),context);
const html=()=>el('appRoot').innerHTML;
const click=id=>{assert.ok(html().includes('id="'+id+'"'),id);el(id).click()};
const sample=i=>el('sampleChoice').change({target:{value:i}});
const review=()=>{
 el('rawNoteInput').value=context.inspect().intakeDraft.rawNote;
 click('extractBtn');
 assert.ok(html().includes('Check the profile'));
 for(const [,id,val] of html().matchAll(/<input id="(f_\w+)"[^>]*? value="([^"]*)"/g)) el(id).value=val;
 for(const [,id,body] of html().matchAll(/<select id="(f_\w+)"[^>]*>([\s\S]*?)<\/select>/g)) el(id).value=body.match(/value="([^"]+)" selected/)?.[1]||'';
};
assert.ok(html().includes('bp-plain-numbers'));assert.ok(!html().includes('bp-pie-chart'));assert.ok(html().includes('<h1>Overview</h1>'));assert.ok(html().includes('Open Fellow queue'));assert.ok(html().includes('Who needs help first'));context.open('intake');assert.ok(!html().includes('Example loaded'));
assert.ok(html().includes('Add a check-in'));
for (const i of [0,1,2,3]){
 sample(i);assert.ok(html().includes('Example loaded'));review();
 const name=el('f_name').value;
 if(!i){
  el('f_major').value='Finance & Economics';click('backNote');review();
  assert.match(html(),/Finance &amp; Economics/);
  el('f_name').value='';click('saveProfileBtn');assert.ok(html().includes('Fix before saving'));
  el('f_name').value=name;context.inspect().queueTierFilter='watchlist';
 }
 click('saveProfileBtn');
 assert.equal(context.inspect().activeTab,'queue');
 assert.equal(context.inspect().selectedFellowId,'DEMO-'+(1009+i));
 assert.ok(html().includes(name));
 if(i===3){assert.ok(html().includes('id="messageDraftInput"'));assert.ok(html().includes('Fixed template, not AI'));assert.ok(!html().includes('Drafting is off'))}
 if(i===0){assert.ok(html().includes('id="approveDraftBtn"'));el('messageDraftInput').value=html().match(/<textarea id="messageDraftInput"[^>]*>([^<]+)/)[1];click('approveDraftBtn'); assert.equal(context.inspect().fellows.at(-1).approval_status,'approved')}
 console.log('PASS',name,el('f_cold').value,el('f_warm').value);
 context.open('intake');
}
sample(0);review();click('saveProfileBtn');
assert.ok(html().includes('dupUpdateExistingBtn'));assert.ok(html().includes('Existing:'));assert.ok(html().includes('will change')||html().includes('New:'));assert.equal(context.inspect().fellows.length,12);
console.log('PASS duplicate warning');
// Drive dashboard events through the same handlers as the standalone file.
const listeners = new Map();
context.document.querySelectorAll = selector=>{
 if(selector!=='[data-scope],[data-open]' && selector!=='.caseRow')return [];
 const attr=selector==='.caseRow'?'select-fellow':'scope|open';
 return Array.from(html().matchAll(new RegExp('data-('+attr+')="([^"]+)"','g')),([,key,id])=>({
 dataset:{[key==='select-fellow'?'selectFellow':key]:id},
 addEventListener(_,fn){listeners.set(key+id,fn)}
 }));
};
el('findFellow').setSelectionRange=()=>{};
context.open('home');
const count=k=>Number(html().match(new RegExp('data-count="'+k+'"[^]*?<strong>([0-9]+)'))[1]);
const prior=count('week');
context.open('queue');el('scope').change({target:{value:'waiting'}});assert.ok(html().includes('Showing: Waiting for staff OK'));assert.ok(!html().includes('Campus scope:'));assert.ok(html().includes('>Find a person</label>'));assert.ok(html().includes('bp-facts-row'));
assert.ok(html().includes('data-select-fellow="DEMO-1008"'));
listeners.get('select-fellowDEMO-1001')();
el('messageDraftInput').value='Can we meet?';
click('approveDraftBtn');
assert.equal(context.inspect().selectedFellowId,'DEMO-1001');
el('messageDraftInput').input({target:{value:'Can we meet Friday?'}});
assert.equal(context.inspect().fellows[0].approval_status,'pending');
const search=value=>el('findFellow').input({target:{value,selectionStart:value.length}});
search('DEMO-1002');assert.match(html(),/1 Fellow<\/span>/);
search('not-a-real-fellow');assert.match(html(),/No results/);
search('mAyA');assert.equal(context.inspect().selectedFellowId,'DEMO-1001');
el('followUpSelect').change({target:{value:'closed'}});
context.open('home');assert.equal(count('week'),prior+1);
context.open('queue');el('scope').change({target:{value:'week'}});assert.match(html(),/data-select-fellow="DEMO-1001"/);
listeners.get('select-fellowDEMO-1001')();el('followUpSelect').change({target:{value:'replied'}});
context.open('home');assert.equal(count('week'),prior);
const first=html().match(/data-open="([^"]+)"/)[1];
listeners.get('open'+first)();assert.equal(context.inspect().selectedFellowId,first);
assert.ok(html().includes('id="messageDraftInput"'));
context.inspect().queueSort='name';context.open('queue');
assert.ok(html().includes('id="queueSort"'));
const sortedNames=[...html().matchAll(/data-select-fellow="[^"]+" aria-current="(?:true|false)"><span class="bp-avatar"[^>]*>[^<]+<\/span><span class="bp-person-text"><b>([^<]+)<\/b>/g)].map(m=>m[1]);
assert.ok(sortedNames.length>0);assert.ok(html().includes('class="bp-avatar"'));
assert.deepEqual(sortedNames,[...sortedNames].sort((a,b)=>a.localeCompare(b)));
context.inspect().queueSort='priority';context.open('queue');
console.log('PASS queue sort by name');
console.log('PASS dashboard links, search, approval reset, completion and reopening, every case draftable');

context.inspect().partnerRequests.push({id:'REQ-T',org:'Example Partner',community:'Finance',note:'Coffee chats'});
context.inspect().aggregateMode='partner';context.open('aggregate');
assert.ok(html().includes('Log a partner request (staff only)'));
assert.ok(html().includes('data-partner-edit="REQ-T"'));
assert.ok(html().includes('<strong>1</strong><span>Partner requests saved by staff</span>'));
context.open('runbook');
assert.equal([...html().matchAll(/data-map-idx=/g)].length,15);
assert.ok(html().includes('Queue search and filters do not apply'));
assert.ok(!html().includes('Download group report (CSV)')); // Reports is the one place for it
assert.ok(html().includes('Seed Loaded'));
console.log('PASS partner exact count, export mappings, activity labels');
