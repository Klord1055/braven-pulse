// Braven Pulse v2.5.0 core logic. Staff workspace, synthetic records only.
// Four pages: Overview, Fellows, Outcomes, Administration.
// Drafts are fixed templates, not AI. Reviewing sends nothing. No safety block.
// One source of truth: normalizeFellow derives status/journey/review/follow-up consistently.
export const VERSION = '2.5.0';
export const SMALL_GROUP_MIN = 5;
export const JOURNEY_STAGES = ['Exploring','Preparing','Applying','Interviewing','Opportunity secured','Career progression'];
export const todayIso = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
export function addDaysIso(iso, days){ const d=new Date(iso+'T12:00:00'); d.setDate(d.getDate()+days); return todayIso(d); }
export const isSynthetic = f => Boolean(f && f.is_synthetic===true && String(f.fellow_id||'').startsWith('DEMO-'));
export function normalizeFellow(f){
  const out={...(f||{})};
  if(['internship_secured','job_offer','closed'].includes(out.follow_up_status))out.internship_status='secured';
  else if(out.follow_up_status==='interview'&&out.internship_status!=='secured')out.internship_status='interviewing';
  else if(out.internship_status==='secured'&&!['job_offer','closed'].includes(out.follow_up_status))out.follow_up_status='internship_secured';
  else if(out.internship_status==='interviewing'&&['not_started','unknown','contacted','replied'].includes(out.follow_up_status))out.follow_up_status='interview';
  out.review_status=out.approval_status==='approved'?'reviewed':out.approval_status==='rejected'?'needs_changes':'waiting_for_review';
  out.action_completed=Boolean(out.action_completed);
  out.follow_up_completion=out.action_completed?'Completed':(out.follow_up_completion==='Completed'?'In progress':out.follow_up_completion||'In progress');
  if(!out.action_completed)out.action_completed_at=null;
  return out;
}
export function plainStatusFor(f, tier){
  if(f.internship_status==='secured'||['internship_secured','job_offer','closed'].includes(f.follow_up_status)) return 'Opportunity secured';
  if(['urgent','watchlist'].includes(tier)||['none','unknown'].includes(f.internship_status)) return 'Needs support';
  return 'Making progress';
}
export function journeyStage(f){
  if(f.follow_up_status==='job_offer') return 'Career progression';
  if(f.internship_status==='secured'||f.follow_up_status==='internship_secured') return 'Opportunity secured';
  if(f.internship_status==='interviewing'||f.follow_up_status==='interview') return 'Interviewing';
  if((f.cold_applications_count||0)>=3) return 'Applying';
  if(f.internship_status==='searching'||(f.cold_applications_count||0)>0) return 'Preparing';
  return 'Exploring';
}
export function daysBetween(a,b){ if(!a||!b) return null; const ms=Date.parse(b)-Date.parse(a); return Number.isFinite(ms)?Math.floor(ms/86400000):null; }
export function evaluateNeeds(f, rules={}){
  const referenceDate=rules.referenceDate||todayIso(), staleDays=rules.staleTouchpointDays??30;
  const days=daysBetween(f.last_touchpoint_date,referenceDate), stale=days!==null&&days>=staleDays, reasons=[];
  let tier='routine_follow_up';
  if(f.graduation_year<=2027&&f.internship_status==='none'&&f.warm_intros_count===0){tier='urgent';reasons.push(`Graduating in ${f.graduation_year}, no internship yet, and no introductions.`);}
  else if(f.graduation_year<=2027&&f.internship_status==='none'&&stale){tier='urgent';reasons.push(`Graduating in ${f.graduation_year}, no internship yet, and no check-in for ${days} days.`);}
  else if((f.cold_applications_count||0)>=10&&f.warm_intros_count===0&&f.internship_status!=='secured'){tier='watchlist';reasons.push(`${f.cold_applications_count} applications sent and no introductions yet.`);}
  else if(stale&&f.internship_status!=='secured'){tier='watchlist';reasons.push(`No check-in for ${days} days and no internship yet.`);}
  else if(f.internship_status==='secured'||f.internship_status==='interviewing'){tier='ready_next_step';reasons.push(f.internship_status==='secured'?'Internship secured. Check what help they want next.':'Interviewing now. Help them prepare.');}
  else reasons.push('Search is moving. Keep checking in.');
  const overridden=Boolean(f.override_tier);
  if(overridden){ tier=f.override_tier; reasons.unshift(`Staff set this to ${plainStatusFor(f,tier)}: ${f.override_reason||'No reason provided'}.`); }
  return {tier,computedTier:overridden?undefined:tier,isOverridden:overridden,reasons,daysSinceTouchpoint:days,plainStatus:plainStatusFor(f,tier),journey:journeyStage(f)};
}
export function draftIntervention(f){
  const first=String(f.preferred_name||'there').trim().split(/\s+/)[0];
  return {suppressed:false,messageDraft:`Hi ${first}, checking in. Your next step is: ${nextStepFor(f)}. Can we get that done by ${dueFor(f)}? Reply here and tell me how it goes.`.slice(0,240)};
}
export const goalFor=f=>f.goal||`Secure a ${f.career_community&&f.career_community!=='Unknown'?f.career_community.toLowerCase()+' ':''}internship or strong first job`;
export const barrierFor=f=>(f.blockers&&f.blockers.length)?f.blockers.join('; '):'No barrier recorded';
export const helpGivenFor=f=>f.help_given||(f.approval_status==='approved'?'Message reviewed by staff (not sent by the app)':'No support recorded yet');
export function nextStepFor(f){
  if(f.next_step) return f.next_step;
  const b=barrierFor(f).toLowerCase();
  if(b.includes('warm')||b.includes('introduction')) return 'Ask for 2 warm introductions';
  if(b.includes('interview')) return 'Schedule interview practice';
  if(b.includes('role')||b.includes('target')) return 'Pick 5 target roles';
  if(b.includes('missing')) return 'Confirm internship status and applications';
  if(f.internship_status==='secured') return 'Confirm start date and first-week plan';
  if(f.internship_status==='interviewing') return 'Prepare for the next interview';
  return 'Check in and agree the next step';
}
export const dueFor=f=>f.next_step_due||addDaysIso(todayIso(),7);
export const isDueSoon=f=>plainStatusFor(f)!=='Opportunity secured'&&!f.action_completed&&dueFor(f)<=addDaysIso(todayIso(),7);
export function enrichFellow(f,i=0){
  return normalizeFellow({...f,goal:goalFor(f),help_given:helpGivenFor(f),next_step:nextStepFor(f),
    next_step_due:f.next_step_due||addDaysIso(todayIso(),[-3,2,5,9,14,21][i%6]),
    action_owner:f.action_owner||['Staff','Fellow','Leadership Coach'][i%3],
    action_completed:Boolean(f.action_completed),action_completed_at:f.action_completed_at||null,
    last_interaction_date:f.last_interaction_date||f.last_touchpoint_date||null,
    response_status:f.response_status||'Not contacted yet',sessions_attended:f.sessions_attended??(4+(i%7)),
    sessions_missed:f.sessions_missed??(i%4),mentorship_status:f.mentorship_status||(i%3===0?'Mentor matched':'No mentor yet'),
    coaching_status:f.coaching_status||(i%2===0?'Leadership Coach active':'Coach check-in due'),
    follow_up_completion:f.follow_up_completion||'In progress'});
}
const SEED=[
 ['DEMO-1001','Maya R.',2027,'Finance','Finance','none',0,12,'2026-12-10',['No warm introductions','Unsure which finance roles to target']],
 ['DEMO-1002','Jordan K.',2027,'Computer Science','Technology','interviewing',2,5,'2026-12-18',['Needs interview practice']],
 ['DEMO-1003','Ari S.',2028,'Public Health','Healthcare','searching',1,3,'2026-12-15',['Needs role clarity']],
 ['DEMO-1004','Taylor M.',2027,'Business Administration','Business & Operations','unknown',null,null,null,['Missing internship details']],
 ['DEMO-1005','Sam P.',2028,'Finance','Finance','secured',3,8,'2026-12-20',[]],
 ['DEMO-1006','Casey L.',2027,'Business Administration','Business & Operations','none',1,10,'2026-11-01',['Needs updated target list']],
 ['DEMO-1007','Devon T.',2027,'Finance','Finance','searching',0,16,'2026-12-08',['High cold applications with no responses','No warm introductions']],
 ['DEMO-1008','Morgan V.',2027,'Computer Science','Technology','none',null,null,'2026-12-22',['Needs help choosing next steps']],
];
export function makeCohort(today=todayIso()){
  const seeds=SEED.map((x,i)=>enrichFellow({fellow_id:x[0],preferred_name:x[1],campus:'Campus',cohort:x[2]+' Cohort',graduation_year:x[2],major:x[3],career_community:x[4],internship_status:x[5],warm_intros_count:x[6],cold_applications_count:x[7],last_touchpoint_date:x[8],blockers:x[9],source_note:'Synthetic practice record.',follow_up_status:x[0]==='DEMO-1005'?'internship_secured':x[0]==='DEMO-1002'?'interview':'not_started',approval_status:'pending',override_tier:null,override_reason:'',is_synthetic:true,last_updated:new Date().toISOString()},i));
  const first=['Alex','Bailey','Cameron','Dana','Ellis','Finley','Gray','Harper','Indigo','Jules','Kai','Logan','Micah','Noor','Oakley','Parker','Quinn','Reese','Skyler','Tatum','Uma','Vale','Wren','Yael','Zion','Amari','Blair','Cleo','Dorian','Emery','Frankie','Gemma','Hollis','Imani','Jaden','Kira','Lane','Marlowe','Nia','Omar','Priya','Rami','Sasha','Tariq','Umar','Vera'];
  const tracks=[['Finance','Finance'],['Technology','Computer Science'],['Healthcare','Public Health'],['Business & Operations','Business Administration'],['Public Policy & Law','Political Science'],['Education & Nonprofit','Education']];
  const statuses=[...Array(17).fill('secured'),...Array(21).fill('interviewing'),...Array(33).fill('searching'),...Array(17).fill('none'),...Array(4).fill('unknown')];
  const blockers={secured:[],interviewing:['Needs interview practice'],searching:['No warm introductions','Unsure which roles to pick','Applications but no answers','Resume not ready'],none:['No warm introductions','No applications yet','Needs help choosing next steps'],unknown:['Missing internship details']};
  const generated=[];
  for(let i=0;i<92;i++){
    const status=statuses[(i*37)%92],track=tracks[(i*5)%tracks.length],grad=i%3===2?2028:2027,pool=blockers[status];
    generated.push(enrichFellow({fellow_id:'DEMO-'+(1101+i),preferred_name:first[i%first.length]+' '+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[(i*7+Math.floor(i/first.length)*11)%26]+'.',
      campus:['North Campus','South Campus','West Campus'][i%3],cohort:grad+' Cohort',graduation_year:grad,major:track[1],career_community:track[0],
      internship_status:status,warm_intros_count:status==='unknown'?null:(i*3)%6,cold_applications_count:status==='unknown'?null:(i*7)%24,
      last_touchpoint_date:addDaysIso(today,-(2+(i*11)%68)),blockers:pool.length?[pool[i%pool.length]]:[],source_note:'Synthetic practice record.',
      follow_up_status:status==='secured'?(i%4===0?'job_offer':'internship_secured'):status==='interviewing'?'interview':i%5===0?'replied':i%4===0?'contacted':'not_started',
      approval_status:i%5===0?'approved':'pending',override_tier:null,override_reason:'',is_synthetic:true,last_updated:new Date().toISOString()},i+8));
  }
  return [...seeds,...generated];
}
export function searchFellows(fellows,query,scope='all',opts={}){
  const q=String(query||'').trim().toLowerCase();
  return fellows.filter(f=>{
    const ev=evaluateNeeds(f),plain=ev.plainStatus;
    if(scope==='needs'&&plain!=='Needs support')return false;
    if(scope==='making'&&plain!=='Making progress')return false;
    if(scope==='secured'&&plain!=='Opportunity secured')return false;
    if(scope==='due'&&!isDueSoon(f))return false;
    if(opts.campus&&opts.campus!=='ALL'&&f.campus!==opts.campus)return false;
    if(opts.cohort&&opts.cohort!=='ALL'&&f.cohort!==opts.cohort)return false;
    if(opts.stage&&opts.stage!=='ALL'&&journeyStage(f)!==opts.stage)return false;
    return !q||[f.preferred_name,f.major,f.cohort,f.career_community,plain,journeyStage(f)].join(' ').toLowerCase().includes(q);
  });
}
export function sortFellows(fellows,mode='priority'){
  const rank=f=>({'Needs support':0,'Making progress':1,'Opportunity secured':2}[plainStatusFor(f,evaluateNeeds(f).tier)]);
  return [...fellows].sort((a,b)=>{
    if(mode==='name')return a.preferred_name.localeCompare(b.preferred_name);
    if(mode==='recent')return String(b.last_touchpoint_date||'').localeCompare(String(a.last_touchpoint_date||''));
    if(mode==='next')return dueFor(a).localeCompare(dueFor(b));
    if(mode==='graduation')return (a.graduation_year||9999)-(b.graduation_year||9999);
    return rank(a)-rank(b)||dueFor(a).localeCompare(dueFor(b))||a.fellow_id.localeCompare(b.fellow_id);
  });
}
export function suppressSmallCells(counts,min=SMALL_GROUP_MIN){
  const cells={};let suppressedCount=0;
  for(const [k,v] of Object.entries(counts||{})){ if(v>0&&v<min){cells[k]={count:null,suppressed:true,display:'Hidden: group smaller than '+min};suppressedCount++;} else cells[k]={count:v,suppressed:false,display:String(v)}; }
  return {cells,suppressedCount,minGroupSize:min};
}
function protect(raw,min){ if(Object.values(raw).some(n=>n>0&&n<min)) return {cells:Object.fromEntries(Object.keys(raw).map(k=>[k,{count:null,suppressed:true,display:'Hidden: group smaller than '+min}])),suppressedCount:Object.keys(raw).length,dimensionSuppressed:true}; return suppressSmallCells(raw,min); }
export function sanitizeAggregate(fellows,rules={}){
  const min=Math.max(5,rules.smallCellMinSize||5),byCampus={},byCohort={},byCareer={},pipeline={secured:0,interviewing:0,searching:0,none:0,unknown:0},barriers={};
  let approved=0,followUps=0,internships=0,offers=0,interviewing=0,progressing=0,needs=0,secured=0,engaged=0,support=0,supportInterview=0,supportOffer=0;
  for(const rawF of fellows){ const f=normalizeFellow(rawF);
    byCampus[f.campus]=(byCampus[f.campus]||0)+1;byCohort[f.cohort]=(byCohort[f.cohort]||0)+1;byCareer[f.career_community]=(byCareer[f.career_community]||0)+1;
    pipeline[f.internship_status]=(pipeline[f.internship_status]||0)+1;
    for(const b of f.blockers||[]) barriers[b]=(barriers[b]||0)+1;
    const plain=plainStatusFor(f,evaluateNeeds(f,rules).tier);
    if(plain==='Needs support')needs++;else if(plain==='Making progress')progressing++;else secured++;
    if(f.approval_status==='approved')approved++;
    if(!['not_started','unknown'].includes(f.follow_up_status))followUps++;
    if(f.internship_status==='secured'||f.follow_up_status==='internship_secured')internships++;
    if(f.follow_up_status==='job_offer')offers++;
    if(f.internship_status==='interviewing'||f.follow_up_status==='interview')interviewing++;
    if(['contacted','replied','referred','internship_lead','interview','meeting_scheduled'].includes(f.follow_up_status))engaged++;
    const supported=f.approval_status==='approved'||!['not_started','unknown'].includes(f.follow_up_status);
    if(supported){support++;if(f.internship_status==='interviewing')supportInterview++;if(f.internship_status==='secured'||['internship_secured','job_offer'].includes(f.follow_up_status))supportOffer++;}
  }
  const dims=[protect(byCampus,min),protect(byCohort,min),protect(byCareer,min),protect(pipeline,min),protect(barriers,min)];
  return {totalFellows:fellows.length,smallCellMinSize:min,messagesReviewed:approved,completedFollowUps:followUps,
    internshipsSecured:internships,jobOffers:offers,interviewingNow:interviewing,
    progressing,needsSupport:needs,opportunitiesSecured:secured,engaged,supportProvided:support,supportThenInterview:supportInterview,supportThenOffer:supportOffer,
    byCampus:dims[0].cells,byCohort:dims[1].cells,byCareerCommunity:dims[2].cells,internshipPipeline:dims[3].cells,blockerCategories:dims[4].cells,
    totalSuppressedCells:dims.reduce((a,d)=>a+d.suppressedCount,0)};
}
export function findDuplicates(candidate,fellows){
  const byId=fellows.find(f=>f.fellow_id===candidate.fellow_id);
  if(byId)return{hasDuplicate:true,matchType:'exact_id',matchedFellow:byId};
  const byName=fellows.find(f=>f.preferred_name.toLowerCase()===String(candidate.preferred_name||'').toLowerCase()&&f.cohort===candidate.cohort);
  return byName?{hasDuplicate:true,matchType:'name_cohort',matchedFellow:byName}:{hasDuplicate:false};
}
export function parseCsvRows(text){
  const rows=[];let row=[],cell='',q=false;const s=String(text||'');
  for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];
    if(q){if(c==='"'&&n==='"'){cell+='"';i++;}else if(c==='"')q=false;else cell+=c;}
    else if(c==='"')q=true;else if(c===','){row.push(cell);cell='';}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&n==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}
    else cell+=c;}
  if(cell||row.length){row.push(cell);rows.push(row);}
  return rows.filter(r=>r.some(c=>c.trim()));
}
export function importCsv(text,existing=[]){
  const rows=parseCsvRows(text);if(rows.length<2)return{ok:false,imported:[],duplicates:[],errors:['CSV must include a header row and at least one data row.']};
  const headers=rows[0].map(h=>h.trim().toLowerCase()),imported=[],duplicates=[],errors=[],seen=[...existing];
  for(let r=1;r<rows.length;r++){
    const raw={};headers.forEach((h,i)=>raw[h]=(rows[r][i]||'').trim());
    if(!(raw.is_synthetic==='true'&&String(raw.fellow_id||'').startsWith('DEMO-'))){errors.push(`Row ${r+1}: only synthetic practice records are accepted.`);continue;}
    const f=enrichFellow({fellow_id:raw.fellow_id,preferred_name:raw.preferred_name,campus:raw.campus||'Campus',cohort:raw.cohort||'',graduation_year:raw.graduation_year?Number(raw.graduation_year):null,major:raw.major||null,career_community:raw.career_community||'Unknown',internship_status:raw.internship_status||'unknown',warm_intros_count:raw.warm_intros_count===''?null:Number(raw.warm_intros_count),cold_applications_count:raw.cold_applications_count===''?null:Number(raw.cold_applications_count),last_touchpoint_date:raw.last_touchpoint_date||null,blockers:raw.blockers?raw.blockers.split(';').map(x=>x.trim()).filter(Boolean):[],source_note:raw.source_note||'',follow_up_status:raw.follow_up_status||'not_started',approval_status:'pending',is_synthetic:true},seen.length);
    const dup=findDuplicates(f,seen);
    if(dup.hasDuplicate){duplicates.push({row:r+1,record:f,matchType:dup.matchType,matchedId:dup.matchedFellow.fellow_id});continue;}
    imported.push(f);seen.push(f);
  }
  return{ok:imported.length>0,imported,duplicates,errors};
}
const csvCell=v=>{const s=v==null?'':String(v);return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
export function exportStaffCsv(fellows){
  const cols=['preferred_name','campus','cohort','graduation_year','major','career_community','internship_status','plain_status','journey_stage','next_step','next_step_due','action_owner','review_status'];
  return [cols.join(','),...fellows.map(raw=>{const f=normalizeFellow(raw);return cols.map(c=>csvCell(c==='plain_status'?plainStatusFor(f,evaluateNeeds(f).tier):c==='journey_stage'?journeyStage(f):c==='next_step'?nextStepFor(f):c==='next_step_due'?dueFor(f):f[c])).join(',');})].join('\n');
}
export function addCheckIn(fellows,input,history=[]){
  const errors=[];
  if(!String(input.preferred_name||'').trim())errors.push('Write the name.');
  if(!String(input.source_note||'').trim())errors.push('Write the note.');
  if(errors.length)return{errors,fellows,history};
  let n=1201;while(fellows.some(f=>f.fellow_id==='DEMO-'+n))n++;
  const f=enrichFellow({fellow_id:input.fellow_id||'DEMO-'+n,preferred_name:input.preferred_name.trim(),campus:input.campus||'Campus',cohort:input.cohort||'',graduation_year:input.graduation_year||null,major:input.major||null,career_community:input.career_community||'Unknown',internship_status:input.internship_status||'unknown',warm_intros_count:input.warm_intros_count??null,cold_applications_count:input.cold_applications_count??null,last_touchpoint_date:input.last_touchpoint_date||todayIso(),blockers:input.blockers||[],source_note:input.source_note,follow_up_status:'contacted',approval_status:'pending',is_synthetic:true,last_updated:new Date().toISOString()},fellows.length);
  const dup=findDuplicates(f,fellows);
  const next=dup.hasDuplicate?fellows.map(x=>x.fellow_id===dup.matchedFellow.fellow_id?{...x,...f,fellow_id:x.fellow_id}:x):[...fellows,f];
  return{errors:[],fellow:f,fellows:next,history:[{timestamp:new Date().toISOString(),action:'CHECK_IN_SAVED',target_id:f.fellow_id,detail:`Saved check-in for ${f.preferred_name}.`},...history]};
}
export function scheduleFollowUp(fellows,id,{owner,due,next_step},history=[]){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(due||''))return{errors:['Pick a follow-up date.'],fellows,history};
  const next=fellows.map(f=>f.fellow_id===id?normalizeFellow({...f,action_owner:owner||'Staff',next_step_due:due,next_step:next_step||nextStepFor(f),action_completed:false,action_completed_at:null,follow_up_completion:'In progress'}):f);
  return{errors:[],fellows:next,history:[{timestamp:new Date().toISOString(),action:'FOLLOW_UP_SCHEDULED',target_id:id,detail:`Scheduled follow-up for ${due}. Owner: ${owner||'Staff'}.`},...history]};
}
export function completeNextAction(fellows,id,history=[]){
  const f=fellows.find(x=>x.fellow_id===id);
  const next=fellows.map(x=>x.fellow_id===id?normalizeFellow({...x,action_completed:true,action_completed_at:new Date().toISOString(),follow_up_completion:'Completed'}):x);
  return{fellows:next,history:[{timestamp:new Date().toISOString(),action:'NEXT_ACTION_COMPLETED',target_id:id,detail:`Completed next action: ${f?nextStepFor(f):''}.`},...history]};
}
export function updateProgress(fellows,id,status,history=[]){
  const next=fellows.map(f=>f.fellow_id===id?normalizeFellow({...f,follow_up_status:status,completedAt:['internship_secured','job_offer','closed'].includes(status)?new Date().toISOString():undefined}):f);
  return{fellows:next,history:[{timestamp:new Date().toISOString(),action:'PROGRESS_UPDATED',target_id:id,detail:`Updated progress to ${status}.`},...history]};
}
export const serializeState=state=>JSON.stringify({...state,fellows:(state.fellows||[]).map(normalizeFellow)});
export const deserializeState=text=>{const s=JSON.parse(text);return {...s,fellows:(s.fellows||[]).map(normalizeFellow)};};
