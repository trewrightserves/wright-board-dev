# Pass 19: code clarity audit and verification

Result: all four product files have file and section contracts; all 965 app functions and callbacks carry purpose comments. All required behavior checks passed. Four pre-existing em-dash string occurrences remain unchanged because editing them would violate the authorized change classes and zero-behavior-change rule. Final pass score: **9/10**, pending that narrow copy decision. Nothing was committed, pushed, or deployed.

| File | Before | After | Remaining exception |
| --- | --- | --- | --- |
| app/index.html | 4/10 | 9/10 | Four existing em-dash string occurrences |
| index.html | 2/10 | 10/10 | None |
| start/index.html | 2/10 | 10/10 | None |
| help/index.html | 3/10 | 10/10 | None |

Phase A recorded before product edits. Baseline: current uncommitted Pass 18 files copied to `/tmp/pass19-before/`. Only the four requested product files and the Code standards section of design.md are in scope. The external sync service is excluded. No commit, push, or deployment is authorized.

Scores use ten checks: file purpose, file map, run instructions, section purpose, section flow, section invariants, test locations, function purpose, numeric rationale, and no dead code or forbidden punctuation. Partial credit reflects incomplete coverage. These are audit judgments, not runtime metrics.

## app/index.html

| Check | Before |
| --- | --- |
| File header | Missing |
| Section headers | Labels and some detailed prose; missing flow, invariant, or test fields |
| Functions lacking an immediately attached purpose comment | 946 of 965 (includes callbacks) |
| Numeric values | 735 JavaScript numeric literals; complete occurrence inventory below also includes CSS and markup |
| Dead commented code | No disabled executable statements found; existing examples and data-shape comments are documentation |
| Before score | 4/10 |

Modules/sections: `utilities`, `seed (FICTIONAL demo family only)`, `app state`, `parent PIN`, `celebration`, `license`, `FAMILY SYNC`, `sabbath`, `weather (Open-Meteo, no key)`, `navigation`, `dialog helper`, `shared bits`, `sample family + setup checklist`, `first-run setup flow`, `chore form helpers`, `BOARD`, `CONNECTED CALENDARS (iCal feeds)`, `CALENDAR`, `CHORES & JOBS`, `ROUTINES`, `COINS, REWARDS, DISCIPLINE`, `MEALS & RECIPES`, `LISTS`, `HEALTH: medicine + habits + feelings`, `MEDICINE`, `HABITS (+ feelings check-in & log)`, `VISION`, `BILLS & DEBTS`, `HELPER (approvals inbox)`, `CAREGIVER CARD`, `PLAY: wheel + timers`, `MORE (menu for everything beyond the five tabs)`, `HANDOVER`, `DISCIPLINE`, `DISPLAY (full weather week + idle display)`, `SETTINGS`, `FAMILY MESSAGES`, `DISPLAY / PRIVACY overlays`, `init`.

Functions lacking an attached purpose comment (baseline line numbers; anonymous callbacks use their containing call):

- L683: `$`
- L683: `$$`
- L684: `uid`
- L685: `pad`
- L686: `dstr`
- L687: `todayStr`
- L688: `addDays`
- L689: `parseD`
- L690: `fmtDate`
- L691: `fmtDateLong`
- L692: `esc`
- L692: `String(s??'').replace`
- L696: `money`
- L702: `sha256hex`
- L704: `[...new Uint8Array(buf)].map`
- L715: `seedData`
- L717: `P`
- L735: `wk`
- L803: `migrate`
- L818: `save`
- L825: `()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)}`
- L846: `person`
- L846: `DB.people.find`
- L847: `parents`
- L847: `DB.people.filter`
- L848: `kids`
- L848: `DB.people.filter`
- L849: `balance`
- L849: `DB.ledger.filter`
- L849: `DB.ledger.filter(l=>l.person===pid).reduce`
- L850: `visiblePeople`
- L852: `DB.people.filter`
- L854: `isParentViewer`
- L855: `avatarHTML`
- L858: `(p.nickname||p.name||'?').trim().split(/\s+/).map`
- L868: `img.onload`
- L877: `img.onerror`
- L880: `addCoins`
- L889: `isPinSet`
- L890: `pinRequired`
- L891: `pinDigestFor`
- L892: `updatePinLockBtn`
- L900: `lockPinNow`
- L911: `openPinDialog`
- L918: `stopWait`
- L919: `closeThis`
- L920: `waitLeft`
- L927: `['1','2','3','4','5','6','7','8','9','C','0','⌫'].map`
- L930: `dots`
- L931: `paint`
- L932: `dots().forEach`
- L935: `$$('#dlgBody [data-pin-d]').forEach`
- L940: `startWaitPaint`
- L942: `setInterval`
- L944: `submit`
- L964: `$$('#dlgBody [data-pin-d]').forEach`
- L964: `b.addEventListener`
- L989: `saveBtn.addEventListener`
- L1009: `openPinDialog`
- L1018: `celebrate`
- L1024: `setTimeout`
- L1026: `$('#celebrate').addEventListener`
- L1029: `trialDaysLeft`
- L1036: `licenseState`
- L1040: `tryUnlock`
- L1048: `renderTrialPill`
- L1055: `showLock`
- L1059: `paint`
- L1073: `document.querySelectorAll('header.top, main#app').forEach`
- L1075: `hideLock`
- L1077: `document.querySelectorAll('header.top, main#app').forEach`
- L1079: `$('#lockUnlockBtn').addEventListener`
- L1084: `$('#lockExport').addEventListener`
- L1086: `exportJSON`
- L1089: `setTimeout`
- L1108: `persistSyncCfg`
- L1116: `persistSyncBase`
- L1122: `setLastSyncedDoc`
- L1128: `loadConflictBackups`
- L1129: `arr.filter`
- L1131: `saveConflictBackups`
- L1145: `conflictBackupsHTML`
- L1148: `arr.map`
- L1150: `syncOn`
- L1151: `syncState`
- L1152: `genFamilyCode`
- L1153: `w`
- L1158: `fmtSyncTime`
- L1163: `updateSyncDot`
- L1169: `refreshSyncCardBits`
- L1179: `showSyncNotice`
- L1184: `ok.addEventListener`
- L1185: `setTimeout`
- L1187: `syncFetch`
- L1189: `setTimeout`
- L1193: `syncGetBoard`
- L1199: `syncPutBoard`
- L1214: `DB.messages.filter`
- L1214: `baseMessages.find`
- L1219: `messageEdits.forEach`
- L1219: `DB.messages.find`
- L1219: `(m.seen||[]).forEach`
- L1219: `receipts.some`
- L1331: `startSyncPolling`
- L1333: `setInterval`
- L1342: `scheduleSyncPush`
- L1346: `setTimeout`
- L1357: `copySyncCode`
- L1364: `setTimeout`
- L1368: `isSabbath`
- L1376: `loadWeather`
- L1389: `weatherCardHTML`
- L1394: `wxCache.daily.time.forEach`
- L1405: `renderTabs`
- L1408: `TABS.map`
- L1409: `$$('#tabs [data-tab]').forEach`
- L1409: `b.addEventListener`
- L1411: `renderViewer`
- L1413: `DB.people.map`
- L1418: `$('#viewerSel').addEventListener`
- L1424: `openPinDialog`
- L1431: `openDlg`
- L1432: `$('#dlg').addEventListener`
- L1433: `closeDlg`
- L1434: `dlgHead`
- L1438: `personOptions`
- L1439: `DB.people.map`
- L1441: `pinnedProgressHTML`
- L1443: `DB.rewards.find`
- L1447: `dutiesToday`
- L1449: `DB.duties.filter`
- L1451: `todayItemsFor`
- L1453: `DB.events.filter`
- L1453: `DB.events.filter(e=>e.date===T&&(!e.person||e.person===p.id)).forEach`
- L1454: `DB.duties.filter`
- L1454: `DB.duties.filter(d=>d.day===new Date().getDay()&&d.person===p.id).forEach`
- L1455: `DB.chores.forEach`
- L1462: `DB.routines.filter`
- L1462: `DB.routines.filter(r=>r.person===p.id&&!r.paused&&routineDue(r,T)).forEach`
- L1463: `r.steps.every`
- L1466: `DB.meds.filter`
- L1466: `DB.meds.filter(m=>m.person===p.id&&medDueOn(m,T)).forEach`
- L1469: `routineDue`
- L1478: `routineStreak`
- L1484: `r.steps.every`
- L1496: `isUntouchedDemo`
- L1498: `DB.people.map`
- L1501: `DB.chores.map`
- L1505: `setupSteps`
- L1521: `DB.people.some`
- L1526: `setupCounts`
- L1526: `s.filter`
- L1527: `setupRequiredCounts`
- L1527: `setupSteps().filter`
- L1527: `s.filter`
- L1528: `gotoSettings`
- L1532: `setTimeout`
- L1534: `setupGo`
- L1541: `$('#confirmSetupTask').onclick`
- L1558: `roleKeyToRole`
- L1558: `MEMBER_ROLES.find`
- L1559: `roleKeyForRole`
- L1560: `roleLabel`
- L1560: `MEMBER_ROLES.find`
- L1561: `rolePickerHTML`
- L1562: `MEMBER_ROLES.map`
- L1564: `readRoleKey`
- L1568: `openSetupFlow`
- L1569: `exploreExample`
- L1575: `leaveExample`
- L1581: `renderSetupStep`
- L1594: `f.members.map`
- L1601: `capture`
- L1602: `advance`
- L1604: `$('#suBack').onclick`
- L1605: `$('#suSkip').onclick`
- L1607: `$('#suJoin').onclick`
- L1609: `$('#firstJoin').onclick`
- L1618: `$('#suAdd').onclick`
- L1620: `$$('input[name="suRole"]').forEach`
- L1620: `r.onchange`
- L1622: `$('#suPAdd').onclick`
- L1625: `$$('[data-remove]').forEach`
- L1625: `b.onclick`
- L1627: `finishSetup`
- L1631: `[{name:f.own,color:f.color,roleKey:'adult'},...f.members].map`
- L1635: `['Make the bed','Put dishes away','Take out the trash','Tidy the living room','Wipe the table'].map`
- L1641: `fetch(SYNC_API+'/v1/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(lead)}).catch`
- L1643: `fetch('https://07250c9d.sibforms.com/serve/MUIFALcLAwmqxOUQwrQ_O-icisy15FUg1ceg3LlnPWc0S5p-beUT72QUP35r9bvUQUcdTrfnA-fGM1qUY_tht6UsUs5V7WUJD1sjgC3h2sqjizLi0Am2qQ1N5a-X7EBsVqu1RUNXkpUuNnWNY4hSMIoNOkG-KZ2Fo1Vp_uu1XeT63GjtgagqqWnG3ovgLj9IK9M7j7G9adupI6On',{method:'POST',mode:'no-cors',body:fd}).catch`
- L1650: `sortedDayNames`
- L1650: `days.slice().sort`
- L1650: `days.slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map`
- L1651: `scheduleTypeOf`
- L1657: `schedulePhrase`
- L1669: `repeatSummary`
- L1674: `choreWhen`
- L1679: `scheduleControlHTML`
- L1684: `opts.map`
- L1685: `DOWS.map`
- L1688: `readSchedule`
- L1691: `$$('.'+prefix+'Day').filter`
- L1691: `$$('.'+prefix+'Day').filter(x=>x.checked).map`
- L1699: `wireSchedule`
- L1700: `upd`
- L1706: `$$('input[name="'+prefix+'Sched"]').forEach`
- L1707: `$$('.'+prefix+'Day').forEach`
- L1712: `choreSummaryText`
- L1713: `(whoIds||[]).map`
- L1718: `emptyActionsHTML`
- L1723: `labelProgress`
- L1724: `document.querySelectorAll('.bar').forEach`
- L1739: `stopEntryMotion`
- L1741: `entryAnimations.forEach`
- L1743: `motionPreference.addEventListener`
- L1744: `entryAnimation`
- L1747: `release`
- L1750: `animateBoardEntry`
- L1753: `ArrowFunctionExpression`
- L1755: `entries.filter`
- L1755: `entries.filter(e=>e.isIntersecting).forEach`
- L1762: `target.querySelectorAll('.pulse circle[stroke-dashoffset]').forEach`
- L1768: `cards.forEach`
- L1770: `render`
- L1788: `ub.addEventListener`
- L1788: `openPinDialog`
- L1789: `openPinDialog`
- L1798: `bm.addEventListener`
- L1802: `weatherLineHTML`
- L1808: `vBoard`
- L1817: `gsSteps.filter`
- L1823: `gsSteps.map`
- L1838: `DB.chores.forEach`
- L1841: `c.people.forEach`
- L1853: `DB.routines.filter`
- L1853: `DB.routines.filter(r=>!r.paused&&routineDue(r,T)).forEach`
- L1855: `r.steps.every`
- L1857: `dueRoutines.reduce`
- L1857: `dueRoutines.reduce`
- L1860: `DB.vision.targets.reduce`
- L1861: `DB.vision.cards.filter`
- L1861: `pc.reduce`
- L1872: `previewText`
- L1881: `visiblePeople().map`
- L1882: `dueRoutines.filter`
- L1883: `DB.routines.some`
- L1884: `visRoutines.slice(0,3).forEach`
- L1891: `visiblePeople().map`
- L1892: `duePairs.filter`
- L1893: `mine.filter`
- L1894: `visiblePeople().map(p=>{
        const mine=duePairs.filter(x=>x.person===p.id);
        return {p,total:mine.length,done:mine.filter(x=>x.done).length};
      }).filter`
- L1895: `DB.chores.some`
- L1895: `c.people.some`
- L1896: `respPeople.slice(0,3).forEach`
- L1902: `DB.chores.filter`
- L1903: `starters.slice(0,5).map`
- L1908: `dt.slice(0,3).map`
- L1915: `SLOTS.forEach`
- L1924: `DB.events.filter`
- L1924: `DB.events.filter(e=>e.date>=T&&e.date<=wkEnd).forEach`
- L1928: `feedOccurrences(T,wkEnd,false).forEach`
- L1932: `wkRows.sort`
- L1935: `wkRows.slice(0,3).forEach`
- L1951: `DB.vision.targets.some`
- L1951: `DB.vision.cards.some`
- L1952: `DB.ledger.some`
- L1953: `DB.events.some`
- L1956: `focusRows.map`
- L1959: `[respPct,goalsPct,routinePct].filter`
- L1960: `pulseVals.reduce`
- L1962: `ring`
- L1975: `DB.lists.filter`
- L1975: `DB.lists.filter(l=>l.template==='usesoon'&&!l.priv).forEach`
- L1979: `urg.slice(0,5).map`
- L1981: `DB.meds.filter`
- L1982: `lowMeds.map`
- L1987: `DB.people.filter`
- L1987: `DB.people.filter(p=>p.role==='child').forEach`
- L1988: `DB.feelings.find`
- L1990: `FEELINGS.map`
- L1997: `DB.handover.map`
- L2004: `renderBoardExtras`
- L2008: `wireWx`
- L2009: `root.querySelectorAll('[data-act="unit"]').forEach`
- L2009: `b.addEventListener`
- L2009: `loadWeather().then`
- L2011: `wireBoard`
- L2014: `app.querySelectorAll('[data-setup-go]').forEach`
- L2014: `b.addEventListener`
- L2015: `sampleBtn.addEventListener`
- L2016: `app.querySelectorAll('[data-empty-event]').forEach`
- L2016: `b.addEventListener`
- L2017: `app.querySelectorAll('[data-empty-chore]').forEach`
- L2017: `b.addEventListener`
- L2018: `app.querySelectorAll('[data-routine-open]').forEach`
- L2018: `b.addEventListener`
- L2019: `app.querySelectorAll('[data-feed-idx]').forEach`
- L2019: `b.addEventListener`
- L2020: `sdBtn.addEventListener`
- L2021: `scBtn.addEventListener`
- L2022: `app.querySelectorAll('[data-goto]').forEach`
- L2022: `b.addEventListener`
- L2023: `app.querySelectorAll('[data-choretap]').forEach`
- L2023: `b.addEventListener`
- L2024: `DB.chores.find`
- L2030: `earners.forEach`
- L2034: `earners.forEach`
- L2038: `app.querySelectorAll('[data-medtod]').forEach`
- L2038: `b.addEventListener`
- L2039: `DB.meds.find`
- L2042: `app.querySelectorAll('[data-feel]').forEach`
- L2042: `b.addEventListener`
- L2044: `DB.feelings.filter`
- L2050: `wireHandover`
- L2051: `app.querySelectorAll('[data-hand]').forEach`
- L2051: `c.addEventListener`
- L2052: `DB.handover.find`
- L2054: `app.querySelectorAll('[data-hand-del]').forEach`
- L2054: `b.addEventListener`
- L2054: `DB.handover.filter`
- L2056: `ha.addEventListener`
- L2058: `setInterval`
- L2070: `saveFeedCache`
- L2071: `calFeeds`
- L2093: `fmtTimeHM`
- L2106: `icsPad`
- L2107: `icsDstr`
- L2108: `icsParseDT`
- L2122: `icsUnescape`
- L2123: `parseICS`
- L2126: `raw.split('\n').forEach`
- L2128: `lines.forEach`
- L2141: `events.map`
- L2154: `icsParseRRULE`
- L2157: `String(r||'').split(';').forEach`
- L2164: `v.split(',').forEach`
- L2168: `v.split(',').forEach`
- L2169: `v.split(',').forEach`
- L2173: `icsAddDays`
- L2174: `icsDow`
- L2175: `icsMonthDays`
- L2176: `icsMonthlyDates`
- L2179: `rr.bymonthday.forEach`
- L2181: `rr.byday.forEach`
- L2191: `icsExpandEvent`
- L2197: `stopFor`
- L2202: `rr.byday.map`
- L2202: `Array.from(new Set(rr.byday.map(b=>b.dow))).sort`
- L2249: `starts.forEach`
- L2272: `acceptText`
- L2279: `fetchText`
- L2281: `setTimeout`
- L2299: `refreshAllFeeds`
- L2303: `feeds.map`
- L2312: `refreshAllFeeds().then`
- L2319: `calFeeds().forEach`
- L2321: `(feedCache[f.id]||[]).forEach`
- L2322: `icsExpandEvent(ev,rangeStart,rangeEnd).forEach`
- L2327: `out.sort`
- L2330: `feedStatusHTML`
- L2337: `feedEventDialog`
- L2346: `removeFeedDialog`
- L2351: `$('#feedDelYes').addEventListener`
- L2352: `calFeeds().filter`
- L2364: `calChoreMatch`
- L2371: `vCalendar`
- L2380: `DB.people.map`
- L2384: `DOWS.map`
- L2390: `evs.slice(0,3).map`
- L2399: `evs.map`
- L2405: `DB.events.filter`
- L2405: `DB.chores.filter`
- L2409: `evs.forEach`
- L2410: `jobs.forEach`
- L2410: `c.people.map`
- L2411: `focc.forEach`
- L2418: `feeds.forEach`
- L2423: `MEMBER_COLORS.map`
- L2428: `app.querySelectorAll('[data-day]').forEach`
- L2428: `b.addEventListener`
- L2429: `app.querySelectorAll('[data-cal]').forEach`
- L2429: `b.addEventListener`
- L2438: `app.querySelectorAll('[data-ev-edit]').forEach`
- L2438: `b.addEventListener`
- L2438: `DB.events.find`
- L2439: `app.querySelectorAll('[data-ev-del]').forEach`
- L2439: `b.addEventListener`
- L2439: `DB.events.filter`
- L2440: `app.querySelectorAll('[data-empty-event]').forEach`
- L2440: `b.addEventListener`
- L2441: `app.querySelectorAll('[data-empty-chore]').forEach`
- L2441: `b.addEventListener`
- L2443: `app.querySelectorAll('[data-pfilter]').forEach`
- L2443: `b.addEventListener`
- L2445: `app.querySelectorAll('[data-feed-idx]').forEach`
- L2445: `b.addEventListener`
- L2454: `captureFeedDrafts`
- L2458: `app.querySelectorAll('[data-feed-color]').forEach`
- L2458: `b.addEventListener`
- L2458: `app.querySelectorAll('[data-feed-color]').forEach`
- L2459: `app.querySelectorAll('[data-feed-refresh]').forEach`
- L2459: `b.addEventListener`
- L2460: `calFeeds().find`
- L2462: `fetchFeed(f).then`
- L2464: `app.querySelectorAll('[data-feed-del]').forEach`
- L2464: `b.addEventListener`
- L2465: `calFeeds().find`
- L2468: `feedAddBtn.addEventListener`
- L2474: `calFeeds().some`
- L2480: `fetchFeed(feed).then`
- L2484: `calTitle`
- L2489: `calItems`
- L2491: `DB.events.filter`
- L2491: `DB.events.filter(e=>e.date===ds&&calPersonMatch(e.person)).forEach`
- L2492: `DB.chores.filter`
- L2492: `DB.chores.filter(c=>(c.date===ds||(c.days&&c.days.length&&c.days.includes(parseD(ds).getDay())))&&calChoreMatch(c)).forEach`
- L2493: `feedOccurrences(ds,ds,true).forEach`
- L2496: `eventDialog`
- L2507: `check`
- L2509: `DB.events.find`
- L2515: `$('#evSave').addEventListener`
- L2525: `vChores`
- L2529: `CHORE_SUGGESTIONS.map`
- L2531: `DB.people.map`
- L2539: `DB.chores.forEach`
- L2542: `c.people.map`
- L2547: `c.people.forEach`
- L2555: `app.querySelectorAll('[data-suggest]').forEach`
- L2555: `b.addEventListener`
- L2556: `updChSummary`
- L2556: `$$('.chWho').filter`
- L2556: `$$('.chWho').filter(x=>x.checked).map`
- L2558: `$$('.chWho').forEach`
- L2558: `c.addEventListener`
- L2559: `chCoinsEl.addEventListener`
- L2561: `$('#chAdd').addEventListener`
- L2563: `$$('.chWho').filter`
- L2563: `$$('.chWho').filter(x=>x.checked).map`
- L2574: `app.querySelectorAll('[data-chdone]').forEach`
- L2574: `b.addEventListener`
- L2575: `DB.chores.find`
- L2579: `earners.forEach`
- L2582: `app.querySelectorAll('[data-chdel]').forEach`
- L2582: `b.addEventListener`
- L2582: `DB.chores.filter`
- L2583: `app.querySelectorAll('[data-chedit]').forEach`
- L2583: `b.addEventListener`
- L2583: `DB.chores.find`
- L2586: `choreDialog`
- L2590: `CHORE_SUGGESTIONS.map`
- L2592: `DB.people.map`
- L2600: `$$('#dlgBody [data-cesuggest]').forEach`
- L2600: `b.addEventListener`
- L2601: `updCeSummary`
- L2601: `$$('.ceWho').filter`
- L2601: `$$('.ceWho').filter(x=>x.checked).map`
- L2603: `$$('.ceWho').forEach`
- L2603: `cb.addEventListener`
- L2604: `ceCoinsEl.addEventListener`
- L2606: `$('#ceSave').addEventListener`
- L2608: `$$('.ceWho').filter`
- L2608: `$$('.ceWho').filter(x=>x.checked).map`
- L2630: `vRoutines`
- L2633: `TEMPLATES.map`
- L2634: `DB.people.filter`
- L2634: `DB.people.filter(p=>p.role!=='pet').map`
- L2635: `DB.people.map`
- L2637: `DOWS.map`
- L2638: `DB.routines.filter`
- L2640: `list.forEach`
- L2642: `r.steps.filter`
- L2646: `r.steps.forEach`
- L2657: `setTimeout`
- L2658: `$('#rtRepeat').addEventListener`
- L2659: `$('#rtAdd').addEventListener`
- L2661: `$$('.rtDay').filter`
- L2661: `$$('.rtDay').filter(x=>x.checked).map`
- L2665: `app.querySelectorAll('[data-tpl]').forEach`
- L2665: `b.addEventListener`
- L2667: `t.steps.map`
- L2670: `app.querySelectorAll('[data-step]').forEach`
- L2670: `b.addEventListener`
- L2671: `DB.routines.find`
- L2673: `r.steps.every`
- L2678: `app.querySelectorAll('[data-rt-pause]').forEach`
- L2678: `b.addEventListener`
- L2678: `DB.routines.find`
- L2679: `app.querySelectorAll('[data-rt-del]').forEach`
- L2679: `b.addEventListener`
- L2679: `DB.routines.filter`
- L2680: `app.querySelectorAll('[data-rt-edit]').forEach`
- L2680: `b.addEventListener`
- L2680: `DB.routines.find`
- L2682: `routineDialog`
- L2684: `draw`
- L2688: `DOWS.map`
- L2689: `r.steps.map`
- L2693: `$$('#dlgBody [data-rd-step]').forEach`
- L2693: `inp.addEventListener`
- L2694: `$$('#dlgBody [data-rd-del]').forEach`
- L2694: `b.addEventListener`
- L2695: `$$('#dlgBody [data-rd-icon]').forEach`
- L2695: `b.addEventListener`
- L2697: `STEP_ICONS.map`
- L2698: `$$('#rdIconPick [data-pick]').forEach`
- L2698: `pb.addEventListener`
- L2700: `$('#rdAddStep').addEventListener`
- L2701: `$('#rdSave').addEventListener`
- L2703: `$$('.rdDay').filter`
- L2703: `$$('.rdDay').filter(x=>x.checked).map`
- L2711: `vCoins`
- L2714: `DB.people.filter`
- L2714: `DB.people.filter(p=>p.role!=='pet').forEach`
- L2721: `DB.rewards.forEach`
- L2723: `DB.people.filter`
- L2723: `DB.people.filter(p=>p.role!=='pet').map`
- L2735: `DB.people.filter`
- L2735: `DB.people.filter(p=>p.role!=='pet').map`
- L2741: `[...DB.ledger].sort`
- L2743: `led.forEach`
- L2747: `disciplineHTML`
- L2749: `DB.discipline.strikes.filter`
- L2752: `DB.people.filter`
- L2752: `DB.people.filter(p=>p.role==='child').forEach`
- L2753: `active.filter`
- L2755: `DB.discipline.privileges.forEach`
- L2756: `mine.filter`
- L2756: `DB.discipline.behaviors.find`
- L2761: `mine.forEach`
- L2761: `DB.discipline.behaviors.find`
- L2766: `DB.people.filter`
- L2766: `DB.people.filter(p=>p.role==='child').map`
- L2767: `DB.discipline.behaviors.map`
- L2770: `DB.discipline.behaviors.map`
- L2771: `DB.discipline.privileges.map`
- L2776: `wireCoins`
- L2777: `add.addEventListener`
- L2778: `app.querySelectorAll('[data-rw-del]').forEach`
- L2778: `b.addEventListener`
- L2778: `DB.rewards.filter`
- L2778: `DB.people.forEach`
- L2779: `app.querySelectorAll('[data-pin]').forEach`
- L2779: `b.addEventListener`
- L2780: `app.querySelectorAll('[data-redeem]').forEach`
- L2780: `b.addEventListener`
- L2781: `DB.rewards.find`
- L2787: `adj`
- L2789: `give.addEventListener`
- L2789: `withPin`
- L2790: `take.addEventListener`
- L2790: `withPin`
- L2791: `stAdd.addEventListener`
- L2791: `withPin`
- L2792: `app.querySelectorAll('[data-clear-strike]').forEach`
- L2792: `b.addEventListener`
- L2792: `withPin`
- L2792: `DB.discipline.strikes.find`
- L2793: `bh.addEventListener`
- L2793: `withPin`
- L2794: `pv.addEventListener`
- L2794: `withPin`
- L2795: `app.querySelectorAll('[data-bh-del]').forEach`
- L2795: `b.addEventListener`
- L2795: `withPin`
- L2795: `DB.discipline.behaviors.filter`
- L2796: `app.querySelectorAll('[data-pv-del]').forEach`
- L2796: `b.addEventListener`
- L2796: `withPin`
- L2796: `DB.discipline.privileges.filter`
- L2800: `mealAt`
- L2801: `vMeals`
- L2809: `SLOTS.forEach`
- L2812: `Object.entries(m.notes||{}).map`
- L2816: `DB.people.filter`
- L2816: `DB.people.filter(p=>p.role!=='pet').map`
- L2826: `Object.keys(DB.meals).filter`
- L2829: `past.forEach`
- L2829: `SLOTS.map`
- L2833: `app.querySelectorAll('[data-mw]').forEach`
- L2833: `b.addEventListener`
- L2835: `showMealSaved`
- L2835: `setTimeout`
- L2836: `app.querySelectorAll('[data-meal-open]').forEach`
- L2836: `b.addEventListener`
- L2837: `app.querySelectorAll('[data-mealclose]').forEach`
- L2837: `b.addEventListener`
- L2838: `app.querySelectorAll('[data-mealsave]').forEach`
- L2838: `b.addEventListener`
- L2847: `app.querySelectorAll('[data-mealnote]').forEach`
- L2847: `b.addEventListener`
- L2850: `DB.people.filter`
- L2850: `DB.people.filter(p=>p.role!=='pet').map`
- L2853: `$('#mnSave').addEventListener`
- L2859: `$('#rotBtn').addEventListener`
- L2861: `DB.people.filter`
- L2869: `$('#ingBtn').addEventListener`
- L2870: `DB.lists.find`
- L2874: `SLOTS.forEach`
- L2875: `DB.recipes.find`
- L2876: `r.ings.forEach`
- L2880: `names.forEach`
- L2881: `list.items.some`
- L2885: `vRecipes`
- L2892: `DB.recipes.forEach`
- L2894: `r.ings.map`
- L2901: `$('#rcAdd').addEventListener`
- L2903: `$('#rcIngs').value.split('\n').map`
- L2903: `$('#rcIngs').value.split('\n').map(l=>l.trim()).filter(Boolean).map`
- L2903: `l.split('|').map`
- L2906: `app.querySelectorAll('[data-rc-del]').forEach`
- L2906: `b.addEventListener`
- L2906: `DB.recipes.filter`
- L2907: `app.querySelectorAll('[data-rc-plan]').forEach`
- L2907: `b.addEventListener`
- L2907: `DB.recipes.find`
- L2909: `app.querySelectorAll('[data-rc-shop]').forEach`
- L2909: `b.addEventListener`
- L2909: `DB.recipes.find`
- L2910: `DB.lists.find`
- L2912: `r.ings.forEach`
- L2912: `list.items.some`
- L2923: `usDaysBetween`
- L2924: `useSoonStatus`
- L2929: `useSoonSortedItems`
- L2930: `(l.items||[]).slice().sort`
- L2937: `useSoonUrgentItems`
- L2938: `useSoonSortedItems(l).filter`
- L2941: `vLists`
- L2948: `[['shopping','Shopping'],['usesoon','Use soon'],['packing','Packing'],['blank','Blank']].map`
- L2951: `DB.lists.forEach`
- L2957: `sorted.map`
- L2959: `AISLES.forEach`
- L2960: `l.items.filter`
- L2961: `items.map`
- L2963: `l.items.filter`
- L2964: `others.map`
- L2966: `l.items.map`
- L2968: `AISLES.map`
- L2973: `app.querySelectorAll('[data-lv]').forEach`
- L2973: `b.addEventListener`
- L2974: `$('#nlAdd').addEventListener`
- L2983: `['Phone chargers','Toothbrushes & toothpaste','Pyjamas','Medicines','Snacks for the road'].map`
- L2987: `app.querySelectorAll('[data-ladd]').forEach`
- L2987: `b.addEventListener`
- L2988: `DB.lists.find`
- L2994: `app.querySelectorAll('[data-litem]').forEach`
- L2994: `c.addEventListener`
- L2995: `DB.lists.find`
- L2995: `l.items.find`
- L2998: `app.querySelectorAll('[data-lidel]').forEach`
- L2998: `b.addEventListener`
- L2999: `DB.lists.find`
- L3000: `l.items.filter`
- L3002: `app.querySelectorAll('[data-lpriv]').forEach`
- L3002: `b.addEventListener`
- L3002: `DB.lists.find`
- L3003: `app.querySelectorAll('[data-ldel]').forEach`
- L3003: `b.addEventListener`
- L3003: `DB.lists.filter`
- L3005: `listItemHTML`
- L3008: `useSoonItemHTML`
- L3026: `medFmtShort`
- L3027: `medAddDays`
- L3028: `medDueOn`
- L3038: `medNextDue`
- L3042: `medScheduleSummary`
- L3049: `(m.schedDays||[]).slice().sort`
- L3052: `days.map`
- L3056: `medStockSet`
- L3057: `medReorderSet`
- L3058: `medIsLow`
- L3066: `vMedicine`
- L3071: `DB.meds.forEach`
- L3077: `last7.map`
- L3084: `$('#mdAddBtn').addEventListener`
- L3085: `app.querySelectorAll('[data-med-edit]').forEach`
- L3085: `b.addEventListener`
- L3085: `DB.meds.find`
- L3086: `app.querySelectorAll('[data-med-today]').forEach`
- L3086: `b.addEventListener`
- L3086: `DB.meds.find`
- L3087: `app.querySelectorAll('[data-med-del]').forEach`
- L3087: `b.addEventListener`
- L3087: `DB.meds.filter`
- L3104: `[['daily','Every day'],['everyother','Every other day'],['weekdays','Specific weekdays']].map`
- L3107: `DOWS.map`
- L3113: `readForm`
- L3117: `$$('#dlgBody .mdDay').filter`
- L3117: `$$('#dlgBody .mdDay').filter(x=>x.checked).map`
- L3119: `upd`
- L3125: `$$('#dlgBody input[name="mdSched"]').forEach`
- L3126: `$$('#dlgBody .mdDay').forEach`
- L3129: `$('#mdSave').addEventListener`
- L3147: `vHabits`
- L3152: `DB.people.filter`
- L3154: `childList.forEach`
- L3155: `DB.feelings.find`
- L3157: `FEELINGS.map`
- L3164: `DB.habits.forEach`
- L3167: `days.map`
- L3168: `days.map`
- L3170: `DB.people.filter`
- L3170: `DB.people.filter(p=>p.role!=='pet').map`
- L3173: `[...DB.feelings].sort`
- L3175: `fl.forEach`
- L3175: `FEELINGS.find`
- L3179: `app.querySelectorAll('[data-feel]').forEach`
- L3179: `b.addEventListener`
- L3181: `DB.feelings.filter`
- L3185: `$('#hbAdd').addEventListener`
- L3186: `app.querySelectorAll('[data-hb]').forEach`
- L3186: `c.addEventListener`
- L3186: `DB.habits.find`
- L3187: `app.querySelectorAll('[data-hb-del]').forEach`
- L3187: `b.addEventListener`
- L3187: `DB.habits.filter`
- L3191: `vVision`
- L3195: `V.values.map`
- L3204: `V.targets.forEach`
- L3209: `V.cards.forEach`
- L3218: `$('#vsSave').addEventListener`
- L3218: `$('#vsValues').value.split('\n').map`
- L3219: `$('#tgAdd').addEventListener`
- L3220: `app.querySelectorAll('[data-tg-plus]').forEach`
- L3220: `b.addEventListener`
- L3220: `V.targets.find`
- L3221: `app.querySelectorAll('[data-tg-minus]').forEach`
- L3221: `b.addEventListener`
- L3221: `V.targets.find`
- L3222: `app.querySelectorAll('[data-tg-del]').forEach`
- L3222: `b.addEventListener`
- L3222: `V.targets.filter`
- L3223: `$('#vcAdd').addEventListener`
- L3224: `app.querySelectorAll('[data-vc-edit]').forEach`
- L3224: `b.addEventListener`
- L3224: `V.cards.find`
- L3225: `app.querySelectorAll('[data-vc-del]').forEach`
- L3225: `b.addEventListener`
- L3225: `V.cards.filter`
- L3226: `app.querySelectorAll('[data-vc-up]').forEach`
- L3226: `b.addEventListener`
- L3227: `app.querySelectorAll('[data-vc-down]').forEach`
- L3227: `b.addEventListener`
- L3229: `visionCardDialog`
- L3235: `cols.map`
- L3240: `$$('#dlgBody .vcCol').forEach`
- L3240: `b.addEventListener`
- L3240: `$$('#dlgBody .vcCol').forEach`
- L3241: `$('#vcSave').addEventListener`
- L3250: `vMoney`
- L3254: `DB.bills.forEach`
- L3260: `DB.debts.forEach`
- L3267: `$('#blAdd').addEventListener`
- L3268: `app.querySelectorAll('[data-bill-del]').forEach`
- L3268: `b.addEventListener`
- L3268: `DB.bills.filter`
- L3269: `$('#dbAdd').addEventListener`
- L3270: `app.querySelectorAll('[data-debt-pay]').forEach`
- L3270: `b.addEventListener`
- L3270: `DB.debts.find`
- L3271: `app.querySelectorAll('[data-debt-del]').forEach`
- L3271: `b.addEventListener`
- L3271: `DB.debts.filter`
- L3275: `parseHelperText`
- L3277: `text.split('\n').map`
- L3280: `lines.forEach`
- L3298: `vHelper`
- L3304: `DB.approvals.forEach`
- L3307: `SLOTS.map`
- L3308: `AISLES.map`
- L3314: `$('#hpMake').addEventListener`
- L3320: `syncDraft`
- L3321: `DB.approvals.find`
- L3329: `app.querySelectorAll('[data-ap-ok]').forEach`
- L3329: `b.addEventListener`
- L3333: `DB.lists.find`
- L3334: `DB.approvals.filter`
- L3336: `app.querySelectorAll('[data-ap-no]').forEach`
- L3336: `b.addEventListener`
- L3336: `DB.approvals.filter`
- L3340: `vCare`
- L3346: `dt.forEach`
- L3349: `DB.events.filter`
- L3351: `evs.forEach`
- L3353: `meds.map`
- L3356: `DB.people.filter`
- L3356: `DB.people.filter(p=>p.role==='child'||p.role==='pet').forEach`
- L3366: `drawWheel`
- L3371: `opts.forEach`
- L3380: `vPlay`
- L3381: `DB.people.filter`
- L3381: `DB.people.filter(p=>p.role!=='pet').map`
- L3391: `$('#wheelSet').addEventListener`
- L3391: `$('#wheelOpts').value.split('\n').map`
- L3392: `$('#spinBtn').addEventListener`
- L3396: `step`
- L3404: `paintTimers`
- L3407: `ids.map`
- L3410: `el.querySelectorAll('[data-tm-del]').forEach`
- L3410: `b.addEventListener`
- L3413: `$('#tmAdd').addEventListener`
- L3416: `setInterval`
- L3424: `vMore`
- L3451: `groups.forEach`
- L3453: `items.forEach`
- L3457: `app.querySelectorAll('[data-more-go]').forEach`
- L3457: `b.addEventListener`
- L3461: `vHandover`
- L3467: `DB.handover.map`
- L3474: `hhSave.addEventListener`
- L3475: `hhInput.addEventListener`
- L3479: `vDiscipline`
- L3486: `vDisplay`
- L3493: `$('#dspOpen').addEventListener`
- L3494: `$('#dspPriv').addEventListener`
- L3495: `app.querySelectorAll('[data-goto]').forEach`
- L3495: `b.addEventListener`
- L3499: `setGroupOpen`
- L3505: `setGroupClose`
- L3517: `applySettingsFilter`
- L3519: `$$('.setgroup').forEach`
- L3528: `wireSettingsChrome`
- L3529: `app.querySelectorAll('[data-setrow]').forEach`
- L3529: `b.addEventListener`
- L3536: `si.addEventListener`
- L3538: `sb.addEventListener`
- L3540: `vSettings`
- L3547: `DB.people.slice(0,3).map`
- L3548: `DB.people.forEach`
- L3566: `DB.duties.forEach`
- L3567: `DOW.map`
- L3567: `DB.people.map`
- L3600: `[['vision','Vision banner'],['weather','Weather'],['duties','On duty today'],['feelings','Feelings check-in'],['coins','Coins summary'],['handover','Handover list']].map`
- L3637: `personDialog`
- L3650: `pfPhoto.addEventListener`
- L3652: `downscalePhoto`
- L3660: `pfClear.addEventListener`
- L3666: `$('#pfSave').addEventListener`
- L3673: `wireSettings`
- L3678: `turnOn.addEventListener`
- L3687: `setTimeout`
- L3689: `setTimeout`
- L3692: `joinBtn.addEventListener`
- L3705: `$('#joinCancel').addEventListener`
- L3706: `$('#joinConfirm').addEventListener`
- L3710: `setTimeout`
- L3715: `nowBtn.addEventListener`
- L3728: `stopBtn.addEventListener`
- L3731: `setTimeout`
- L3734: `setTimeout`
- L3737: `$('#licPaySave').addEventListener`
- L3738: `$('#licUnlock').addEventListener`
- L3744: `ownSet.addEventListener`
- L3745: `ownTrial.addEventListener`
- L3747: `setTimeout`
- L3749: `pinSetBtn.addEventListener`
- L3750: `pinChangeBtn.addEventListener`
- L3751: `pinRemoveBtn.addEventListener`
- L3752: `$('#pAdd').addEventListener`
- L3753: `app.querySelectorAll('[data-p-edit]').forEach`
- L3753: `b.addEventListener`
- L3754: `app.querySelectorAll('[data-p-del]').forEach`
- L3754: `b.addEventListener`
- L3754: `DB.people.filter`
- L3755: `$('#duAdd').addEventListener`
- L3756: `app.querySelectorAll('[data-duty-del]').forEach`
- L3756: `b.addEventListener`
- L3756: `DB.duties.filter`
- L3757: `$('#wxSave').addEventListener`
- L3757: `loadWeather().then`
- L3758: `$('#dpSave').addEventListener`
- L3759: `$$('.dpCard').forEach`
- L3760: `$('#dpPreview').addEventListener`
- L3761: `$('#vsClear').addEventListener`
- L3764: `setTimeout`
- L3766: `app.querySelectorAll('[data-cb-restore]').forEach`
- L3766: `btn.addEventListener`
- L3772: `$('#cbRestoreYes').addEventListener`
- L3786: `$('#dtImport').addEventListener`
- L3789: `r.onload`
- L3792: `$('#dtReset').addEventListener`
- L3795: `setTimeout`
- L3803: `messageSeen`
- L3804: `pendingMessages`
- L3804: `DB.messages.filter`
- L3804: `DB.messages.filter(m=>m.kind==='announce'&&!messageSeen(m).length).sort`
- L3805: `messageTime`
- L3806: `messageReceipt`
- L3806: `seen.map`
- L3807: `messageItem`
- L3808: `messagesCardHTML`
- L3809: `DB.messages.filter`
- L3809: `DB.messages.filter(m=>m.kind==='note').slice().sort`
- L3810: `DB.messages.filter`
- L3813: `wireMessages`
- L3813: `root.querySelectorAll('#sendMessage,[data-message-compose]').forEach`
- L3813: `root.querySelectorAll('[data-message-ack]').forEach`
- L3813: `b.onclick`
- L3814: `pushMessageChange`
- L3814: `setTimeout`
- L3815: `openMessageComposer`
- L3816: `kids().map`
- L3816: `MESSAGE_PRESETS.map`
- L3817: `count`
- L3818: `$$('[data-message-preset]').forEach`
- L3818: `b.onclick`
- L3819: `$('#messageKind').onchange`
- L3820: `$('#messageForm').onsubmit`
- L3822: `ackMessage`
- L3824: `DB.messages.find`
- L3828: `unlockMessageAudio`
- L3829: `messageAudio.resume().catch`
- L3833: `messageChime`
- L3835: `[660,880].forEach`
- L3837: `paintMessageDisplay`
- L3845: `$('#displayMessageAck').onclick`
- L3850: `setInterval`
- L3851: `setInterval`
- L3851: `DB.messages.filter`
- L3851: `DB.messages.filter(m=>m.kind==='note').slice().sort`
- L3855: `openDisplay`
- L3860: `setTimeout`
- L3860: `setTimeout`
- L3864: `closeDisplay`
- L3870: `$('#displayOverlay').addEventListener`
- L3875: `DB.lists.filter`
- L3876: `pub.find`
- L3884: `DB.events.filter`
- L3884: `DB.events.filter(e=>e.date===T).slice().sort`
- L3885: `evs.forEach`
- L3886: `feedOccurrences(T,T,false).forEach`
- L3892: `list.items.filter`
- L3893: `items.map`
- L3899: `paintDisplay`
- L3907: `parents().map`
- L3908: `exit.querySelectorAll('[data-exit-parent],[data-exit-any]').forEach`
- L3919: `DB.vision.cards.map`
- L3928: `$('#displayBtn').addEventListener`
- L3929: `$('#privacyBtn').addEventListener`
- L3932: `['pointerdown','keydown','touchstart'].forEach`
- L3932: `document.addEventListener`
- L3933: `setInterval`
- L3936: `$('#syncBtn').addEventListener`
- L3937: `$('#pinLockBtn').addEventListener`
- L3940: `openPinDialog`
- L3944: `async()=>{
      if(firstRun){render();return;}
      if(syncOn()){ try{ await syncOnOpen(); }catch(e){} }
      startSyncPolling();
      render();
      refreshAllFeeds().then(()=>{ if(view==='board'||view==='calendar') render(); });
      if(DB.settings.zip) loadWeather();
      if(licenseState()==='expired') showLock();
      updateSyncDot();
    }`
- L3949: `refreshAllFeeds().then`

Numeric occurrence inventory (baseline lines). This deliberately includes ordinary indexes, schema/sample values, CSS dimensions, SVG artwork, protocol/status codes, and numbers embedded in copy, so a size or limit is not silently excluded. Values already named or explained are retained in this conservative inventory.

| Line | Values |
| --- | --- |
| 4 | 8 |
| 5 | 1 |
| 23 | 0, 2px, 8px, 101, 90, 40, .07 |
| 24 | 18px |
| 37 | 0, 2px, 8px, 0, 0, 0, .18 |
| 48 | 100% |
| 49 | 0 |
| 51 | 560px, 300px, 96%, -40px, 197, 164, 109, .035, 197, 164, 109, 0, 70% |
| 52 | 640px, 340px, -120px, 12%, 152, 176, 140, .025, 152, 176, 140, 0, 70% |
| 56 | 16px, 1.45 |
| 57 | 1.2, 0 |
| 59 | 2.75rem |
| 60 | 44px, 44px |
| 61 | 44px, 44px |
| 62 | 44px, 44px, 0 |
| 63 | 1px |
| 64 | 12px, .45rem, .8rem, 600 |
| 65 | 45% |
| 69 | 2.75rem, .45rem, .6rem, .875rem, 8px |
| 71 | .45 |
| 72 | 1px |
| 73 | 12px, .45rem, .6rem, 100% |
| 74 | 2px, 1px |
| 75 | 4.5rem |
| 76 | .875rem, 700, .55rem, 0, .2rem |
| 77 | .5rem, 1rem, 600, 2.75rem, .2rem, 0 |
| 78 | 1.3rem, 1.3rem, 44px |
| 80 | 1180px, 0, 0, 14px, 90px |
| 82 | 0, 40, 88%, 8px, 8px, 1px, 0, 4px, 18px, 101, 90, 40, .06 |
| 83 | .6rem, .6rem, 14px, .35rem, 1180px, 0 |
| 84 | 700, 1.45rem, .2px, 1.05 |
| 86 | 64%, 197, 164, 109, .55, 64%, 197, 164, 109, .55, 90%, 90%, 2px, 0, .04em |
| 87 | .66rem, 700, .2em, .18rem |
| 88 | .6rem, 1 |
| 89 | 0, 0 |
| 90 | -16px, -8px, .16 |
| 91 | 700px |
| 93 | 1080px, .875rem, 1.3, 22rem, .4rem |
| 95 | 14px, 0, .5 |
| 96 | 100%, 14px |
| 97 | 30px |
| 98 | 10px, 0, 0, .95rem |
| 100 | 16px, 3.6rem |
| 102 | 1 |
| 103 | .4rem |
| 104 | 8.5rem |
| 105 | 999px, .3rem, .7rem, 800, .875rem |
| 106 | .35rem, .15rem, 14px, .55rem, 1180px, 0 |
| 107 | 999px, .55rem, .95rem, 2.75rem, .35rem |
| 110 | 999px, 1.35rem, 1.35rem, .875rem, 800, 0, .3rem |
| 113 | 14px |
| 115 | 760px, 0, 0 |
| 116 | 1020px, 3, 0 |
| 117 | 1px, 16px |
| 118 | 1.2rem, .4rem |
| 119 | 1.02rem, .6rem, 0, .3rem |
| 121 | -16px, -16px, 12px, 11px, 16px, 1px, 17px, 17px, 0, 0, 1.12rem, 2.8rem |
| 122 | .9rem |
| 123 | .875rem |
| 124 | .5rem |
| 125 | 0, 1 |
| 126 | 1, 1, 10rem, 0 |
| 127 | 1.55rem, 20px, 0, 4px |
| 128 | 0, 0, 12px |
| 130 | 44px, 44px, 50% |
| 131 | 800, 1rem, 0, 0, 2px, 0, 0, 0, 1px, 0, 2px, 6px, 101, 90, 40, .18 |
| 132 | 100%, 100% |
| 133 | 32px, 32px, .875rem |
| 134 | 64px, 64px, 1.5rem |
| 135 | .8rem, .8rem, 50%, 0, 0 |
| 136 | .7rem, .6rem, 0, 1px |
| 139 | .6rem, 100% |
| 140 | 1px, 12px, .5rem, .6rem, .3rem, 0, 3rem |
| 141 | 1.7rem, 1.7rem, 50%, 2px, 0, 0 |
| 142 | 900 |
| 143 | .62 |
| 146 | .875rem, 800, .05em |
| 147 | 1px, 999px, .12rem, .5rem |
| 153 | 1px |
| 154 | 16px |
| 155 | 700 |
| 156 | 1.5rem, .3rem, 0 |
| 159 | 1.3rem |
| 160 | 14px, 1px, 120px, .35rem |
| 161 | 1.15rem |
| 162 | 12px, 13%, 999px |
| 163 | 100%, 999px |
| 166 | 7, 4px |
| 167 | .875rem, 800, .2rem, 0 |
| 168 | 1px, 10px, 74px, 4px, 100% |
| 169 | 2px, 40% |
| 170 | 2px |
| 171 | 800, .875rem |
| 172 | .875rem, 4px, 1px, 4px, 2px |
| 173 | .875rem |
| 175 | 999px, .5rem, .85rem, 2.75rem, .4rem |
| 177 | 2.75rem, 2.75rem, 2.75rem, 50%, 2px, 0, 0, 0 |
| 178 | 0, 0, 0, 2px, 0, 0, 0, 4px |
| 179 | 7, 6px |
| 180 | 700px, 56px |
| 182 | .6rem, .45rem, 0, 1px |
| 183 | 1.4rem, 1.4rem, 44px |
| 184 | .6 |
| 186 | 1.7rem, 900 |
| 189 | 1rem, .5rem, .7rem, 999px |
| 192 | 10px |
| 193 | 320px, 100% |
| 194 | 2rem, 900 |
| 196 | 0, 90 |
| 197 | 24px |
| 198 | 100%, 60rem, 0 |
| 200 | 18vw, 7rem, 700, 1 |
| 201 | 8vw, 2.2rem, 22em |
| 202 | 0, 100%, 100%, .55 |
| 203 | 2 |
| 204 | 18px, 0, 0, 10px, 3 |
| 205 | 24, 34, 27, .65, 242, 240, 221, .4 |
| 206 | 16px, 22px, 3, 700 |
| 207 | 1.7rem, 4.5vw, 2.7rem, 1, 0, 2px, 12px, 0, 0, 0, .7, .02em |
| 209 | 120, 24, 34, 27, .35 |
| 210 | 20px, 28px, 34px |
| 211 | 0 |
| 212 | -12px, 9px, 15px, 2px, 1.8s |
| 213 | 340px, .15 |
| 216 | 1px, 20px, 560px, 94vw, 100%, 0 |
| 217 | 46, 56, 40, .45 |
| 218 | 18px, 82vh |
| 219 | 700 |
| 220 | 700 |
| 221 | 2px, 20px |
| 222 | 7, 4px |
| 223 | 2.2rem, 8px, 1px, 800, 2.2rem |
| 225 | 1px, 10px, .5rem, .7rem, 700 |
| 227 | 1px, 12px, 16px |
| 228 | 1px, 10px, 14px, 700 |
| 230 | .05rem, .35rem, 5px |
| 231 | 26px, .875rem |
| 232 | .2s |
| 233 | .3rem |
| 234 | .3rem |
| 235 | 1.15rem, 2.75rem, .2rem |
| 237 | 1.25rem, 2rem, 0, 0 |
| 239 | .45rem, 999px |
| 240 | .72rem, .72rem, 50%, 0, 0 |
| 244 | 2rem, 900, .04em, 1.15 |
| 245 | 1180px, 10px, 0, 0, 14px |
| 247 | 1px, 10px, 14px, .6rem |
| 248 | 2.4rem |
| 249 | 2px, .4rem, .2rem, 1px, 10px, 0 |
| 250 | 1px, 10px, .2rem, .7rem, .6rem, .7rem |
| 251 | 700, .45rem, 0 |
| 252 | 8px |
| 253 | .7rem, 100%, .75rem, .9rem, 1rem |
| 254 | .875rem, 400, .1rem |
| 255 | 1.25rem, 0, 0 |
| 257 | 1px, 12px |
| 258 | .6rem, 100%, 0, 13px, 14px |
| 260 | 1, 1, 0 |
| 261 | 700, 1.05rem |
| 262 | .875rem, 400 |
| 263 | 1.3rem, 0, 0, .18s |
| 265 | 2px, 14px, 14px, 1px |
| 269 | 999px, 2.75rem, .55rem, .85rem |
| 271 | .4rem, .3rem, 0 |
| 272 | .4rem, 1px, 999px, .55rem, .8rem, 2.75rem, 700, .95rem |
| 273 | 1.1rem, 1.1rem, 44px |
| 276 | .6rem, 100%, .65rem, .9rem, 2.75rem, 1px |
| 277 | 1, 1, 0 |
| 278 | .6rem, 1px, .55rem, .8rem, 12px, 700 |
| 283 | 0 |
| 284 | 760px |
| 285 | 0, 0 |
| 286 | 2 |
| 287 | 2 |
| 289 | 1100px |
| 290 | 3, 0 |
| 294 | .6rem, 100%, 1px, 0, .55rem, .1rem, 3rem, 600 |
| 296 | 35% |
| 297 | 1.2rem, 0, 0 |
| 298 | 1.55rem, 1.55rem, 50%, 2px, 0, 0, 900, .875rem |
| 300 | .55rem, 100%, .45rem, .1rem, 1px, 2.75rem, 2.75rem |
| 302 | 1px, 0, 600 |
| 303 | 35% |
| 304 | 0, 0, 4.4rem, 800, .88rem |
| 306 | .4rem, .2rem |
| 307 | .15rem, 5.2rem |
| 308 | 76px, 76px, 0, 0 |
| 309 | 0, 900, 1.05rem |
| 310 | .875rem, 700 |
| 312 | .875rem |
| 313 | 1.05rem, 16px, 0, 2px |
| 314 | 50%, -50%, 84px, 4, 24, 34, 27, .78, 1px, 242, 240, 221, .4, 999px, .6rem, 1rem, 700, .8s, 92vw |
| 315 | 0 |
| 316 | 16px, 96px, 80, 999px, .55rem, .95rem, 800 |
| 317 | 700, 1px, 10px, .55rem, .7rem, .6rem, 0 |
| 319 | .45rem, .3rem, 0, .4rem |
| 320 | .6rem, 1px, 10px, .6rem, .7rem, 0 |
| 321 | 1.25rem, 1.25rem, 44px, .15rem, 0, 0 |
| 322 | 400, .88rem |
| 324 | 100%, .8rem, .9rem, .6rem |
| 325 | 400, .9rem, .15rem |
| 328 | 3, 0, .5rem, 270px, .6rem, 0 |
| 329 | 1.3rem, 3.4rem, 12px, 800 |
| 330 | .65rem, .9rem, 0, .2rem |
| 331 | 1rem, 1rem, 50%, 2px |
| 335 | 2 |
| 336 | 0 |
| 338 | 0, 0 |
| 339 | 0, 0, 12px |
| 340 | -16px, -16px, 12px, 11px, 16px, 1px, 17px, 17px, 0, 0, 2.8rem |
| 341 | 12px, 8px |
| 343 | 1.12rem, 0, 0, 12px |
| 345 | 1.25rem, 8px, 0 |
| 346 | 0 |
| 349 | 44px, 10px, 1px, 12px |
| 350 | 0, 100%, 300px, 90vw, 12px, 8px, 1px, 45 |
| 351 | 44px, 44px, 4px |
| 352 | 7, 44px |
| 353 | 9, 1, -1 |
| 354 | 44px |
| 355 | 759px |
| 357 | 0, 8px |
| 359 | 1.2rem, .6rem |
| 360 | 2, 1, -1, 0 |
| 361 | 1, 0, 100% |
| 362 | 2, 1 |
| 363 | 5, 0, 4px |
| 364 | 8px, 2px, .875rem, 44px, 10px |
| 365 | 0 |
| 366 | 1, 2, 1, 1, 2, 2 |
| 367 | 0 |
| 377 | 6 |
| 382 | 0 |
| 383 | 0, 120px |
| 385 | 0 |
| 387 | 100%, 0 |
| 388 | 44px, 44px, 0 |
| 389 | 100%, 0 |
| 395 | 0 |
| 398 | 140px, 190px |
| 399 | 0, 12px |
| 401 | 70px, 90vw |
| 402 | 759px, 3, 44px, 64px, .875rem, 0, 100% |
| 408 | 7, 2 |
| 410 | 12px, 20px, 18px, 12px |
| 411 | 2, 1 |
| 412 | 2.2rem, 400 |
| 413 | 0 |
| 414 | .62rem, .23em, 6px |
| 415 | 54px, 54px |
| 416 | .09 |
| 417 | 3, 1, .78rem, 1.4, 12px, 14px, 1px, 12px, 265px, 0 |
| 418 | 600, .72rem, 4px |
| 420 | 1, 1, .875rem |
| 421 | 0, 125px |
| 422 | 1, 2 |
| 423 | 0, 50%, -50%, 100%, 1180px, 42, 5, 0, 8px, 1px, 0, 16px, 16px, 0, 0, 6px, 12px, 6px, 0, -2px, 12px, 70, 88, 63, .06 |
| 424 | 0, 0, 9px, 4px, 54px, .875rem |
| 425 | 1.25rem, 1.1, 400 |
| 426 | 2, 3, 4, 5 |
| 427 | 1px |
| 428 | 1180px, 4px |
| 429 | 1rem, 10px, 0 |
| 430 | 4px, 10px, .875rem, 8px |
| 431 | 10px |
| 432 | 12px, 14px |
| 433 | 1.08rem, -12px, -12px, 10px, 9px, 12px, 13px, 13px, 0, 0, 42px |
| 434 | 2, 6 |
| 435 | 4, 8 |
| 436 | 5 |
| 438 | 7px, 44px, 5px, 0, .875rem, 400 |
| 439 | 0 |
| 440 | .875rem |
| 442 | 8px |
| 443 | 999px, .875rem |
| 444 | 95px, 10px, -12px, 0, 65%, 1px |
| 445 | 110%, 90px, 50%, -25%, 54px |
| 446 | .35, 30%, 65px |
| 447 | 1.05rem |
| 448 | .875rem |
| 450 | 36px, 36px, 0, 0, 36px, 9px, 1px |
| 451 | 26px, 26px, 3px, 50%, 32%, 35%, 0, 25%, 27%, 65%, 65%, 0, 29%, 31%, 0, 0, 0, 1px |
| 452 | 0, 0, 1, .875rem, 0 |
| 453 | 1, 1, 100%, 50px, 43px |
| 454 | 5px, .875rem, 100px, 48px, 5px, 2px, 4px |
| 455 | 7, 6px, 6px, 0, .875rem, 0, 6px, 4px, 0 |
| 456 | 7, 120px |
| 457 | 7, .75rem |
| 458 | 3px, 0, 1, 64px, 64px, 100%, 100%, .7rem, .75rem |
| 459 | 1000px, 4, 0, 4, 310px, 5, 330px |
| 460 | 760px, 999px, 2, 0, 1, -1, 2, 1, 2, 2, 3, 1, -1, 100% |
| 461 | 759px, 0, 14px, 1, -1, 1, 1.8rem, .53rem, 44px, 44px, 2, 1, 2, 2, 3, 1, -1, 100%, 0, .875rem |
| 464 | 10px, 114px |
| 465 | 18px, 4px |
| 466 | 6px |
| 467 | 10px |
| 468 | 4px |
| 469 | 400, .75rem |
| 470 | 6px, 0, 1rem |
| 471 | .875rem, 10px, 0 |
| 472 | 36px, 0, 16px, 3px, 7px, 7px, 0 |
| 473 | 1, 3, 2, 1, 0 |
| 474 | 2, 2, 0, 3, 1, 3 |
| 475 | 5px, 8px, 500 |
| 476 | 1, 1, 90px, .75rem |
| 477 | 7 |
| 478 | 8, .75rem, 1.3 |
| 479 | 1000px, 4, 285px, 5, 310px, 6, .8rem, 6px, 0, 6 |
| 480 | 999px, 0 |
| 482 | 18px |
| 483 | .75rem, 0, 0, 5px, 1.3 |
| 485 | 100px |
| 486 | 8px |
| 487 | 7, 2px, 0, 5px, 0 |
| 488 | 7, 0 |
| 489 | 7, 2, 600, 6px |
| 490 | 44px, 4px, 0 |
| 491 | 0, .8rem, 400, 0 |
| 493 | .75rem, 43px |
| 494 | 0, 0 |
| 495 | 6, .875rem |
| 496 | 6, 4px, 0 |
| 497 | 6, .875rem |
| 498 | 6 |
| 499 | .67rem |
| 500 | 1000px, 4, 270px, 5, 300px, 6, 1.3 |
| 502 | 80px |
| 503 | 8px, 0, 44px, .875rem, 1px |
| 504 | .875rem |
| 505 | 5, 600, .875rem, 0, 0, 4px |
| 507 | 52px |
| 508 | 6 |
| 509 | 6, 0 |
| 511 | 9 |
| 512 | 58% |
| 514 | 92px, 8px |
| 515 | -24px |
| 516 | 0, 2px, 6px, 36, 41, 35, .12 |
| 517 | 42px, 42px, 10px |
| 518 | 42px, 0, 16px, 6px, 0 |
| 519 | 100%, 24px, 66px, 78%, 6px, -12px, 2px, 1px |
| 520 | 8px |
| 521 | 400 |
| 522 | 600 |
| 523 | 44px |
| 524 | 1000px, 4, 258px, 5, 288px |
| 525 | 8px, 7px, 38px |
| 526 | 1.3 |
| 529 | 8 |
| 530 | 6, .875rem |
| 531 | 1.2 |
| 532 | 1.25 |
| 533 | 27px, 27px |
| 534 | 1, 2000, 22, 220, 200, 2024, 2024, 22, 2011, 2012, 3, 203, 3, 203, 1, 200, 2, 203, 2, 203, 200, 200, 202, 3, 204, 3, 204s, 3, 2, 3, 3, 22, 22, 22, 221.25, 22, 22, 22 |
| 535 | 2, 2000, 22, 220, 200, 2024, 2024, 22, 202, 200, 200, 201, 202, 202, 200, 200, 201, 202, 22, 22, 22, 221.25, 22, 22, 22 |
| 536 | 3, 2000, 22, 220, 200, 2024, 2024, 22, 201, 202, 201, 202, 22, 22, 22, 221.25, 22, 22, 22 |
| 537 | 4, 2000, 22, 220, 200, 2024, 2024, 22, 203, 204, 203, 204, 5, 206, 4, 2010, 200, 22, 22, 22, 221.25, 22, 22, 22 |
| 538 | 5, 2000, 22, 220, 200, 2024, 2024, 22, 201, 200, 200, 201, 201, 201, 200, 200, 201, 201, 201, 200, 200, 201, 1, 201, 200, 200, 201, 1, 22, 22, 22, 221.25, 22, 22, 22 |
| 540 | 11 |
| 541 | 7px, 1.2, 1.08rem |
| 542 | 22px, 22px, 0, 0, 22px |
| 543 | 22, 220, 200, 2024, 2024, 22, 207, 200, 200, 201, 2014, 2, 202, 6, 202, 22, 22, 22, 221.25, 22, 22, 22 |
| 544 | 22, 220, 200, 2024, 2024, 22, 2, 206, 200, 201, 201, 2010, 203, 207, 8, 22, 22, 22, 221.25, 22, 22, 22 |
| 545 | 22, 220, 200, 2024, 2024, 22, 203, 200, 201, 200, 200, 6, 203, 203, 200, 200, 200, 200, 5, 202.5, 200, 201, 200, 200, 205, 200, 200, 201, 2010, 205, 200, 200, 201, 207, 7, 22, 22, 22, 221.25, 22, 22, 22 |
| 546 | 22, 220, 200, 2024, 2024, 22, 207, 200, 200, 201, 2014, 22, 22, 22, 221.25, 22, 22, 22 |
| 547 | 22, 220, 200, 2024, 2024, 22, 22, 22, 22, 221.25, 22, 22, 22 |
| 548 | 22, 220, 200, 2024, 2024, 22, 22, 22, 22, 221.25, 22, 22, 22 |
| 549 | 22, 220, 200, 2024, 2024, 22, 203, 200, 201, 200, 200, 206, 203, 203, 200, 200, 200, 200, 203, 200, 201, 200, 200, 206, 203, 203, 200, 200, 200, 200, 203, 200, 201, 200, 200, 206, 203, 203, 200, 200, 200, 200, 203, 200, 201, 200, 200, 206, 203, 203, 200, 200, 200, 200, 22, 22, 22, 221.25, 22, 22, 22 |
| 550 | 22, 220, 200, 2024, 2024, 22, 5, 204, 2011, 202, 202, 209, 201, 2012, 5, 2012, 4, 208, 206, 206, 5, 22, 22, 22, 221.25, 22, 22, 22 |
| 551 | 48px, 5px, 0 |
| 552 | 1.3, 2px |
| 554 | 56px |
| 555 | 6px |
| 556 | 7, 32px, 2px, 0, 4px, 6px, 1.3 |
| 557 | 6, 40px, 4px, 0 |
| 558 | 6, 2px, 0, 4px, 0, 1.3 |
| 559 | 6, 44px, 4px, 0 |
| 560 | 6, 1.25, 2px |
| 561 | 2, 3, 5, 8px, 0, 1.4 |
| 562 | 760px, 999px |
| 563 | 0, 1, 0, 6px, 20px, 12px, 18px, 8px, 0 |
| 564 | 1, 1 |
| 565 | 2rem, .15em |
| 566 | 46px, 46px |
| 567 | 2, 1, 3, 10px, 12px, .875rem, 1.3 |
| 568 | .875rem |
| 569 | 1, 2, 0, 84px, 44px |
| 570 | 1, 2 |
| 574 | 650px, 40px, 80px, 32px, 1px, 18px |
| 575 | 2.25rem, 1.2, 12px, 0, 24px |
| 576 | 1.3rem, 0, 0, 8px |
| 577 | 1.6, 24px, 12px, 0, 12px, 12px, 0 |
| 578 | 20px, 1px, 14px, 24px, 0 |
| 579 | 1.8rem |
| 580 | 16px, 32px |
| 581 | 12px, 0, 0, 120px, 12px, 0 |
| 582 | 600px, 22px, 20px, 48px, 1.8rem |
| 585 | 1000px, 0 |
| 586 | 2000, 0, 0, 24, 24, 8, 9, 8, 1.5 |
| 587 | 1.35rem, 1.4, 12px, 0 |
| 588 | 10px, 0, 1px |
| 589 | 8px, 12px, 0 |
| 590 | .875rem, 44px |
| 592 | 100px |
| 593 | 80px, 24px, 64px |
| 595 | 900px, 100%, 0 |
| 597 | 1px, 24px, 24px, 5vw, 64px |
| 598 | 1.6rem, 3.3vw, 3rem |
| 599 | 72px, 220px, 1.5rem, 20px |
| 600 | 1.1rem, 24px |
| 601 | 110 |
| 608 | 86, 52, 0, 0, 86, 52, 1.6, 48, 34, 44, 22, 80, 6, 36, 9, -2, -12, -10, 1, 12, 10, 27, 9, -3, -11, -12, 2, 11, 12, 18, 8, -4, -9, -13, 3, 9, 13 |
| 609 | 54, 54 |
| 613 | 31, 27 |
| 616 | 0 |
| 620 | .875rem |
| 626 | 0, 0, 1200, 14, 1.5, 4, 10, -6, 12, -4, 4, 6, 6, 318, 4, 2.6, 698, 8, 2.6, 1076, 10, 2.6 |
| 637 | 2.6rem |
| 638 | 1.6rem, .3rem, 0 |
| 639 | 0 |
| 654 | 560px, 300px, 92%, -40px, 197, 164, 109, .16, 197, 164, 109, 0, 70%, 640px, 340px, -120px, 20%, 152, 176, 140, .12, 152, 176, 140, 0, 70% |
| 655 | 640px, 100% |
| 656 | 300, 86, 0, 0, 300, 86, 78vw, 1.4, .85, 43, 12, -12, 55, 10, 10, 43, -12, 55, 10, 30, 31, 3, 40, 65, 3, 270, 31, 3, 260, 65, 3, 1.3, 49.4, 8, 52.2, 6, 48, 57, 57, 64.4, 6, 150, 39.8, 2.2, 135.8, 46.4, 2, 133.6, 57, 2, 166.4, 57, 2, 150, 70.8, 2, 36, 12, 36, 3, 33.5, 5, 3, 63, 5.9, 4.2, 8.4, 7.1, 8.4, 10, 7, 4.7, 0, 0, 1, 8.4, 2.9, 4.7, 4.7, 0, 0, 1, 8.4, 2, 3.3, 2.5, 6.2, 8.4, 10, 2 |
| 657 | .18em, 800 |
| 658 | 6px, 31, 27 |
| 659 | 150px, .4rem, 14px, 0 |
| 660 | 1.7rem |
| 662 | 14px, 0 |
| 663 | 2px, 16px, 12px, 18px, 0, 6px, 24px, 101, 90, 40, .1, 800, 1.8rem, 900, 23 |
| 664 | 1px, 16px, 12px, 18px, 0, 6px, 24px, 101, 90, 40, .08, 800, 1.8rem, 900, 38 |
| 672 | 1.2em |
| 674 | 14px, .92rem |
| 684 | 36, 2, 9, 36, -3 |
| 685 | 2, 0 |
| 686 | +1 |
| 688 | 00, 00 |
| 689 | 00, 00 |
| 692 | 39 |
| 695 | 0, 0, 1200, 14, 1.5, 4, 10, -6, 12, -4, 4, 6, 6, 318, 4, 2.6, 698, 8, 2.6, 1076, 10, 2.6 |
| 696 | 0, 0, 2 |
| 703 | 256 |
| 704 | 16, 2, 0 |
| 706 | 256 |
| 718 | 38 |
| 719 | 36 |
| 720 | 9, 555, 0142 |
| 721 | 6, 555, 0142 |
| 722 | 1, 12, 30, 2, 00 |
| 723 | 4, 555, 0119 |
| 731 | 30 |
| 732 | 20 |
| 733 | 15 |
| 737 | 1 |
| 742 | 2, 2 |
| 747 | 3, 10 |
| 748 | 12, 40 |
| 749 | 40, 100 |
| 752 | 25 |
| 753 | 60 |
| 754 | 45 |
| 755 | 35 |
| 756 | 40 |
| 761 | 0, 10, 00 |
| 762 | 1, 17, 30 |
| 763 | 2, 19, 00 |
| 764 | 4, 09, 00 |
| 767 | 2 |
| 768 | 1 |
| 769 | 3 |
| 770 | 2, 1 |
| 773 | 1, 2, 3, 4, 5 |
| 778 | 12 |
| 779 | 8 |
| 782 | 3, 2 |
| 786 | 5 |
| 789 | 1, 1 |
| 790 | 15 |
| 825 | +1 |
| 833 | 0 |
| 840 | 0 |
| 841 | 0 |
| 849 | 0 |
| 857 | 2px |
| 858 | 0, 0, 2 |
| 859 | 2px |
| 870 | 96 |
| 873 | 0, 2, 0, 2 |
| 874 | 0, 0 |
| 875 | 0.82 |
| 884 | 256 |
| 920 | 0, 1000 |
| 922 | .2rem, 0, 0, 4 |
| 924 | 1.25em, .3rem, 0, 0 |
| 925 | .2rem, 0, 0 |
| 927 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 0 |
| 929 | 12px |
| 935 | 0 |
| 936 | 0, 1 |
| 938 | 0 |
| 942 | 0, 0, 500 |
| 945 | 4, 0 |
| 948 | 0, 0 |
| 954 | 3 |
| 955 | 0, +30000 |
| 965 | 0 |
| 969 | 0, -1 |
| 970 | 4 |
| 972 | 4 |
| 982 | .2rem, 0, 0, 4 |
| 983 | 4, 4 |
| 984 | 4 |
| 985 | 1.25em |
| 986 | 8px |
| 992 | 4, 4 |
| 997 | 0, 0 |
| 1011 | 0, 0 |
| 1022 | 0, 26, 100, 0.5 |
| 1024 | 2600 |
| 1033 | 86400000 |
| 1034 | 5 |
| 1038 | 0 |
| 1051 | 1 |
| 1058 | 0 |
| 1061 | 1.5rem |
| 1063 | 10px, 1px, 14px, 10px, 14px, 0, 4px, 16px, 101, 90, 40, .08 |
| 1065 | 5000 |
| 1068 | 23 |
| 1069 | 38 |
| 1073 | 2px |
| 1087 | 2 |
| 1089 | 2000 |
| 1100 | 3 |
| 1107 | 0 |
| 1132 | 0, 3 |
| 1156 | 1000, 9000 |
| 1161 | 2 |
| 1174 | 800 |
| 1175 | 800 |
| 1182 | 1, 1, 14rem |
| 1185 | 12000 |
| 1189 | 45000 |
| 1195 | 404 |
| 1201 | 409, 0, 0 |
| 1222 | 0 |
| 1227 | 409 |
| 1234 | 409 |
| 1250 | 0, 0 |
| 1254 | 1 |
| 1263 | 0, 0 |
| 1265 | 1 |
| 1277 | 1 |
| 1305 | 0, 0 |
| 1319 | 0 |
| 1327 | 60 |
| 1336 | 25000 |
| 1338 | 25000 |
| 1340 | 15000, 60000 |
| 1346 | 45000, 2000 |
| 1349 | 1 |
| 1353 | 25000 |
| 1354 | 45000 |
| 1355 | 45000 |
| 1361 | 0 |
| 1364 | 1600 |
| 1369 | 60 |
| 1370 | 18, 60 |
| 1371 | 5, 6 |
| 1374 | 0, 1, 2, 3, 45, 48, 51, 53, 55, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99 |
| 1375 | 0, 1, 2, 3, 45, 48, 51, 53, 55, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99 |
| 1380 | 1 |
| 1382 | 0 |
| 1384 | 7 |
| 1391 | 1.1rem |
| 1396 | 0, 1.3rem |
| 1399 | 1.6rem, 800 |
| 1400 | 74px, 10px |
| 1406 | 0 |
| 1407 | 0 |
| 1409 | 0 |
| 1434 | 1.3rem |
| 1444 | 100, 100 |
| 1445 | .4rem |
| 1463 | 0 |
| 1473 | 0 |
| 1474 | 86400000, 2, 0 |
| 1479 | 0 |
| 1480 | 0, 60 |
| 1485 | 0, 0 |
| 1486 | 0 |
| 1509 | 0 |
| 1510 | 0 |
| 1511 | 1 |
| 1517 | 0 |
| 1518 | 0 |
| 1531 | 0 |
| 1532 | 60 |
| 1544 | 0 |
| 1545 | 0 |
| 1547 | 0 |
| 1582 | 0, 0 |
| 1586 | 5, -1 |
| 1587 | 0, 5 |
| 1588 | 1 |
| 1589 | 1 |
| 1593 | 2, 5, 0, 9, 5, 36801 |
| 1594 | 3, 16px |
| 1595 | 4 |
| 1596 | 5, 5, 23, 38 |
| 1597 | 4, 0, 5 |
| 1598 | 1, 3, 4, 4, 3 |
| 1599 | 0 |
| 1601 | 2, 4, 5 |
| 1602 | 2, 5, 0, 0 |
| 1605 | 4 |
| 1608 | 1234 |
| 1613 | 60000 |
| 1614 | 0 |
| 1621 | 1 |
| 1625 | 1 |
| 1635 | 0 |
| 1637 | 0 |
| 1650 | 6, 7, 6, 7 |
| 1660 | 0, 8 |
| 1716 | 0 |
| 1719 | .5rem |
| 1726 | 0, 100, 0, 0 |
| 1731 | 0, 100 |
| 1754 | 0 |
| 1757 | 60 |
| 1759 | 6px, 2px |
| 1760 | 0, 0 |
| 1761 | 500, .22, .61, .36, 1 |
| 1763 | 188.5 |
| 1764 | 500, .22, .61, .36, 1 |
| 1767 | 0 |
| 1786 | 14px |
| 1796 | 0 |
| 1797 | 12px |
| 1798 | 0 |
| 1806 | 1.2rem, 0, 0 |
| 1812 | 700, 1.15rem, 16px |
| 1813 | 2px |
| 1814 | 2, 12px, 1 |
| 1815 | 12px |
| 1821 | 14px, 0 |
| 1822 | .35rem, 0, .2rem |
| 1823 | 1.2rem |
| 1826 | 14px, 999px |
| 1832 | .1rem, 0, .7rem |
| 1851 | 100 |
| 1855 | 0 |
| 1857 | 0, 0 |
| 1858 | 100 |
| 1860 | 100, 100, 0, 0 |
| 1861 | 0 |
| 1863 | 8px, 0 |
| 1865 | 1 |
| 1872 | 180, 0, 180 |
| 1875 | .35rem |
| 1877 | 14px, 999px, .5rem, 1.1rem, 800 |
| 1879 | 2 |
| 1883 | .3rem, 0 |
| 1884 | 0, 3 |
| 1886 | .875rem, 400 |
| 1888 | .5rem |
| 1889 | 3 |
| 1894 | 0 |
| 1895 | .3rem, 0 |
| 1896 | 0, 3 |
| 1897 | 100 |
| 1898 | 4px |
| 1903 | 0, 5 |
| 1908 | .7rem, 0, 3 |
| 1909 | 3 |
| 1913 | 4 |
| 1917 | 0, 0, 5.4rem, .875rem, 400 |
| 1920 | 5 |
| 1921 | 6 |
| 1922 | 0 |
| 1926 | 99, 99 |
| 1930 | 99, 99 |
| 1933 | .3rem, 0 |
| 1935 | 0, 3 |
| 1937 | 3 |
| 1938 | 6 |
| 1942 | .25rem, 0, .1rem |
| 1943 | 0, 0, .3rem, 31, 27 |
| 1946 | .875rem, 400, 180, 0, 180 |
| 1948 | 7 |
| 1949 | -6 |
| 1951 | 0, 0 |
| 1952 | 0 |
| 1954 | 0, 0 |
| 1957 | 8 |
| 1960 | 0 |
| 1961 | 70, 40 |
| 1963 | 76, 76, 0, 0, 76, 76, 38, 38, 30, 9, .22 |
| 1964 | 188.5, 1, 0, 100, 100, 1 |
| 1965 | 76, 76, 0, 0, 76, 76, 38, 38, 30, 9, .18, 38, 38, 30, 9, -90, 38, 38 |
| 1970 | .55rem, .875rem, 70 |
| 1974 | 3 |
| 1978 | 14px, 0 |
| 1979 | 0, 5 |
| 1982 | 14px |
| 1984 | 5 |
| 1985 | 17 |
| 1986 | 14px |
| 1989 | .4rem, 0, 1, 1, 6rem |
| 1996 | 14px |
| 1997 | .6 |
| 1998 | .4rem |
| 2000 | 31, 27 |
| 2017 | 0 |
| 2018 | 0 |
| 2022 | 0 |
| 2058 | 1, 20000 |
| 2073 | 0 |
| 2095 | 0, 10, 1, 0, 10 |
| 2097 | 12, 12, 12, 0 |
| 2106 | 2, 0 |
| 2110 | 4, 2, 2 |
| 2111 | 1, 2, 3 |
| 2112 | 4, 2, 2, 2, 2, 2 |
| 2114 | 7 |
| 2115 | 1, 2, -1, 3, 4, 5, 6, 0 |
| 2116 | +1 |
| 2118 | 1, 2, 3, 4, 5 |
| 2126 | 1, 1 |
| 2132 | 0 |
| 2133 | 0, 0, 1 |
| 2146 | 00, 00, -1 |
| 2147 | +1 |
| 2150 | 0, 00, 00, 00, 00, 86400000 |
| 2155 | 1, 0 |
| 2156 | 0, 1, 2, 3, 4, 5, 6 |
| 2158 | 0 |
| 2159 | 0, 1 |
| 2161 | 1, 10, 1 |
| 2162 | 10, 0 |
| 2166 | 1, 1, 10, 0, 2 |
| 2168 | 10 |
| 2169 | 10 |
| 2173 | 00, 00, +1 |
| 2174 | 00, 00 |
| 2175 | 0, 1 |
| 2179 | 0, 1, 1 |
| 2182 | 0, 1, 1, 1, +7, 7, 1, 7 |
| 2183 | 0, 1, 7, 7, 1, 7, 1 |
| 2184 | 1, 1, 1, +7, 7, 7 |
| 2187 | 8, 10, 10 |
| 2196 | 0, 0, 8000 |
| 2205 | 0 |
| 2212 | 7 |
| 2216 | 0, 4, 10, 5, 7, 10 |
| 2218 | 1 |
| 2220 | 0 |
| 2227 | 12, 12 |
| 2230 | 0, 4, 10 |
| 2231 | 5, 7, 10 |
| 2233 | 1, 1 |
| 2234 | 0 |
| 2236 | 0 |
| 2250 | 0, 31 |
| 2251 | 0 |
| 2254 | 0 |
| 2281 | 20000 |
| 2310 | 60000 |
| 2327 | 99, 99, -1, 1 |
| 2332 | 600 |
| 2334 | 1 |
| 2340 | .3rem, 0 |
| 2344 | 12px |
| 2349 | 12px |
| 2367 | 0 |
| 2374 | 10px, 1.1rem |
| 2378 | 10px, 800 |
| 2383 | 1, 1, 0 |
| 2385 | 0 |
| 2386 | 1 |
| 2390 | 0, 3, 3px |
| 2391 | 3, 3 |
| 2396 | 0, 7 |
| 2398 | 8px |
| 2399 | 3px, 4px, 1px, 4px, .875rem, 3px |
| 2400 | 6px |
| 2407 | 14px |
| 2409 | .4rem |
| 2410 | .4rem |
| 2416 | 14px |
| 2419 | .4rem |
| 2420 | .9rem |
| 2431 | 1, -1 |
| 2432 | 1, 1, +1 |
| 2433 | 7 |
| 2441 | 0 |
| 2487 | 1, 1 |
| 2506 | 10px |
| 2529 | .1rem |
| 2530 | .2rem |
| 2535 | 2, 0 |
| 2538 | 14px |
| 2541 | 0 |
| 2542 | .2rem, 0, .4rem |
| 2553 | 14px |
| 2556 | 0, 0, 10 |
| 2571 | 0, 0, 10 |
| 2588 | 2 |
| 2590 | .1rem |
| 2591 | .2rem |
| 2596 | 0 |
| 2599 | 10px |
| 2601 | 0, 0, 10 |
| 2617 | 0, 0, 10 |
| 2634 | .5rem |
| 2635 | 14px |
| 2639 | 14px |
| 2644 | 2px, 0 |
| 2649 | .4rem |
| 2655 | 14px |
| 2657 | 60 |
| 2673 | 0 |
| 2689 | .3rem, 0 |
| 2692 | 12px |
| 2694 | 1 |
| 2697 | .4rem, 0 |
| 2715 | 0 |
| 2716 | 1rem |
| 2720 | 14px |
| 2731 | .6rem, 20, 1, 7rem |
| 2734 | 14px |
| 2736 | 5, 1, 6rem |
| 2740 | 14px |
| 2741 | 0, 0, 40 |
| 2743 | 0, 0 |
| 2749 | 86400000, 7 |
| 2750 | 14px |
| 2751 | 7 |
| 2758 | .3rem |
| 2769 | .4rem, 3, 1, 6rem |
| 2770 | .4rem |
| 2777 | 1, 1, 10 |
| 2787 | 1, 0, 10, 0 |
| 2789 | 1 |
| 2790 | -1 |
| 2794 | 1, 3, 10 |
| 2803 | 10px |
| 2806 | 0, 7 |
| 2808 | 10px, 0, .875rem |
| 2815 | 0 |
| 2817 | .35rem, 1 |
| 2826 | 0, 7 |
| 2833 | 7, -7 |
| 2835 | 1800 |
| 2852 | 10px |
| 2862 | 0, 7 |
| 2870 | 0 |
| 2873 | 0, 7 |
| 2879 | 0 |
| 2882 | 1 |
| 2888 | 10 |
| 2891 | 14px |
| 2893 | 0 |
| 2899 | 14px |
| 2910 | 0 |
| 2921 | 3 |
| 2923 | 00, 00, 00, 00, 86400000 |
| 2927 | 0, 0, 1 |
| 2931 | -1, 1, 0 |
| 2932 | -1 |
| 2933 | 1 |
| 2934 | 0 |
| 2938 | 3 |
| 2944 | 10px |
| 2945 | 12px, 0 |
| 2948 | 0 |
| 2949 | .2rem, 0, 0, 3 |
| 2952 | 0 |
| 2968 | .5rem, 10.5rem, 9rem |
| 3010 | 3 |
| 3026 | 00, 00 |
| 3027 | 00, 00, +1, 2, 0, 2, 0 |
| 3030 | 00, 00, 0 |
| 3033 | 00, 00, 00, 00, 86400000 |
| 3034 | 2, +2, 2, 0 |
| 3039 | 0, 370 |
| 3049 | 6, 7, 6, 7 |
| 3063 | 0, 1, 1 |
| 3068 | 7 |
| 3072 | 6, 0 |
| 3076 | .25rem |
| 3077 | .2rem, 2rem, 2rem, .45, 7 |
| 3082 | .5rem |
| 3095 | 0 |
| 3100 | 1 |
| 3105 | .15rem, 0, .3rem |
| 3108 | 0 |
| 3109 | 0, 5 |
| 3112 | 10px |
| 3139 | 0, 10, 0 |
| 3140 | 0, 10, 0 |
| 3156 | .4rem, 0, 1, 1, 6rem |
| 3161 | 14px |
| 3162 | 6, 0 |
| 3165 | 0, 0, 90, 0 |
| 3166 | .7rem, 0 |
| 3167 | .3rem |
| 3168 | 0 |
| 3170 | .5rem |
| 3172 | 14px |
| 3173 | 0, 21 |
| 3176 | 1.3rem |
| 3194 | .2rem, 0, .95 |
| 3195 | 8px, 168, 132, 47, .35, 0, .875rem |
| 3196 | 14px |
| 3203 | 14px |
| 3204 | 100, 100, 0 |
| 3205 | .6rem, 0 |
| 3206 | .5rem, 10, 1, 6rem, 8rem |
| 3208 | 16px, 1.25rem |
| 3210 | 3px, 100%, 110px, 8px |
| 3211 | .93 |
| 3213 | 0, 1 |
| 3216 | 12px |
| 3218 | 600 |
| 3219 | 0, 1, 1, 10 |
| 3221 | 0, 1 |
| 3226 | 1, 1 |
| 3227 | 1, 1 |
| 3235 | 2.6rem, 2.6rem, 8px, 3px |
| 3237 | 0, 100 |
| 3238 | 12px |
| 3240 | 3px |
| 3242 | 0, 100, 10 |
| 3257 | .6rem, 0, 0.01, 8rem, 1, 31, 7rem |
| 3258 | 14px |
| 3261 | 100, 100, 0 |
| 3262 | .7rem, 0 |
| 3263 | .3rem, 0, 0.01, 10rem |
| 3265 | .6rem, 0, 0.01, 9rem |
| 3267 | 0, 31, 1, 1, 10 |
| 3269 | 0, 0 |
| 3270 | 0, 0 |
| 3278 | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 |
| 3286 | 1, 2, 1, 2, 2, 4 |
| 3287 | 3, 3, 2, 2000, 3, 3, 1, 2 |
| 3288 | 1, 2 |
| 3289 | 1, +1, 2 |
| 3290 | 1, 2, 2 |
| 3292 | 3, 1, 12, 1, +12, 1, 2, 00 |
| 3300 | 9rem, 10, 10, 10, 10, 12, 14, 10, 10, 10, 10, 10 |
| 3301 | .5rem |
| 3302 | 14px |
| 3305 | .3rem |
| 3306 | .3rem |
| 3307 | .3rem |
| 3308 | .3rem |
| 3317 | 1 |
| 3318 | 700 |
| 3333 | 0 |
| 3348 | 14px |
| 3355 | 14px |
| 3357 | 0 |
| 3358 | .5rem, 0, 0, .5rem, 0, 0 |
| 3365 | 0 |
| 3370 | 2, 0, 0 |
| 3372 | 2, 1, 2 |
| 3373 | 4 |
| 3374 | .2, 1 |
| 3375 | 2, 15px |
| 3376 | 0, 16, 14, 5 |
| 3378 | 26, 0, 7 |
| 3383 | 1.4rem, 340, 340 |
| 3384 | 1.1rem, .6rem, 1.6rem, 800, 1.15rem, 1.4em |
| 3387 | .6rem, 10, 1, 6rem |
| 3394 | 2, 5, 3, 2 |
| 3395 | 3200 |
| 3396 | 1, 1, 1, 1, 3 |
| 3397 | 1 |
| 3398 | 2 |
| 3399 | 1.5, 2, +2, 2 |
| 3407 | 0, 1000 |
| 3408 | 60, 60 |
| 3414 | 1, 1, 10 |
| 3415 | 60000 |
| 3418 | 500 |
| 3457 | 0 |
| 3471 | .6rem |
| 3474 | 600 |
| 3489 | 14px |
| 3495 | 0 |
| 3538 | 0 |
| 3545 | .7rem, 0, .3rem, 100 |
| 3547 | 0, 3, 3, 3 |
| 3555 | 4 |
| 3561 | 4 |
| 3565 | 1 |
| 3567 | .5rem |
| 3570 | 36801 |
| 3581 | 1.1rem |
| 3583 | 7392 |
| 3589 | .6rem, 0 |
| 3594 | .7rem |
| 3601 | .5rem |
| 3604 | 1 |
| 3607 | 1, 5 |
| 3609 | 1px, 10px, 10px, 14px, 1.3rem, 23 |
| 3610 | 1px, 10px, 10px, 14px, 1.3rem, 38 |
| 3612 | .4rem |
| 3618 | 5 |
| 3627 | 0 |
| 3633 | 12px |
| 3644 | 0 |
| 3645 | .2rem |
| 3646 | .35rem |
| 3648 | 12px |
| 3651 | 0 |
| 3667 | 0, 10, 0 |
| 3680 | 0 |
| 3686 | 60000 |
| 3687 | 60 |
| 3689 | 900 |
| 3699 | 60000 |
| 3701 | 1234 |
| 3704 | 12px |
| 3707 | 0 |
| 3710 | 60 |
| 3718 | 60000 |
| 3721 | 60000 |
| 3731 | 60 |
| 3733 | 1 |
| 3734 | 4000 |
| 3744 | 800 |
| 3747 | 1, 5, 3500 |
| 3763 | 2, 2, 900 |
| 3764 | 1, 3500 |
| 3770 | 12px |
| 3787 | 0 |
| 3789 | 700 |
| 3795 | 1, 3500 |
| 3801 | 0, 0 |
| 3805 | 2 |
| 3811 | 16px |
| 3814 | 45000, 500, 45000 |
| 3816 | 140, 0, 140, 30 |
| 3817 | 140 |
| 3820 | 0, 140 |
| 3835 | 660, 880, .18, 0, .13, .02, .001, .65, .7 |
| 3838 | 0 |
| 3840 | 2 |
| 3847 | 30000 |
| 3850 | 1000 |
| 3851 | 1, 10000 |
| 3854 | 0 |
| 3857 | 0 |
| 3860 | 900, 5000 |
| 3862 | 6000 |
| 3876 | 0 |
| 3884 | 99, 99 |
| 3885 | 1.25rem, .25rem, 0 |
| 3886 | 1.25rem, .25rem, 0, .75 |
| 3887 | 1.25rem, .85 |
| 3890 | 1.25rem, .25rem, 0, .85 |
| 3892 | 0, 5 |
| 3893 | .85, .2rem, 1.25rem, .2rem, 0, 1.25rem, .85, 1.25rem, .85 |
| 3894 | 44rem, 0 |
| 3895 | 1.6rem, .3rem |
| 3896 | 1.6rem, 1.1rem, 0, .3rem |
| 3897 | 1.6rem, 1.1rem, 0, .3rem |
| 3904 | 2 |
| 3905 | 2, .85 |
| 3906 | 1.3rem, 8px, 8px, .85 |
| 3912 | 0 |
| 3915 | 14px |
| 3922 | .9, .9, 34em |
| 3924 | .92, 34em, 8px, .9 |
| 3930 | 3 |
| 3933 | 180000, 20000 |

## index.html

| Check | Before |
| --- | --- |
| File header | Missing |
| Section headers | Missing full standard blocks |
| Functions lacking an immediately attached purpose comment | 0 of 0 (includes callbacks) |
| Numeric values | 0 JavaScript numeric literals; complete occurrence inventory below also includes CSS and markup |
| Dead commented code | No disabled executable statements found; existing examples and data-shape comments are documentation |
| Before score | 2/10 |

Modules/sections: `styles`, `navigation`, `hero`, `device preview`, `features`, `pricing`, `benefits`, `footer`.

Numeric occurrence inventory (baseline lines). This deliberately includes ordinary indexes, schema/sample values, CSS dimensions, SVG artwork, protocol/status codes, and numbers embedded in copy, so a size or limit is not silently excluded. Values already named or explained are retained in this conservative inventory.

| Line | Values |
| --- | --- |
| 4 | 8 |
| 5 | 1 |
| 12 | 0, 1.5, 3px, 4px, 1180px, 0, 36px, 76px, 24px, 27px, 46px, 46px, 7px, 28px, 13px, 14px, 43px, 10px, 23px, 30px, 13px, 600, 1px, 450px, 0, 0, 57%, 100%, -2, 0, -1, 36%, 253, 251, 247, .92, 43%, 64%, 56%, 27px, 80px, 54px, 6.1vw, 84px, 1.12, -4px, 0, 0, 13px, 100%, 10px, -3px, 29%, 6px, 3px, 50%, 20px, 16px, 0, 13px, 7px, 23px, 24px, 16px, 0, 400px, 20px, 0, 21px, 18px, 14px, 57px, 1px, 4px, 0, 16px, 1.4, 14px, 253, 251, 247, .8, 15px, 1px, 50%, 24px, 24px, 8px, 10px, 195px, -69px, 0, 670px, 0, 2, 7px, 0, 8px, 15px, 100%, 100%, 208px, 151px, 12px, -42px, 15px, 365px, 205px, 12px, 2, 13px, -6px, 398px, 9px, 2px, 2px, 50%, 50%, 3, 90px, 155px, 14px, 4px, 4px, 31px, 26px, 32px, 1.2, 0, 0, 8px, 0, 0, 22px, 15px, 6, 0, 12px, 24px, 12px, 10px, 15px, 2, 6, 9, 3, 8, 12, 4, 7, 11, 36px, 1.1, 43px, 13px, 600, 1.25, 3px, 0, 7px, 11px, 1.4, 0, 820px, 5px, 28px, 25px, 30px, 1px, 24px, 0, 6px, 24px, 28px, 14px, 8px, 0, 570px, 17px, 10px, 10px, 1, 1, 240px, 0, 1px, 25px, 13px, 18px, 0, 25px, 13px, 23px, 600, 14px, 11px, 40px, 20px, 24px, 4, 18px, 25px, 12px, 1px, 12px, 12px, 0, 30px, 24px, 12px, 20px, 32px, 32px, 4px, 0 |
| 13 | 1400px, 475px, 40px |
| 14 | 1000px, 26px, 15px, 24px, 15px, 8px, 9px, 16px, 60%, 66px, -3px, 17px, 14px, 17px, 56%, 72%, 30%, 253, 251, 247, .94, 43%, 72%, 9px, 7px, 10px, 28px, 10px, 18px, 11px, 8px, 24px |
| 15 | 700px, 20px, 12px, 12px, 10px, 23px, 36px, 36px, 3, 100%, 24px, 12px, 11px, 8px, 12px, 36px, 6px, 0, 650px, 0, 100%, 310px, 40%, 47%, 253, 251, 247, .3, 66%, 79%, 100%, 24px, 0, 58px, -3px, 16px, 13px, 18px, 8px, 10px, 14px, 12px, 350px, 130px, -40px, 112px, 91px, -24px, 4px, 211px, 126px, 4px, 8px, 51px, 98px, 4px, 8px, 230px, 6px, -4px, 28px, 27px, 13px, 2, 0, 10px, 14px, 12px, 147px, 14px, 12px, 24px, 18px, 26px, 100%, 25px, 20px, 20px, 12px, 0, 0, 11px, 15px, 240px |
| 18 | 10 |
| 19 | 46px, 46px, 7px, 32px, 32px |
| 22 | 253, 251, 247, .88 |
| 23 | 0, -65px, 65px, 260px, .7, 1 |
| 24 | 7%, 14px, 155px, 155px, .5, -1 |
| 25 | -1px, 0, 100%, 52px, 0 |
| 26 | 2, 22px, 426px, 64px, 6.7vw, 88px, -3.5px, 7%, -1px, 28%, 5px, 3px, 12px, 0, 10px, 23px, 2.9vw, 33px, 1.18, 0, 0, 2px, 460px, 7px, 24px, 50px, 13px, 0, 18px, 25px, 0, 50%, 19px, 38px, 25px, 26px, 10px, 27px, 31px, 3px, 19px, 25px, 45%, 47%, 53%, 55%, 0, 0, 100%, 33%, 45%, 47%, 53%, 55%, 0, 50%, 100%, 33%, 45%, 47%, 53%, 55%, 0, 100%, 100%, 33%, -32px, -32px, -1, 25px, 10px, 12px, 40px, 1px, 18px, 15px, 50px, 13px, 30px, 13px, 38px, 55%, 16px, 50%, 42px, 84px, 11px, 50%, 100%, 0, 35%, 40%, 0, 0, 14px, 9px, 1px, .75, 18px |
| 27 | 701px, 1000px, 64px, 25px, 39px, 39px, 19px, 11px, 34px, 7px, 15px, 11px, 389px, 60%, 20px, 65px, 68px, -3px, 18px, 14px, 7px, 20px, 365px, 14px, 15px, 8px, 12px, 17px, 171px, -66px, 570px, 310px, 177px, 183px, 133px, 76px, 136px, 338px, 28px, 23px, 12px, 43px, -8px, .6, 1%, 5px, 110px |
| 28 | 700px, 36px, 36px, 650px, 24px, 24px, 56px, -3px, 0, 30px, 148px, .45, 135px, 115px, 1%, 0, .6, 30px, 26px, 27px, 100%, 147px, 38px, 20px |
| 30 | 1.1, 5px, 15px, 1.3, 0, 0, 36px, 36px, 36px, 0, 100px, 24px, -20px, 10px |
| 31 | 701px, 1000px, 11px, 16px, 18px, 28px, 9px, 58px, 38px, 10px, 30px, 30px, 30px |
| 32 | 700px, 20px, 30px, 30px, 4px, 10px, 10px |
| 34 | 12 |
| 35 | 61%, 62%, 46%, 0, 24%, 24% |
| 36 | 31%, 253, 251, 247, .95, 39%, 253, 251, 247, .52, 48%, 65% |
| 37 | -74px, -5px, 93px, 290px, .72 |
| 38 | 22%, 34px, 174px, 174px, .88, 1 |
| 39 | 2.3 |
| 40 | 7px, 10px, 9px, 23px |
| 41 | 33px, 31px, 31px |
| 42 | 1px, 0, 4px, 1.2, 1.25 |
| 43 | 701px, 1000px, 62%, 66%, 46%, -10px, 66px, .65, 17%, 24px, 143px, 143px, 7px, 7px, 9px |
| 44 | 700px, 100%, 40%, 26%, 26%, 47%, 253, 251, 247, .3, 66%, 79%, -8px, -9px, 44px, 172px, .5, 7%, 22px, 126px, 126px, .85, 125px, 11px, 12px, 4px |
| 45 | 46, 46 |
| 46 | 0, 0, 110, 290, 1, 224, 41, 195, 35, 54, 98, 3, 1.2, 9, 259, 8, 245, 5, 4, 22, 15, 15, 21, 13, 32, 27, 31, 1, 18, 11, 29, 27, 215, 1, 199, 4, 3, 25, 14, 19, 1, 23, 15, 35, 29, 33, 2, 20, 13, 31, 29, 22, 5, 26, 22, 22, 30, 18, 2, 26, 13, 22, 23, 16, 34, 31, 31, 3, 19, 14, 30, 31, 21, 7, 24, 23, 19, 31, 17, 4, 25, 16, 19, 22, 19, 31, 32, 26, 5, 19, 17, 27, 32, 74, 34, 57, 39, 6, 22, 18, 15, 21, 22, 26, 34, 20, 7, 17, 20, 24, 34, 30, 66, 14, 72, 9, 17, 21, 5, 14, 10, 23, 21, 24, 1, 14, 9, 23, 21, 0, 0, 130, 130, 2, 93, 12, 73, 13, 56, 33, 44, 67, 44, 104, 12, 0, 0, 48, 30, 1.5, 2, 10, 2, 5, 3, 13, 2, 19, 1, 6, 3, 12, 4, 19, 5, 3, 13, 3, 19, 1, 10, 0, 15, 5, 1, 10, 0, 15, 3, 31, 27, 0, 0, 1440, 80, 0, 220, 90, 390, 12, 800, 26, 370, 3, 190, 17, 270 |
| 48 | 0, 0, 40, 40, 36, 36, 1.6, 18, 22, 14, 18, 22, 9, 18, 22, 4, 22, 15, 6, 0, 0, 40, 40, 36, 36, 1.6, 6, 8, 28, 27, 3, 0, 0, 40, 40, 36, 36, 1.6, 14, 10, 21, 25, 3, 20, 2, 2, 4, 6, 12, 2, 2, 4, 2, 3, 9, 3, 2, 6, 0, 0, 0, 0, 12, 0, 0, 40, 40, 36, 36, 1.6, 15, 11, 5, 29, 13, 4, 11, 22, 11, 22, 0, 9, 5, 9, 0, 0, 40, 40, 36, 36, 1.6, 6, 10, 6, 10, 7, 4, 9, 12, 8, 0, 0, 40, 40, 36, 36, 1.6, 25, 9, 10, 4, 5, 20, 5, 20, 3, 6, 5, 12, 4, 13, 25, 10, 4, 5, 20, 5, 20, 8, 0, 0, 40, 40, 36, 36, 1.6, 5, 7, 5, 3, 3, 11, 2, 17, 2, 6, 4, 11, 5, 17, 4, 2, 11, 2, 17, 1, 6, 0, 8, 8, 1, 6, 0, 8, 1, 6, 2, 8, 1, 0, 0, 40, 40, 36, 36, 1.6, 0, 0, 40, 40, 36, 36, 1.6, 34, 6, 4, 11, 9, 1, 20, 12, 31, 1, 44, 11, 34, 0, 0, 40, 40, 36, 36, 1.6, 19, 20, 0, 0, 40, 40, 36, 36, 1.6, 26, 4, 18, 5, 0, 16, 5, 15, 9, 25, 4, 35, 10, 4, 17, 15, 25, 10, 0, 0, 40, 40, 36, 36, 1.6, 35, 12, 19, 9, 13, 5, 8, 8, 4, 4, 4, 3, 4, 3 |
| 49 | 0, 0, 100, 24, 25, 95, 7, 18, 12, 0, 13, 14, 12, 15, 1, 11, 12, 13, 3, 12, 11, 11, 0, 12, 13, 11, 16, 2, 10, 11, 8, 68, 0, 9, 10, 5, 23, 38 |
| 50 | 5 |
| 52 | 0, 0, 40, 40, 36, 36, 1.6, 2, 21, 9, 13, 1, 30, 18, 7, 16, 1, 0, 0, 40, 40, 36, 36, 1.6, 20, 10, 5, 10, 20, 10, 20, 4, 0, 0, 0, 0, 4, 0, 0, 1, 0, 4, 2, 6, 6, 4, 2, 6, 6, 6, 0, 0, 40, 40, 36, 36, 1.6, 13, 9, 3, 27, 20, 3, 16, 31, 3, 0, 0, 40, 40, 36, 36, 1.6, 18, 28, 8 |
| 53 | 46, 46 |

## start/index.html

| Check | Before |
| --- | --- |
| File header | Missing |
| Section headers | Missing full standard blocks |
| Functions lacking an immediately attached purpose comment | 0 of 0 (includes callbacks) |
| Numeric values | 0 JavaScript numeric literals; complete occurrence inventory below also includes CSS and markup |
| Dead commented code | No disabled executable statements found; existing examples and data-shape comments are documentation |
| Before score | 2/10 |

Modules/sections: `styles`, `logo and introduction`, `setup steps`, `start action`, `existing-family guidance`, `footer`.

Numeric occurrence inventory (baseline lines). This deliberately includes ordinary indexes, schema/sample values, CSS dimensions, SVG artwork, protocol/status codes, and numbers embedded in copy, so a size or limit is not silently excluded. Values already named or explained are retained in this conservative inventory.

| Line | Values |
| --- | --- |
| 4 | 8 |
| 5 | 1 |
| 17 | 0 |
| 18 | 1.55 |
| 19 | 860px, 0, 28px, 20px, 56px |
| 20 | 18px, 0, 4px |
| 21 | 84px, 84px, 0, 8px |
| 22 | 600 |
| 23 | 2.4rem, .1em, 0, .1em |
| 24 | 1.2rem, .1em, 0 |
| 25 | .95rem, 12px, 0, 0 |
| 26 | 14px, 28px, 0, 8px |
| 27 | 760px |
| 28 | 1px, 16px, 20px, 18px |
| 29 | 0, 8px, 24px, 70, 88, 63, .07 |
| 30 | 34px, 34px, 34px, 50% |
| 31 | 700, 10px |
| 32 | 1.15rem, .1em, 0, .35em |
| 33 | 0, .97rem |
| 35 | 30px, 0, 6px |
| 37 | 1.15rem, 700, 16px, 38px, 12px, 56px |
| 38 | .92rem, 12px, 0, 0 |
| 39 | 1px, 16px, 18px, 20px, 22px |
| 40 | 1.1rem, .1em, 0, .3em |
| 41 | .2em, 0, .97rem |
| 42 | 600 |
| 43 | .88rem, 34px |
| 56 | 0, 0, 120, 120 |
| 57 | 52, 18, 52, 7 |
| 58 | 46, 7 |
| 59 | 3.4, 47, 62, 62, 79 |
| 60 | 60, 34, 3.8, 37, 62, 3.8, 83, 62, 3.8, 60, 90, 3.8 |
| 61 | 80, 67, 40, 57, 44.5, 49.5, 44, 56, 44.5, 60, 52, 44.5, 72, 44, 75.5, 49.5, 57, 75, 67, 60, 80 |
| 65 | 31, 27 |
| 70 | 1 |
| 75 | 2 |
| 80 | 3 |
| 88 | 5, 23, 38 |

## help/index.html

| Check | Before |
| --- | --- |
| File header | Missing |
| Section headers | Missing full standard blocks |
| Functions lacking an immediately attached purpose comment | 0 of 0 (includes callbacks) |
| Numeric values | 0 JavaScript numeric literals; complete occurrence inventory below also includes CSS and markup |
| Dead commented code | No disabled executable statements found; existing examples and data-shape comments are documentation |
| Before score | 3/10 |

Modules/sections: `styles`, `page header`, `helper`, `manual navigation`, `what-wright-board-is`, `getting-started`, `the-five-tabs`, `chores-and-coins`, `calendar`, `meals`, `vision-and-display`, `family-sync`, `family-messages`, `parent-pin`, `medicines`, `lists`, `more-features`, `trial-and-unlocking`, `troubleshooting`, `what-the-helper-can-and-cannot-do`, `footer`.

Numeric occurrence inventory (baseline lines). This deliberately includes ordinary indexes, schema/sample values, CSS dimensions, SVG artwork, protocol/status codes, and numbers embedded in copy, so a size or limit is not silently excluded. Values already named or explained are retained in this conservative inventory.

| Line | Values |
| --- | --- |
| 4 | 8 |
| 5 | 1 |
| 15 | 2 |
| 31 | 2 |
| 48 | 0 |
| 52 | 1.0625rem |
| 53 | 1.65 |
| 58 | 600 |
| 59 | 1.25 |
| 64 | 3px |
| 65 | 2px |
| 66 | 4px |
| 70 | 72rem |
| 71 | 0 |
| 72 | 0, 1.25rem, 4rem |
| 77 | 2.5rem, 0, 1.75rem |
| 78 | 1px |
| 83 | 1rem, 2rem |
| 88 | 1rem |
| 92 | 3.25rem |
| 93 | 3.25rem |
| 98 | 2.6 |
| 104 | 1.4 |
| 106 | 2.375rem |
| 107 | 0 |
| 108 | -0.01em |
| 111 | 0.3rem, 0, 0 |
| 112 | 1.125rem |
| 116 | 0.95rem |
| 118 | 0.35rem |
| 123 | 0.85rem |
| 127 | 100% |
| 128 | 20px |
| 133 | 1.5 |
| 134 | 0.6 |
| 136 | 0.8 |
| 140 | 1.5 |
| 142 | 0, 0, 0.85rem |
| 146 | 2.75rem |
| 147 | 0.55rem, 1.15rem |
| 150 | 600 |
| 152 | 999px |
| 157 | 1.07 |
| 162 | 2rem, 0, 0 |
| 164 | 1px |
| 165 | 14px |
| 166 | 1.5rem, 1.5rem, 1.75rem |
| 170 | 0.6rem |
| 171 | 0.9rem |
| 172 | 8.75rem |
| 173 | 5.6rem |
| 179 | 1.5 |
| 180 | 0.5 |
| 182 | 0.7 |
| 183 | 0.9 |
| 184 | 40rem |
| 188 | 1.5rem |
| 189 | 0, 0, 0.35rem |
| 192 | 0, 0, 1.1rem |
| 196 | 2px |
| 197 | 12px |
| 199 | 10rem |
| 200 | 1rem |
| 203 | 100% |
| 209 | 2.25rem |
| 215 | 1px |
| 216 | 12px |
| 217 | 1.5rem |
| 218 | 0.9rem, 0.5rem, 0.75rem |
| 221 | 1.05rem |
| 223 | 700 |
| 224 | 0, 0, 0.5rem, 0.6rem |
| 232 | 0 |
| 233 | 0 |
| 235 | 0 |
| 239 | 2.25rem |
| 240 | 0.3rem, 0.6rem |
| 241 | 8px |
| 244 | 0.98rem |
| 248 | 56rem |
| 252 | 15.5rem, 0 |
| 253 | 3rem |
| 259 | 1.5rem |
| 262 | 1.05rem |
| 264 | 700 |
| 265 | 0, 0, 0.6rem, 0.6rem |
| 271 | 0 |
| 273 | 1.75rem, 0, 2rem |
| 274 | 1px |
| 275 | 4.5rem |
| 277 | 0.25rem |
| 280 | 1.65rem |
| 281 | 0, 0, 0.8rem |
| 283 | 0, 0, 0.9rem |
| 284 | 0 |
| 286 | 0, 0, 0.9rem |
| 287 | 1.4rem |
| 289 | 0.45rem |
| 290 | 0 |
| 291 | 0.45rem, 0 |
| 292 | 650 |
| 294 | 2 |
| 295 | 10px |
| 296 | 0.85rem, 1.1rem |
| 297 | 0, 0, 0.9rem |
| 300 | 0 |
| 301 | 650, 1.1rem |
| 302 | 0 |
| 303 | 0.2rem, 0, 0 |
| 306 | 2.5rem |
| 307 | 1.25rem |
| 308 | 1px |
| 310 | 0.95rem |
| 313 | 0.5rem, 2rem |
| 319 | 2rem |
| 331 | 0, 0, 48, 48 |
| 332 | 8, 20.8, 7.2, 2, 20.8, 8, 18.4, 2, 4 |
| 333 | 18.8, 2, 4, 24.8, 4, 6, 24.8, 6, 31.6, 4 |
| 334 | 24, 13.6, 1.5 |
| 335 | 14.8, 24.8, 1.5 |
| 336 | 33.2, 24.8, 1.5 |
| 337 | 24, 36, 1.5 |
| 338 | 0.4, 80, 67, 40, 57, 44.5, 49.5, 44, 56, 44.5, 60, 52, 44.5, 72, 44, 75.5, 49.5, 57, 75, 67, 60, 80 |
| 343 | 31, 27 |
| 350 | 0, 0, 1440, 20 |
| 351 | 4, 10, -6, 6, -6, 6, -6 |
| 352 | 10 |
| 353 | 10 |
| 354 | 240, 10, 3 |
| 355 | 482, 10, 3 |
| 356 | 712, 4, 3 |
| 357 | 952, 10, 3 |
| 358 | 420, 16, 2.5 |
| 359 | 1150, 16, 2.5 |
| 364 | 0, 0, 140, 90 |
| 365 | 72, 22, 72, 12, 72, 46, 72, 68 |
| 366 | 18, 72, 4 |
| 367 | 58, 22, 2.6 |
| 368 | 104, 12, 2.6 |
| 369 | 128, 46, 2.6 |
| 370 | 84, 68, 2.6 |
| 467 | +5 |
| 512 | 2416 |
| 526 | 140 |
| 528 | 30 |
| 529 | 10 |
| 530 | 15 |
| 537 | 4 |
| 577 | 5 |
| 578 | 23, 38 |
| 607 | 0, 0, 1440, 20 |
| 608 | 4, 10, -6, 6, -6, 6, -6 |
| 609 | 10 |
| 610 | 10 |
| 611 | 240, 10, 3 |
| 612 | 482, 10, 3 |
| 613 | 712, 4, 3 |
| 614 | 952, 10, 3 |
| 615 | 420, 16, 2.5 |
| 616 | 1150, 16, 2.5 |
| 621 | 2, 2026 |

Additional app sections audited: HTML document metadata, responsive styles, top navigation, main content mount, dialog and overlay shells, and the following CSS sections: `MotherBoard palette , pinned by the Circuit Logo Concepts sheet`, `after dark, the Concepts dashboard: deep blue-green ground,`, `header`, `the hand-drawn gold stroke under "Board" in the Light and Airy wordmark`, `soft-gold circuit traces on cream: the hint of circuitry, kept quiet`, `Quiet neutral menu tiles; pastels stay in smaller accents.`, `layout`, `Shared quiet sky band keeps card headings stable when cards are hidden.`, `people`, `today strip items`, `vision`, `Vision shares the quiet card surface.`, `no vision written yet: the card hugs its content instead of`, `calendar`, `calendar person filter chips + connected calendar feeds`, `lists`, `coins`, `feelings`, `wheel + timers`, `display / privacy / lock overlays`, `celebration`, `forms in dialogs`, `sync`, `settings grouped list`, `chore suggestion chips`, `segmented schedule control`, `slim vision strip + sample banner`, `Board concept grid , the dashboard arrangement from the Light and`, `plain tappable rows inside the concept cards`, `Family Pulse rings`, `first-run setup flow + role-first picker`, `parent PIN pad`, `Pass 2: resilient cards and compact device controls.`, `Pass 6: quiet surfaces and shared auxiliary-view safeguards.`, `Reduced motion also covers existing disclosure and display effects.`, `Pass 7: Bible page 2 composition. Pastels remain decorative.`, `Pass 9: same-origin photography and compact, readable tablet rhythm.`, `Pass 11: quiet heading illustrations and shared preview cadence.`, `Family Messages`. Each executable feature contract now gives its purpose, flow, invariants, and actual QA location. Style sections give cascade flow, selector and geometry invariants, and verification location. Dedicated tests do not exist for every feature; the comments explicitly distinguish the existing integration coverage from comment equivalence.

## Audit findings and boundaries

No behavior bug has been identified in this clarity audit. Existing comments sometimes describe only the normal sync cadence; the display has a faster cadence. The explanatory comments will be made accurate without altering that code. Four existing string occurrences contain em dashes (app baseline L720, L742, L764, L3763). The no-copy-change and no-em-dash requirements conflict for these values; a narrow clarification is pending. No string changes were made. In the absence of a reply, exact values were preserved under the hard zero-behavior-change requirement. This is an explicit unresolved compliance exception, not a claim of full punctuation compliance.

## Phase B and verification

Remediation completed in the two classes below. The Class 1 checkpoint was captured before extracting constants; later comment refinements were applied to both that checkpoint and the final file and rechecked.

### Class 1: comments and headers

Added file maps and run instructions, module contracts, 946 missing function purpose comments, and numeric rationale. Section labels and unrelated trailing comments were not credited as function documentation in the baseline count. Existing function documentation was retained. Numeric explanations distinguish formats and protocol codes, fictional examples, date units, UI geometry, bounds, delays, and preview windows. Existing em dashes in actual comments were replaced with commas. No disabled executable code was found or removed.

The checker uses Node's bundled Acorn parser for JavaScript comment boundaries and syntax checks; its CSS scanner respects strings and escapes, and its HTML scanner respects quoted attributes and raw script/style regions. It removes only actual comment bytes, without whitespace normalization. Its self-test covers URLs, regexes, template expressions, quoted comment markers, and HTML attributes. Node must include its bundled Acorn; the CLI automatically enables internal module access for that dependency.

Commands:

```sh
node tools/verify/strip-comments.mjs --self-test
node tools/verify/strip-comments.mjs /tmp/pass19-before /tmp/pass19-class1
```

| File | Class 1 stripped bytes, before/after | Result | SHA-256 of stripped code |
| --- | --- | --- | --- |
| app/index.html | 318628 / 318628 | IDENTICAL | `9549b218bb3b18b2773f3e4720eabb05a79f4e0143a1a596fdbc06e9dcf5b5c2` |
| index.html | 26484 / 26484 | IDENTICAL | `fef5c9c7ecc92028c134533994401cf4ded488a922b5f81f6dede42c1bea85f2` |
| start/index.html | 5654 / 5654 | IDENTICAL | `bf4a80d2f5026772b737201427860c56dc5c25e7c498073d2b260a01e75379bc` |
| help/index.html | 29248 / 29248 | IDENTICAL | `ff3a08b48a0f39f20f42ac42156e4ba57d77d107d179ddd5ae6f83e793a2b274` |

Final scope: `index.html`, `start/index.html`, and `help/index.html` are Class 1 only and remain stripped-byte-identical to the original baseline. `app/index.html` combines Class 1 and Class 2; a raw stripped diff against the original is expected to differ for this file. That difference is not misreported as a Class 1 pass. Its isolated Class 1 checkpoint is exact, and its final code has the separate Class 2 proof below.

### Class 2: named constants only

All extractions are in `app/index.html`. Values and use sites below refer to the final file. Declarations are at their module tops, with shared day/minute units in utilities. No function or existing variable was renamed, and no control flow was restructured. The message cap is also used in the generated maxlength and both counter labels; their rendered strings remain identical.

| Name | Value | Module | Declaration line | Use lines | Reason |
| --- | --- | --- | --- | --- | --- |
| `PIN_RETRY_WAIT_MS` | 30000 | parent PIN | 1103 | 1170 | Pause further PIN attempts for the existing thirty-second retry window. |
| `MS_PER_DAY` | 86400000 | utilities | 875 | 1260, 1750, 2462, 3085, 3271, 3393 | Convert local-noon date differences into whole days. |
| `SYNC_REQUEST_TIMEOUT_MS` | 45000 | FAMILY SYNC | 1331 | 1434, 1592, 1600, 1601, 4256, 4256 | Allow the existing sync request window, including a service wake-up. |
| `SYNC_POLL_TIMEOUT_MS` | 25000 | FAMILY SYNC | 1333 | 1582, 1584, 1599 | Bound background sync requests to the existing shorter window. |
| `DISPLAY_SYNC_POLL_INTERVAL_MS` | 15000 | FAMILY SYNC | 1335 | 1586 | Check Display more often so family announcements arrive promptly. |
| `SYNC_POLL_INTERVAL_MS` | 60000 | FAMILY SYNC | 1337 | 1586 | Poll once a minute while the normal app is visible. |
| `SYNC_SAVE_DEBOUNCE_MS` | 2000 | FAMILY SYNC | 1339 | 1592 | Combine a burst of local saves into one pending upload. |
| `SYNC_INTERACTIVE_TIMEOUT_MS` | 60000 | FAMILY SYNC | 1341 | 1901, 4112, 4125, 4144, 4147 | Give user-initiated join and save operations the existing one-minute request window. |
| `BOARD_VISION_ROTATION_MS` | 20000 | BOARD | 2024 | 2360 | Leave each Board vision preview visible for twenty seconds. |
| `FEED_REQUEST_TIMEOUT_MS` | 20000 | CONNECTED CALENDARS (iCal feeds) | 2376 | 2593 | Bound each feed request so a provider cannot stall refresh indefinitely. |
| `FEED_REFRESH_THROTTLE_MS` | 60000 | CONNECTED CALENDARS (iCal feeds) | 2378 | 2622 | Avoid fetching again on ordinary Calendar re-renders within a minute. |
| `MS_PER_MINUTE` | 60000 | utilities | 877 | 3811 | Convert the chosen timer duration from minutes to milliseconds. |
| `MESSAGE_SYNC_RETRY_MS` | 500 | FAMILY MESSAGES | 4234 | 4256 | Retry a message upload shortly after an already busy sync request. |
| `MESSAGE_TEXT_LIMIT` | 140 | FAMILY MESSAGES | 4236 | 4258, 4258, 4259, 4262 | Keep composed messages short enough for the family display. |
| `URGENT_MESSAGE_RECHIME_MS` | 30000 | FAMILY MESSAGES | 4238 | 4289 | Repeat an urgent announcement only after thirty seconds without acknowledgment. |
| `MESSAGE_DISPLAY_CHECK_MS` | 1000 | FAMILY MESSAGES | 4240 | 4292 | Check pending announcements once a second so urgent re-chimes can become due. |
| `MESSAGE_NOTE_ROTATION_MS` | 10000 | FAMILY MESSAGES | 4242 | 4293 | Give each quiet note ten seconds before rotating to the next. |
| `DISPLAY_ROTATION_MS` | 6000 | DISPLAY / PRIVACY overlays | 4303 | 4316 | Leave each idle phase visible for six seconds. |
| `IDLE_DISPLAY_AFTER_MS` | 180000 | DISPLAY / PRIVACY overlays | 4305 | 4387 | Open the idle display after three minutes without interaction. |
| `IDLE_CHECK_INTERVAL_MS` | 20000 | DISPLAY / PRIVACY overlays | 4307 | 4387 | Check for inactivity every twenty seconds rather than on every frame. |

Class 2 proof: `tools/verify/pass19.mjs` verifies each allowed declaration has exactly its listed constant value, removes those declarations from its comparison, expands their references, and compares the full parsed JavaScript structure. It folds only adjacent literal message-label fragments for the string-cap extraction. All other AST fields must match. It also compares every non-script byte after stripping comments. **Both comparisons passed.** This is additional evidence, not a substitute for the Class 1 byte comparison.

### Verification results

| Check | Result | Evidence |
| --- | --- | --- |
| Comment-stripper syntax-trap self-test | PASS | `node tools/verify/strip-comments.mjs --self-test` |
| Class 1 stripped comparison | PASS, all four files byte-identical | Table above; `assets/pass19/class1-equivalence.json` |
| Final static pages stripped comparison | PASS, all three byte-identical | `assets/pass19/final-stripped-comparison.json` |
| JavaScript parse | PASS | Node `vm.Script` and Acorn parse of the complete app script |
| Function purpose coverage | PASS, 965/965; zero missing | `assets/pass19/function-audit.json` |
| Class 2 expanded AST and non-script equality | PASS | `assets/pass19/equivalence.json` |
| Existing `tools/verify/pass18.mjs` | PASS, all assertions | `assets/pass19/pass18-rerun/verification.json` |
| Light Board 1180x820 | PASS, paired DOM and PNG bytes identical | `assets/pass19/before-1180x820.png`, `assets/pass19/after-1180x820.png` |
| Light Board 834x1112 | PASS, paired DOM and PNG bytes identical | `assets/pass19/before-834x1112.png`, `assets/pass19/after-834x1112.png` |
| Browser errors / horizontal overflow | None at both viewports | `assets/pass19/equivalence.json` |
| Comment punctuation | PASS, zero em dashes in product comments | Comment inspection and source scan |
| Existing copy punctuation | EXCEPTION, four unchanged string occurrences | Baseline L720, L742, L764, L3763 |

Pass 18 re-run assertions passed for migration, two-profile fast polling, urgent re-chime, acknowledgment sync, stopping chimes, conflicting-send preservation, quiet-note rotation, license-gate priority, unchanged sender viewer, the 140-character cap, and both overflow widths. The test used its existing isolated in-memory versioned API mock and made no production writes.

The paired Pass 19 screenshots use the exact Pass 18 working-tree source snapshot and the final source with identical fictional data, fixed date/randomness, light mode, and reduced motion. Each pair has identical generated Board markup and identical PNG bytes. Visual review against the saved Pass 18 after shots confirms unchanged hierarchy, artwork, spacing, cards, typography, and tablet layout. The older desktop shot includes a hover highlight on Prayer List; the controlled paired capture has a neutral pointer state. That interaction-state difference is not a layout or code change.

Chrome initially could not launch within the sandbox. Both browser checks passed when the same headless checks ran with narrow runtime-approved execution outside that restriction. No sandbox-disabling flags were used. Browsers were closed by their checks. Original Pass 18 image and verification files were restored byte-for-byte after their re-run outputs were copied to `assets/pass19/pass18-rerun/`.

### Final assessment

**9/10 for the pass.** All requested verification passed, every product file has a header, sections carry contracts, every app function has purpose documentation, numerical values are named or explained, and no dead commented code was found. No behavior bug was identified or fixed. The remaining compliance exception is four existing em-dash string occurrences: three fictional/default strings and the duplicate vision-reset default. Replacing those characters would change copy or saved default values and is outside Class 1 and Class 2. This pass preserves them pending an explicit punctuation-only exception.

`design.md` and all unrelated working-tree changes were preserved. The external sync service was not inspected or changed. No commit, push, or deployment was performed.
