/* Pass 43 historical boundary proof.
   Parts: exact hashes of named Rewards/person edits and the unchanged Board tally extraction.
   Flow: validate each authorized region before restoring its pinned Pass 42 source for old guards.
   Invariants: access, payments, sync, storage and all other app tokens remain subject to old guards.
   Tests: pass43.mjs checks protected bytes and rejects changed renderer bodies. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {normalizePass44App,normalizePass44Release} from './pass44-guards.mjs';
const REGIONS=[
  [
    "session selection",
    "    /* Person detail is temporary navigation,",
    "    const calDayScroll=",
    "80dc9a062a458e22aae67d5d174632d39c19bd1063dfd11783c6b640eb9c992d",
    ""
  ],
  [
    "shared chore helper",
    "    /* Shared chore read model.",
    "    /* Return reward progress for p",
    "19a5136d1125c63dda4441e490dffaf3431ea25787382ba14cf8350792d818b4",
    ""
  ],
  [
    "pinned progress",
    "    /* Return reward progress for p",
    "    /* Return duties assigned",
    "8d5651bf73fe17b1759103a46385283bff0313cadda343e07387149693dca4be",
    "    /* Return reward progress for p so a saved target is visible alongside their balance. */function pinnedProgressHTML(p){\n      if(!p.pinnedReward) return '';\n      const r=DB.rewards.find(/* Find the matching record for pinnedProgressHTML; an absent match leaves the caller to handle missing data. */x=>x.id===p.pinnedReward); if(!r) return '';\n      const bal=balance(p.id), pct=Math.min(100/* The scale converts a fraction into the existing percent or full-circle representation. */,Math.round(bal/r.cost*100/* The scale converts a fraction into the existing percent or full-circle representation. */));\n      return '<div style=\"margin-top:.4rem\"><div class=\"row\"><span class=\"tag\">Goal</span><span class=\"grow\"><strong>'+esc(r.name)+'</strong></span><span class=\"muted\">'+bal+' / '+r.cost+' <span class=\"coin\">\u25cf</span></span></div><div class=\"bar\"><i style=\"width:'+pct+'%\"></i></div></div>';\n    }\n"
  ],
  [
    "person and reward renderers",
    "    /* Reward artwork is a balance illustration",
    "    /* Coin confirmations use",
    "a81698432d8b1df74cd2cbad9478cf9790fee52947abb664988848f575f0b333",
    "    /* Build balances, rewards, and ledger controls in app so coin decisions have visible context. */function vCoins(app){\n      let h='<h1 class=\"secttl\">Coins & Rewards</h1><p class=\"sub\">Coins are earned from chores. Pin one reward as your goal and watch the bar fill.</p>';\n      h+='<div class=\"grid cols3 cols2\">';\n      DB.people.filter(/* Keep matching records for vCoins so the next step uses only the intended subset. */p=>p.role!=='pet').forEach(/* Apply this step to each item for vCoins so all matching records or controls are handled. */p=>{\n        h+='<div class=\"card\" data-coin-person=\"'+p.id+'\"><div class=\"row\">'+avatarHTML(p)+'<h3 class=\"grow\" style=\"margin:0\">'+esc(p.nickname||p.name)+'</h3></div>'+\n          '<div class=\"coinbal\"><span class=\"coin\">\u25cf</span> '+balance(p.id)+' <span class=\"muted\" style=\"font-size:1rem\">coins</span></div><p class=\"muted\" style=\"margin:.2rem 0 .6rem\">'+lifetime(p.id)+' earned so far</p>'+pinnedProgressHTML(p)+'</div>';\n      });\n      h+='</div>';\n      /* shop */\n      h+='<div class=\"card\" style=\"margin-top:14px\"><h2>The shop</h2>';\n      DB.rewards.forEach(/* Apply this step to each item for vCoins so all matching records or controls are handled. */r=>{\n        h+='<div class=\"personrow\"><div class=\"grow\"><strong>'+esc(r.name)+'</strong> <span class=\"tag\">'+r.cost+' coins</span></div>'+\n          DB.people.filter(/* Keep matching records for vCoins so the next step uses only the intended subset. */p=>p.role!=='pet').map(/* Return one derived value per item for vCoins so stored records can be presented or summarized. */p=>{\n            const can=balance(p.id)>=r.cost, pinned=p.pinnedReward===r.id;\n            return '<span class=\"row\"><span class=\"tiny\">'+esc(p.nickname||p.name)+'</span>'+\n              '<button type=\"button\" class=\"small\" data-pin=\"'+p.id+':'+r.id+'\">'+(pinned?'\ud83d\udccc Goal':'Pin as goal')+'</button>'+\n              '<button type=\"button\" class=\"small primary\" data-redeem=\"'+p.id+':'+r.id+'\" '+(can?'':'disabled')+'>Redeem</button></span>';\n          }).join('')+\n          '<button type=\"button\" class=\"small danger\" data-rw-del=\"'+r.id+'\">\u2715</button></div>';\n      });\n      h+='<div class=\"row\" style=\"margin-top:.6rem\"><input id=\"rwName\" class=\"grow\" placeholder=\"New reward, e.g. Choose Saturday breakfast\"><input id=\"rwCost\" type=\"number\" value=\"20\" min=\"1\" style=\"max-width:7rem\"><button type=\"button\" class=\"primary\" id=\"rwAdd\">Add reward</button></div></div>';\n      /* parent adjustments */\n      if(isParentViewer()){\n        h+='<div class=\"card\" style=\"margin-top:14px\"><h2>Parent coin adjustments</h2><p class=\"muted\">Give or take coins directly, it writes to the ledger below, so the history always tells the truth.</p>'+\n          '<div class=\"row\"><select id=\"adjPerson\" class=\"grow\">'+DB.people.filter(/* Keep matching records for vCoins so the next step uses only the intended subset. */p=>p.role!=='pet').map(/* Return one derived value per item for vCoins so stored records can be presented or summarized. */p=>'<option value=\"'+p.id+'\">'+esc(p.name)+'</option>').join('')+'</select>'+\n          '<input id=\"adjAmt\" type=\"number\" value=\"5\" min=\"1\" style=\"max-width:6rem\"><input id=\"adjWhy\" class=\"grow\" placeholder=\"What for?\">'+\n          '<button type=\"button\" class=\"primary\" id=\"adjGive\">Give</button><button type=\"button\" id=\"adjTake\">Take away</button></div></div>';\n      }\n      /* ledger */\n      h+='<div class=\"card\" style=\"margin-top:14px\"><h2>History</h2>';\n      const led=[...DB.ledger].sort(/* Compare two records for vCoins so their displayed or processed order is predictable. */(a,b)=>b.date.localeCompare(a.date)||0).slice(0,40/* Field width, base, or position follows the existing date, text, or identifier format. */);\n      if(!led.length) h+='<p class=\"muted\">Nothing yet, finished chores will land here.</p>';\n      led.forEach(/* Keep history append-only; only eligible originals offer a correcting action. */entry=>{\n        const p=person(entry.person), reversed=isReversed(entry.id);\n        h+='<div class=\"litem coin-history\" data-ledger-id=\"'+entry.id+'\"><span class=\"dot\" style=\"background:'+(p?p.color:'#999')+'\"></span><span class=\"grow\">'+esc(entry.reason)+'<span class=\"tiny\" style=\"display:block\">'+esc(p?p.name:'Family member')+'</span></span><span class=\"tiny\">'+fmtDate(entry.date)+'</span><strong style=\"color:'+(entry.delta>=0?'var(--ink)':'var(--bad)')+'\">'+(entry.delta>=0?'+':'')+entry.delta+'</strong>'+\n          (reversed?'<span class=\"tiny muted\">Reversed</span>':entry.revOf?'':'<button type=\"button\" class=\"small\" data-coin-reverse=\"'+entry.id+'\">Reverse</button>')+'</div>';\n      });\n      h+='</div>';\n      app.innerHTML=h; wireCoins(app);\n    }\n"
  ],
  [
    "Board tally extraction",
    "      const {pairs:duePairs,unique:dueUnique}=",
    "      const respTotal=",
    "5756d0e480f7aeb8d971fe4d4ff3df305e848a2981295642f75158e65046c793",
    "      const dow=new Date().getDay();\n      const duePairs=[];        /* one entry per chore + person due today */\n      const dueUnique=new Map(); /* chore.id:key -> done, household totals without double-counting shared chores */\n      DB.chores.forEach(/* Apply this step to each item for vBoard so all matching records or controls are handled. */c=>{\n        if(c.days&&c.days.length){ if(!c.days.includes(dow))return; }\n        else if(c.date&&c.date!==T)return;\n        (c.people.length?c.people:['']).forEach(/* Unassigned chores use the same all key as the real Chores view. */pid=>{\n          const key=c.mode==='each'&&pid?pid:'all';\n          const done=!!(c.done[T]&&c.done[T][key]);\n          duePairs.push({person:pid,done});\n          dueUnique.set(c.id+':'+key,done);\n        });\n      });\n"
  ],
  [
    "tab state",
    "      const active=view==='person'?'calendar':(view==='more'||MORE_VIEWS.indexOf(view)>=0)?'more':view;\n",
    null,
    "7b97a7927822af2d4cc387dc099cebfa6721cc5baa7c449f4792140c1c2f8542",
    "      const active=(view==='more'||MORE_VIEWS.indexOf(view)>=0)?'more':view;\n"
  ],
  [
    "view dispatch",
    "      const fn={board:vBoard,calendar:vCalendar,person:vPerson,chores:vChores,routines:vRoutines,coins:vCoins,meals:vMeals,recipes:vRecipes,lists:vLists,medicine:vMedicine,habits:vHabits,health:vHabits,vision:vVision,money:vMoney,discipline:vDiscipline,helper:vHelper,handover:vHandover,care:vCare,play:vPlay,display:vDisplay,messages:vMessages,more:vMore,settings:vSettings}[view]||vBoard;\n",
    null,
    "2ad39bcf08a8d5be9a668f2981e2698f243f9dc0fc3b27448f3c0e3278336f39",
    "      const fn={board:vBoard,calendar:vCalendar,chores:vChores,routines:vRoutines,coins:vCoins,meals:vMeals,recipes:vRecipes,lists:vLists,medicine:vMedicine,habits:vHabits,health:vHabits,vision:vVision,money:vMoney,discipline:vDiscipline,helper:vHelper,handover:vHandover,care:vCare,play:vPlay,display:vDisplay,messages:vMessages,more:vMore,settings:vSettings}[view]||vBoard;\n"
  ],
  [
    "Calendar person button",
    "      h+='<div class=\"day-name day-corner\">Time</div>'+people.map(p=>'<div class=\"day-name\" data-day-person=\"'+escA(p.id)+'\"><span class=\"dot\" style=\"background:'+escA(p.color)+'\"></span>'+esc(p.name)+'<button type=\"button\" class=\"person-day-open\" data-person-open=\"'+escA(p.id)+'\">View '+esc(p.name)+'\u2019s day</button></div>').join('');\n",
    null,
    "875c7486fc3dabc76a0bbc6b089d7762ea3cd9c51d0d0ab41e943dffac8184b2",
    "      h+='<div class=\"day-name day-corner\">Time</div>'+people.map(p=>'<div class=\"day-name\" data-day-person=\"'+escA(p.id)+'\"><span class=\"dot\" style=\"background:'+escA(p.color)+'\"></span>'+esc(p.name)+'</div>').join('');\n"
  ],
  [
    "Calendar person binding",
    "      app.querySelectorAll('[data-person-open]').forEach(button=>button.addEventListener('click',()=>openPersonDay(button.dataset.personOpen)));\n",
    null,
    "3422d6d2922751ed106a23ce210e47dbb1280b75edd83890eb45f30b6d343161",
    ""
  ]
];
/* Restore only exactly reviewed regions; arbitrary changes inside them fail their SHA-256 check. */
export function normalizePass43App(input){
 input=normalizePass44App(input);
 if(!input.includes('    /* Shared chore read model.'))return input;
 let text=input;
 for(const [name,start,end,hash,old] of REGIONS){
  const a=text.indexOf(start),b=end?text.indexOf(end,a):a+start.length;
  assert(a>=0&&b>a,name+' boundaries');
  assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),hash,name+' exact reviewed source');
  text=text.slice(0,a)+old+text.slice(b);
 }
 return text;
}
/* A single exact factual release entry is the only new public-page content. */
export function normalizePass43Release(input){
 input=normalizePass44Release(input);
 const entry="<!-- PASS43 ENTRY START -->\n          <h3>Little helpers, real rewards</h3>\n          <p>Rewards now brings family coin banks, the shop, chores and history together. View a person\u2019s day from Calendar Day for their routines, responsibilities and plans. App text uses locally hosted DM Sans.</p>\n<!-- PASS43 ENTRY END -->\n";
 if(!input.includes('<!-- PASS43 ENTRY START -->'))return input;
 assert.equal(input.split(entry).length,2,'Exactly one reviewed Pass 43 release entry');return input.replace(entry,'');
}
/* Historical DOM guard for the one intentionally rebuilt section, Coins.
   Flow: first re-prove every Pass 43 source region against its SHA-256 pin above,
   then require the exact new headline and panels in the rendered page.
   Invariants: every pre-existing control and ledger hook must match the historical
   render exactly and in order; only bank order may change (children first), so
   bank owners compare as a sorted set. No other section uses this helper.
   Tests: pass33 and pass34 call this only for the coins route. */
export function assertPass43CoinsMarkup(current,prior){
 normalizePass43App(readFileSync(new URL('../../app/index.html',import.meta.url),'utf8'));
 assert(current.includes('<p class="detail-eyebrow">FAMILY REWARDS</p><h1 class="rewards-title">Big wins start with <span>little helpers.</span></h1>'),'Exact Pass 43 Rewards headline');
 assert(!current.includes('Coins &amp; Rewards')&&!current.includes('Coins & Rewards'),'Retired Coins heading is gone');
 for(const panel of ['rewards-banks','rewards-shop','rewards-chores','rewards-history'])assert(current.includes(panel),'Pass 43 panel '+panel);
 const values=(html,attr)=>[...html.matchAll(new RegExp('(?<![-\\w])'+attr+'="([^"]*)"','g'))].map(match=>match[1]);
 for(const attr of ['data-pin','data-redeem','data-rw-del','data-ledger-id','data-coin-reverse','id'])assert.deepEqual(values(current,attr),values(prior,attr),'Historical coins hooks preserved: '+attr);
 assert.deepEqual(values(current,'data-coin-person').sort(),values(prior,'data-coin-person').sort(),'Same coin bank owners, children first');
 assert.equal((current.match(/data-visual-coins=/g)||[]).length,values(current,'data-coin-person').length,'One decorative jar per bank');
}
