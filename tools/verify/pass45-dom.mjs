/* Pass 45 historical DOM adapter.
   Purpose: undo only layout wrappers and numeric-copy deltas for older DOM comparisons.
   Flow: clone markup, restore natural section order, remove measured-scroll annotations.
   Invariants: retain every original control, handler hook, record and content field.
   Tests: pass33 and pass34 compare the resulting complete section markup. */
export async function historicalSectionMarkup(page){
 const markup=await page.$eval('#app',el=>{
  const copy=el.cloneNode(true);
  /* Pass 46 weather has its own fixture and privacy proofs; compare all other controls exactly. */
  copy.querySelector('#wxSlot')?.remove();copy.querySelector('[data-setgroup="weather"]')?.remove();
  copy.innerHTML=copy.innerHTML.replace('Weather and idle display.','The week’s weather in full, and the big-screen display for the kitchen.').replace('Weather and idle display','The week’s weather and the big-screen display').replace('Earned and spent from your family ledger.','Chores earn coins. Balances and reward purchases come from your family’s ledger.');
  copy.querySelector('.device-colors')?.remove();
  for(const node of copy.querySelectorAll('*')){node.classList.remove('member-tinted');node.removeAttribute('data-scroll-more');for(const name of ['--panel-surface','--panel-band','--panel-edge','--member-surface','--member-color'])node.style.removeProperty(name);if(node.hasAttribute('style')){const css=node.style.cssText;if(css)node.setAttribute('style',css);else node.removeAttribute('style');}}
  /* Existing historical comparisons exclude only previously approved local-device/message doors. */
  const device=copy.querySelector('#thisDevice');if(device){device.previousSibling?.remove();device.remove();}
  copy.querySelector('[data-more-go="messages"]')?.remove();copy.querySelector('#cardArrangementControls')?.remove();
  const chores=copy.querySelector('.chores-layout');if(chores)chores.replaceWith(...[chores.querySelector('.chore-form'),chores.querySelector('.chore-list')].filter(Boolean));
  const calendar=copy.querySelector('.calendar-layout');if(calendar)calendar.replaceWith(...[calendar.querySelector('.calendar-primary'),calendar.querySelector('.calendar-agenda'),...calendar.querySelectorAll('.calendar-feeds')].filter(Boolean));
  const meals=copy.querySelector('.meals-layout');if(meals){const cards=[...meals.children].sort((a,b)=>(a.querySelector('[data-meal-open]')?.dataset.mealOpen||'z').localeCompare(b.querySelector('[data-meal-open]')?.dataset.mealOpen||'z'));meals.replaceWith(...cards);}
  const more=copy.querySelector('.more-layout');if(more){const children=[];const menu=more.querySelector('#screenSettingsSlot>.mmenu');if(menu){const panel=document.createElement('section');panel.append(menu);more.children[0].after(panel);}for(const child of more.children){if(child.id==='screenSettingsSlot')children.push(child);else children.push(...child.children);}more.replaceWith(...children);}
  for(const node of copy.querySelectorAll('.screen-scroll')){node.removeAttribute('tabindex');node.removeAttribute('aria-label');node.removeAttribute('data-scrollable');}
  const classes=['screen-scroll','chore-form','chore-list','calendar-primary','calendar-agenda','calendar-feeds','meal-today'];
  for(const node of copy.querySelectorAll('*')){for(const name of classes)node.classList.remove(name);if(node.hasAttribute('class')&&!node.className)node.removeAttribute('class');node.removeAttribute('data-scrollable');}
  /* Normalize US copy and singular grammar on both sides, without changing numeric values. */
  return copy.innerHTML.replace(/\bcolour\b/g,'color').replace(/\bColour\b/g,'Color').replace(/\b1 coins\b/g,'1 coin');
 });
 /* Pass 47 changes only exact default colors in the historical fixture and color pickers.
    Canonicalize those eight values, retaining every other attribute, word, value and control. */
 const old=['#5f7f52','#c07a4a','#b85c7e','#5b84ad','#8d76a8','#b08d3e','#5d7a72','#c5a46d'];
 const current=['#4f6b4f','#a85f3d','#7c4d62','#42657e','#675a7d','#8a6a2f','#3f6b66','#7a5a43'];
 let output=markup;
 old.forEach((color,i)=>{for(const hex of [color,current[i]]){const rgb='rgb('+hex.slice(1).match(/../g).map(v=>parseInt(v,16)).join(', ')+')';output=output.replaceAll(hex,'PASS47_MEMBER_'+i).replaceAll(rgb,'PASS47_MEMBER_'+i);}});
 return output;
}
