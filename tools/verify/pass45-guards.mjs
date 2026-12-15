/* Pass 45 exact presentation boundary.
   Purpose: permit only reviewed ribbon, bounded layout, logo and copy edits in historical proofs.
   Flow: validate each changed region against SHA-256, then restore its exact Pass 44 bytes.
   Invariants: unrelated source remains byte-for-byte subject to existing access/payment/sync guards.
   Tests: pass45 guards reject altered layout and copy; original suites exercise real controls. */
import {normalizePass47File} from './pass47-guards.mjs';
import assert from 'node:assert/strict';
import {normalizePass46App,normalizePass46Release} from './pass46-guards.mjs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const PASS45_HEAD="aee75519165e1b1b58a2d12797c2e209640fc3a2";
const REGIONS=[
  [
    "Pass 39: tools/verify/pass39.mjs measures floating six-tab navigation, local Fraunces and AM/PM display.\n",
    "    <script>\n    /* Appearance boot. Purpose: choose the household palette before styles can paint.\n",
    "05b4b8a27250e5d2d147193e4e8ee7193cdc2fe08cf5e13716f2782c8a73303d"
  ],
  [
    "    applyAppearance(bootAppearance);\n",
    "    </script>\n    <link rel=\"icon\" href=\"/favicon.ico\" sizes=\"any\" />\n",
    "4a15d6ef39baab1764055d958cf0a14743bc505221ed2e330d8c7b23235d210a"
  ],
  [
    "      .traceband.foot{/* Spacing leaves breathing room between neighboring content. */margin-top:30px}\n",
    "      /* Quiet neutral menu tiles; pastels stay in smaller accents. *//* Section contract. Purpose: Quiet neutral menu tiles; pastels stay in smaller accents.\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "      .kbd{/* Gradient stops and alpha values preserve the existing decorative contrast. Inner spacing keeps text and touch controls clear of edges. Corner radii keep related controls and cards visually consistent. */font-family:ui-monospace,Menlo,monospace;background:var(--bg2);padding:.05rem .35rem;border-radius:5px}\n",
    "      .spin{/* Timing preserves the existing feedback cadence. */transition:transform .2s}\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "      .clock-date{font-weight:600;margin-bottom:14px}\n",
    "      .heading-clock{--heading-art:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='9' fill='none' stroke='black' stroke-width='1.25'/%3E%3Cpath d='M12 6v6l4 2' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round'/%3E%3C/svg%3E\")}\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "        .boardgrid>.bcard-vision>div:last-child{margin-top:auto!important;padding-top:6px}\n",
    "        .boardgrid>.bcard-pulse>.row:last-child{margin-top:auto!important;padding-top:8px}\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "        .boardgrid>.board-aux label.inline{margin-block:0;padding:0;font-size:.875rem}\n",
    "      }\n      @media(min-width:1280px){:root{--board-track-min:280px}.boardgrid{grid-auto-rows:minmax(min-content,1fr)}}\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "      /* Pass 34: responsive navigation shell.\n",
    "         Invariants: the setup shell and sub-1280px card flow stay intact; sections retain their layouts.\n",
    "1184c7e8935e9007a914dfefbfc5f939b2ce211d2e73d5d6d3570a1f0ca2f5e2"
  ],
  [
    "        body:not(.onboarding) .wrap{padding-bottom:0}\n",
    "        .boardgrid .pulse .ringlbl{overflow-wrap:anywhere}\n",
    "bef75ba2b54763e8afd5ff50ce475012671dccdc80fc0292abe7eb80874688e4"
  ],
  [
    "/* Pass 39 floating navigation. Six existing destinations share one menu and one measured reserve.\n",
    "@media(min-width:760px) and (max-width:1279px){\n .wrap:has(.detail-shell){padding-bottom:0}\n",
    "f63bb842a4ddec01b7b46d33c8acd60ffd2f2c8e4c9f6718d75c473b4cc67766"
  ],
  [
    ".chore-counter .counter-name{font-size:.875rem;overflow-wrap:anywhere}.chore-counter small{display:block;font-size:.875rem;color:var(--ink2)}\n",
    "   Tests: tools/verify/pass41b.mjs measures bounds in both appearances. */\n",
    "bd884df0833c28ce51a6a2ccd351f2646952ea39c04dc510358615e4807eeabe"
  ],
  [
    "@media(max-width:759px){.setup-header{grid-template-columns:minmax(0,1fr);gap:12px;padding:12px 18px}.setup-header .brandwrap{justify-content:center}.setup-header .brandwrap .logo{width:64px;height:64px}.setup-header .brand{font-size:1.8rem}.setup-header .prov{grid-column:1;grid-row:2;font-size:.78rem;text-align:center;padding:10px 12px}.wizard{padding:24px;margin-top:24px}.wizard h1{font-size:1.9rem}#lockOverlay .lock-card{padding:22px 16px}.payment-routes{gap:10px}a.payment-route{padding:14px 6px}}\n\n\n",
    "</style>\n",
    "f41ca84fce63f27f7a7d9f3fc14e57f4275b85229f7cd485b90b2b47663eee8b"
  ],
  [
    "          <!-- Version 41 refreshes the flat mark to the approved detailed emblem. -->\n",
    "          <div class=\"brand\">Mother<span class=\"uswash\">Board</span><small>Family Operating System</small></div>\n",
    "166e950aacb9e67ba151f180366c450cb6f3963499a367c2dc49d00a85708e27"
  ],
  [
    "      <!-- Section: tabs. Purpose: group related content and controls.\nFlow: read in document order; existing links and controls provide the next action.\nInvariants: keep heading order, labels, destinations, and artwork geometry.\nTests: tools/verify/strip-comments.mjs; Board screenshots in tools/verify/pass18.mjs.\n",
    "    <!-- Keep these controls alive while moving them between More and this hidden parking place. -->\n",
    "7e21cc946c05c6705d34c6acf9ae36b5997b332fcda64bc36f8fd106cf20c1c3"
  ],
  [
    "      <div class=\"above lock-card\">\n",
    "        <div class=\"tiny lock-edition\">MotherBoard \u00b7 Founders Edition</div>\n",
    "d49856ed977e12d4dac82eba8768dbf8b86d87a6b0271d4f7f19c90716594515"
  ],
  [
    "    /* Build navigation from the active view so the selected tab stays aligned with the page. *//* Pass 39: Rewards routes to the saved coins view; pending Helper drafts remain on More. */function renderTabs(){\n",
    "      $$('#tabs [data-tab]').forEach(/* Apply this step to each item for renderTabs so all matching records or controls are handled. */b=>b.addEventListener('click',/* Handle this user action for renderTabs; update the active screen or draft. */()=>{view=b.dataset.tab;render();window.scrollTo({top:0});}));\n",
    "93698d48399b9af88d1129b65cbd1378fd374fbf15d5211ffddf5fdcc6af9883"
  ],
  [
    "        const owners=x.chore.people.map(id=>person(id)?.name).filter(Boolean);\n",
    "      });\n      return rows.join('')||'<p class=\"muted\">'+(anytime?'No anytime chores.':'No chores due today.')+'</p>';\n",
    "4a8b9312f73513d31e1c69f54fe3d3011a4bd32fc347813bded17b46d90731ac"
  ],
  [
    "        h+='<p>No app-store download needed. MotherBoard runs in your browser, from an older iPad to a smart TV.</p><div class=\"wizard-note\"><h2>Keep it one tap away</h2><p>'+guide+'</p></div><p class=\"muted\">You can do this later on whichever device becomes your family screen.</p>';\n      }\n",
    "      if(step===3/* Setup steps are numbered in the titles array; this number selects that existing screen or navigation rule. */)h+='<p>You are already here. Add anyone else now, or come back in Settings.</p><div class=\"litem\"><strong>'+esc(f.own)+'</strong><span class=\"tag\">You \u00b7 Adult</span></div>'+f.members.map(/* Return one derived value per item for renderSetupStep so stored records can be presented or summarized. */(m,i)=>'<div class=\"litem\"><span class=\"grow\">'+esc(m.name)+' \u00b7 '+roleLabel(m.roleKey)+'</span><button data-remove=\"'+i+'\">Remove</button></div>').join('')+'<button id=\"suAdd\" style=\"margin-top:16px\">Add someone</button>';\n",
    "16a683511b6abf69bd8165839f83538240228742741acca3b3215a05c4fab0e9"
  ],
  [
    "        $$('input[name=\"suRole\"]').forEach(/* Apply this step to each item for $('#suAdd').onclick so all matching records or controls are handled. */r=>r.onchange=/* Handle this user action for $('#suAdd').onclick; update the active screen or draft. */()=>{\n",
    "          $('#suPAdd').onclick=/* Handle this user action for r.onchange; update the active screen or draft. */()=>{if(!$('#suPName').reportValidity()||!$('#suPName').value.trim())return;f.members.push({name:$('#suPName').value.trim(),color:$('#suPColor').value,roleKey:readRoleKey('suRole')});closeDlg();render();};\n",
    "b81b8a580e7739b53e2cea7ae14495b276eed14d808ee19b081c22490e86bb45"
  ],
  [
    "      const s=sched||readSchedule(prefix);\n",
    "    }\n    /* Return useful setup actions so an empty Board offers a next step. */function emptyActionsHTML(){\n",
    "717ecdfb82785ecc0a7ab63277ea744fe29de0055bf33900eb6c6cd492a40fef"
  ],
  [
    "       Flow: park More controls before a screen replaces its markup, then reattach them in More.\n",
    "       Tests: tools/verify/pass29.mjs covers navigation, settings, and the complete setup flow. */\n",
    "6610df2cf790205cfbac2653782feeaa0671d4281e58e1ea5e59e6e75489e3df"
  ],
  [
    "      app.innerHTML=''; fn(app);\n",
    "    /* Return the compact forecast or saved fallback for the Board summary. */function weatherLineHTML(){\n",
    "d3cb10e82cead83a15481b987bb4dd5da532617c982d6e005fcdbf7a2de777db"
  ],
  [
    "        '<div class=\"clock-date\" id=\"boardClockDate\">'+esc(boardDateFormat.format(now))+'</div>'+\n",
    "    }\n    /* Refresh mounted time and event summaries without resetting any card scroll position. */\n",
    "63aeffbffaf0d7c191dead2b14e4a7b7db68671bd32de99b5f20bbc8f34e4769"
  ],
  [
    "    const BOARD_TABLET_MIN_WIDTH=760;\n",
    "    let boardPlacements=[];\n",
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  ],
  [
    "      if(!boardPlacements.length||!app.contains(boardPlacements[0].slot)){\n",
    "      feedOccIndex=[];\n      const T=todayStr(), cards=DB.settings.displayCards;\n",
    "958ea4dda43552a854cfbdcac12dd5ec7c4a8876e1ce3d650e9708bf56ec1dbf"
  ],
  [
    "      if(exampleSession)h+='<button id=\"exitExample\">Leave example</button>';\n",
    "      const boardNotices=h; h='';\n",
    "9e13377b6123ada15595ddb1fc308fd195865756d94c9dd69551698e1bdc6c3d"
  ],
  [
    "      const wkEnd=addDays(T,6/* Six days plus today makes the inclusive seven-day summary window. */);\n",
    "      const wkRows=[];\n",
    "bd7971621892223e155e0ad514afc753e5ec92cacc86af7a2845107f7029be59"
  ],
  [
    "      if(!wkRows.length) h+='<p class=\"muted\" style=\"margin:.3rem 0\">Nothing on the calendar this week.</p><button type=\"button\" data-empty-event>Add event</button>';\n      else{\n",
    "      }\n      h+='</details><div class=\"card-actions\"><button type=\"button\" class=\"small\" data-goto=\"calendar\">'+(wkRows.length>3/* The existing preview limit keeps the summary short enough for its card. */?'View all '+wkRows.length+' events':'Open calendar')+'</button></div></div>';\n",
    "99c9d3f9ba68fca0414399d2ca65ec28d4a7be178c755fd00883c67838bd4e1f"
  ],
  [
    "        const visionFull=!!(V.mission&&V.statement&&vc);\n",
    "          '<div class=\"vision-landscape\" role=\"img\" aria-label=\"Sunlit meadow and rolling hills\"></div>'+\n",
    "a6ce701a8f862ae8818980f71fbfd6b04faf2c88a28ae8cd77948730f28287a5"
  ],
  [
    "        if(dt.length) h+='<details class=\"board-duties\"><summary>On duty today ('+dt.length+')</summary>';\n",
    "        '<div class=\"litem\"><span class=\"grow\">'+(isSabbath()?'Sabbath rest is on now. Candles lit, work down, enjoy each other.':'Sabbath rest begins Friday at sundown.')+'</span></div>'+\n",
    "928bc86a0c5e8a78a54438c33d1a403867156860ae6a8759e49fe0324c59f845"
  ],
  [
    "        {label:'Assign responsibilities',done:DB.chores.length>0||DB.duties.length>0,goto:'chores'}\n      ];\n",
    "      /* 8 \u00b7 Family Pulse , three rings from today's own numbers; a ring\n",
    "d42cd7d245c41bfd9f09674ce3c1748f961414143b2d8a9666055715e57e9d2e"
  ],
  [
    "      const pulseNote=pulseAvg==null?'Nothing due or recorded yet today. The rings fill in as the day takes shape.':((respTotal?respDone+' of '+respTotal+' responsibilities done today':'No responsibilities due today')+(stepsTotal?' \u00b7 '+(stepsTotal-stepsDone)+' routine steps to go':''));\n",
    "        DB.people.filter(/* Keep matching records for vBoard so the next step uses only the intended subset. */p=>p.role==='child').forEach(/* Apply this step to each item for vBoard so all matching records or controls are handled. */p=>{\n",
    "83deb1c25ad7a2de26e373e850cc239247aaa4ee3ae2c249538e9a1a31f5dadd"
  ],
  [
    "      if(cards.handover&&DB.handover.length){\n",
    "      app.innerHTML=h;\n      if(boardArranging)app.insertAdjacentHTML('afterbegin','<div class=\"arrange-bar\"><div class=\"grow\"><strong>Arrange cards</strong><span class=\"muted\">Drag a grip or use the arrows.</span></div><button type=\"button\" class=\"primary\" id=\"arrangeDone\">Done</button><span class=\"sr-only\" id=\"arrangeStatus\" role=\"status\" aria-live=\"polite\"></span></div>');\n",
    "963f33abd3fcfb8f978240b3917f97b7d60941f921dd34e0b794660830bbe98b"
  ],
  [
    "          earners.forEach(/* Apply this step to each item for wireBoard so all matching records or controls are handled. */pid=>addCoins(pid,c.coins,'Chore: '+c.title));\n",
    "        }else{\n          const earners=key==='all'?c.people:[key];\n",
    "88b20a24bf000febb73f4753256d1649e5de8aa0a2887e65676ad94ac9520c17"
  ],
  [
    "    /* Build the calendar in app with family and feed events, then bind date and feed controls. *//* Pass 39: Own-event labels share AM/PM formatting; edit values stay raw HH:MM. */function vCalendar(app){\n      feedOccIndex=[];\n",
    "      h+='<div class=\"row\" style=\"margin-bottom:10px\"><button type=\"button\" data-cal=\"prev\">\u2039 Prev</button><strong class=\"grow\" style=\"text-align:center;font-size:1.1rem\">'+calTitle()+'</strong><button type=\"button\" data-cal=\"next\">Next \u203a</button>'+\n",
    "b0cc3b199013eb1827172a2a52c1e2851063b3a369b00a9afc912201d789d8b5"
  ],
  [
    "      evs.forEach(/* Apply this step to each item for vCalendar so all matching records or controls are handled. */e=>{const p=person(e.person);h+='<div class=\"personrow\"><span class=\"dot\" style=\"background:'+(p?p.color:'var(--accent2)')+';margin-top:.4rem\"></span><div class=\"grow\"><strong>'+esc(e.title)+'</strong> '+(e.time?'<span class=\"muted\">'+esc(fmtTimeHM(e.time))+'</span>':'')+(p?'<div class=\"tiny'+(eventStripe(e)?' event-stripe':'')+'\"'+eventStripeAttrs(e)+'>For: '+esc(eventPeopleLabel(e))+'</div>':'')+(e.notes?'<div class=\"muted\" style=\"white-space:pre-wrap\">'+esc(e.notes)+'</div>':'')+'</div><button type=\"button\" class=\"small\" data-ev-edit=\"'+e.id+'\">Edit</button><button type=\"button\" class=\"small danger\" data-ev-del=\"'+e.id+'\">Delete</button></div>';});\n",
    "        '<label>Whose calendar is it? (optional, used by the person filter)</label><select id=\"feedPerson\">'+personOptions(feedPersonDraft,true)+'</select>'+\n",
    "5cfa92e311fb2917e90505867b7b1116c00d63dcf49419445b92593791ba634f"
  ],
  [
    "        const doneMap=c.done[T]||{};\n",
    "          '<div class=\"tiny\" style=\"margin:.2rem 0 .4rem\">'+(c.mode==='each'?'Separate checklist for each person':'Together')+' \u00b7 '+c.people.map(/* Return one derived value per item for vChores so stored records can be presented or summarized. */pid=>{const p=person(pid);return p?esc(p.name):''}).join(', ')+'</div>';\n",
    "a92839b5176e4ec861501ff1a959a17fdcf8d81545fddfeecedde5637e677c92"
  ],
  [
    "        earners.forEach(/* Apply this step to each item for vChores so all matching records or controls are handled. */pid=>addCoins(pid,was?-c.coins:c.coins,(was?'Chore unticked: ':'Chore: ')+c.title));\n",
    "      }));\n      app.querySelectorAll('[data-chdel]').forEach(/* Apply this step to each item for vChores so all matching records or controls are handled. */b=>b.addEventListener('click',/* Handle this user action for vChores; save the changed family records. */()=>{DB.chores=DB.chores.filter(/* Keep matching records for vChores so the next step uses only the intended subset. */c=>c.id!==b.dataset.chdel);save();render();}));\n",
    "c4b12c0ff461d8c7ca3025487b78a8afcf215251c59b7cbe4c76677b5f51802a"
  ],
  [
    "        const k=Math.min(1,(now-started)/COIN_COUNT_MS),eased=1-Math.pow(1-k,3);\n",
    "        if(k<1&&el.isConnected)requestAnimationFrame(step);\n",
    "d4b1704cd0b300d1c8e45512fc96e8c4200b21d5c276d671fed05d837aefc3ef"
  ],
  [
    "      if(!p){app.innerHTML='<section class=\"card\"><h1>Member unavailable</h1><p>This person is no longer on the board.</p><button id=\"personBack\">Back to Calendar</button></section>';$('#personBack').onclick=returnFromPerson;return;}\n",
    "      h+='<section class=\"card detail-scroll\" tabindex=\"0\" aria-label=\"Routines\"><h2>Routines today</h2>';\n",
    "d093ae508837e70921721e10299517e3525baa0fb5bb989feeb61c43612eba5a"
  ],
  [
    "      owners.forEach(p=>{\n",
    "          DB.people.filter(/* Keep matching records for vCoins so the next step uses only the intended subset. */p=>p.role!=='pet').map(/* Return one derived value per item for vCoins so stored records can be presented or summarized. */p=>{\n",
    "4cab90300a82a18b77b10b33e197bb86ce6c2e762def3bc2ee376861ab41cecf"
  ],
  [
    "      h+='<section class=\"card detail-scroll rewards-history\" tabindex=\"0\" aria-label=\"Coin history and parent controls\"><h2>History</h2>';\n",
    "      /* parent adjustments */\n",
    "d469087beefc87bd41a3295bd62b7d2a6b95d187f12f77bb37cddc8707b226d6"
  ],
  [
    "      const cost=r.cost, name=r.name, available=balance(pid);\n",
    "      $('#coinCancel').addEventListener('click',closeDlg);\n      $('#coinBuy').addEventListener('click',/* A one-shot listener prevents duplicate buys; changed math requires a fresh confirmation. */()=>{\n",
    "5f31030330988ad78362ac3bd3b48439db28e7fe5f382d559095231b16d83b8f"
  ],
  [
    "      const cur=targetCur(t),pct=t.goal?Math.min(TARGET_PERCENT_SCALE,Math.round(cur/t.goal*TARGET_PERCENT_SCALE)):0;\n",
    "        (editable?((t.link==='coins'?'':'<button type=\"button\" class=\"small\" data-tg-minus=\"'+t.id+'\">\u2212</button><button type=\"button\" class=\"small\" data-tg-plus=\"'+t.id+'\">+</button>')+'<button type=\"button\" class=\"small\" data-tg-edit=\"'+t.id+'\">Edit</button><button type=\"button\" class=\"small danger\" data-tg-del=\"'+t.id+'\">\u2715</button>'):'')+'</div><div class=\"bar\"><i style=\"width:'+pct+'%\"></i></div></div>';\n",
    "a4e53ee43e5b8af08ff84f95da3517218641cbe98f23d72480c033283c173bb8"
  ],
  [
    "        '<label>What are you believing & working for?</label><textarea id=\"vcCap\">'+esc(c.caption)+'</textarea>'+\n",
    "        '<label>Image URL (optional)</label><input id=\"vcImg\" value=\"'+escA(c.img||'')+'\" placeholder=\"https://\u2026\">'+\n",
    "82a065000ca6a96e903c3627aff08505f7ef5217189de7b9f2c99fe82fde621e"
  ],
  [
    "      renderThisDevice();\n",
    "      app.querySelectorAll('[data-more-go]').forEach(/* Apply this step to each item for vMore so all matching records or controls are handled. */b=>b.addEventListener('click',/* Handle this user action for vMore; update the active screen or draft. */()=>{view=b.dataset.moreGo;render();window.scrollTo({top:0});}));\n",
    "1f8581907f5f5f85d6c41f0a7e1c91a8073dcdb52fd7e39878a2794b93ea5681"
  ],
  [
    "        '<div class=\"row\"><div class=\"grow\"><label>Age</label><input id=\"pfAge\" type=\"number\" min=\"0\" value=\"'+(p.age??'')+'\"></div>'+\n",
    "        '<label>Photo (optional)</label><div class=\"row\" style=\"align-items:center\"><span id=\"pfPhotoPrev\">'+avatarHTML(p,'lg')+'</span><div class=\"grow\"><input type=\"file\" id=\"pfPhoto\" accept=\"image/*\" aria-label=\"Choose a photo\" style=\"padding:.35rem\"><div class=\"tiny\">Pick a photo and it is shrunk to a tiny thumbnail on this device before saving, so the board stays small enough to sync.</div></div><button type=\"button\" class=\"small\" id=\"pfPhotoClear\"'+(photoVal?'':' style=\"display:none\"')+'>Remove photo</button></div>'+\n",
    "d47b849288c8bdbddfe7f6d7dc11f0df814a0f8503dff9024f8a563032eea7cb"
  ]
];
/* Normalize exactly reviewed presentation edits without allowing arbitrary new source. */
export function normalizePass45App(input){
 input=normalizePass46App(input);
 if(!input.includes('    /* Pass 45 screen composition.'))return input;
 const prior=execFileSync('git',['show',PASS45_HEAD+':app/index.html'],{encoding:'utf8'});
 let text=input;
 for(const [start,end,hash]of REGIONS){
  const a=text.indexOf(start)+start.length,b=text.indexOf(end,a);
  assert(a>=start.length&&b>=a,'Pass 45 exact region markers');
  assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),hash,'Pass 45 reviewed presentation region');
  const pa=prior.indexOf(start)+start.length,pb=prior.indexOf(end,pa);
  assert(pa>=start.length&&pb>=pa,'Pass 44 exact region markers');
  text=text.slice(0,a)+prior.slice(pa,pb)+text.slice(b);
 }
 return text;
}
/* Strip only the one exact factual release entry from historical comparisons. */
export function normalizePass45Release(input){
 input=normalizePass46Release(input);
 const entry="<!-- PASS45 ENTRY START -->\n          <h3>A board that fits your screen</h3>\n          <p>Cards now carry warm family colors, with a color intensity choice for each screen. Switch between Family Board and People Board to see everyone\u2019s part. The bottom menu includes the Proverbs verse, and main areas fit tablets and bigger displays with scrolling inside panels. You can add MotherBoard to your home screen where your browser supports it. A new landing reflection keeps Scripture separate from rotating household examples.</p>\n<!-- PASS45 ENTRY END -->\n";
 if(!input.includes('<!-- PASS45 ENTRY START -->'))return input;
 assert.equal(input.split(entry).length,2,'One exact Pass 45 release entry');return input.replace(entry,'');
}

/* Restore only the exact manifest metadata, verse section, styles and rotation script.
   All other landing content, original scripts, SVGs and price bytes remain compared. */
const LANDING_REGIONS=[
  [
    "<link rel=\"icon\" type=\"image/svg+xml\" sizes=\"16x16\" href=\"/favicon-micro.svg\">\n<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\">\n",
    "\n<!-- Page discovery and sharing. Keep this summary aligned with the public page.\n",
    "1485288f6039d9443f8fc42a7a08c7d0254baea09dc04a09de6d81923c7e1723"
  ],
  [
    "@media(max-width:1000px){.person-swatches{grid-template-columns:repeat(2,minmax(0,1fr))}.person-swatches button{display:flex;align-items:center;gap:10px;min-height:54px;padding:10px;font-size:13px}.person-swatches button::before{width:24px;height:24px;flex:none;margin:0}}\n\n",
    "</style></head><body>\n\n",
    "c6f2bf9a66d5bc5f1f998cd6a80072572b64c93c525679379fffcdefcffdea3e"
  ],
  [
    "  </figure>\n </section>\n",
    "\n <section class=\"personalize\" id=\"make-it-yours\" aria-labelledby=\"personalize-title\">\n",
    "ba15cb695c952e8c5e7f1d4959e8a5750563adc53018d84482c3cff22ddb5bae"
  ],
  [
    " resumeCycle();\n})();\n</script>\n",
    "<script src=\"assets/dev-feedback.js\"></script>\n</body></html>\n",
    "305cf876d6162ab09b51f3f5049da2c61ce81875eba9f808414b9f0c9cf326fe"
  ]
];
export function normalizePass45Landing(input){
 input=normalizePass47File(input,'index.html');
 if(!input.includes('<!-- PASS45 VERSE START -->'))return input;
 const prior=execFileSync('git',['show',PASS45_HEAD+':index.html'],{encoding:'utf8'});
 let text=input;
 for(const [start,end,hash]of LANDING_REGIONS){
  const a=text.indexOf(start)+start.length,b=text.indexOf(end,a);
  assert(a>=start.length&&b>=a,'Pass 45 landing exact markers');
  assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),hash,'Pass 45 reviewed landing region');
  const pa=prior.indexOf(start)+start.length,pb=prior.indexOf(end,pa);
  text=text.slice(0,a)+prior.slice(pa,pb)+text.slice(b);
 }
 return text;
}
