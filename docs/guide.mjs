import {Chess} from './vendor/chess.mjs';
import {lessons,byId,styles,names,color,initial,trace,lineFor,notation,plain,groups,mapFor,responses,pathKey,makeOpeningTree,matchingLesson} from './routes.mjs';

const $ = s => document.querySelector(s);
const panel = $('#panel'), board = $('#board'), dialog = $('#explore');
const icons = {
  tree:'<path d="M5 12c8 0 5-8 13-8M5 12h13M5 12c8 0 5 8 13 8"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="20" cy="20" r="2"/>',
  play:'<path fill="currentColor" stroke="none" d="M5 4.4a1.4 1.4 0 0 1 2.1-1.2l13 7.6a1.4 1.4 0 0 1 0 2.4l-13 7.6A1.4 1.4 0 0 1 5 19.6Z"/>',
  idea:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm0 3h6m-4 3h2M12 17v-6l-2-2m2 2 2-2"/>',
  reply:'<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M6 8v8m12-8c0 7-12 2-12 8"/>',
  map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zm6-2v15m8-12v15"/>',
  steps:'<path d="M8 12h3m-3 0a2 2 0 1 0 0 4h7a2 2 0 1 1 0 4H6m5-8a2 2 0 1 0 0-4H7a2 2 0 0 1 0-4h9"/><circle cx="18" cy="4" r="2"/><circle cx="4" cy="20" r="2"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  more:'<path d="m9 6 6 6-6 6"/>',
  back:'<path d="m15 6-6 6 6 6"/>',
  reset:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
  check:'<path d="m4 13 5 5L20 6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  pawn:'<path d="M5 21v-2c0-3 3-4 4-6H7a1 1 0 0 1 0-2h2V9a4 4 0 1 1 6 0v2h2a1 1 0 0 1 0 2h-2c1 2 4 3 4 6v2zm0-3h14"/>',
  book:'<path d="M12 6Q7 2 2 4v15q5-2 10 1 5-3 10-1V4Q17 2 12 6v14"/>',
};
const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
const pieceURL = code => 'pieces/'+code+'.svg';
const count = o => Math.ceil(o.line.split(' ').length/2);
const control = (act,label,cls='',attrs='') => `<button class="${cls}" data-act="${act}" ${attrs}>${label}</button>`;
const tiny = (act,i,name) => control(act,icon(i),'tiny',`aria-label="${name}" title="${name}"`);
const mainBtn = (act, label) => control(act,icon('play')+label,'primary');
let o = lessons[0], moves, step, mode, alt, selected, hint, noticeTimer, autoTimer, drag;
const isOver = () => step === moves.length;
const overviewStep = () => o.side === 'w' ? 0 : 1;
const pieceAt = (p) => color(p.color)+' '+names[p.type];
const fenAt = () => step ? moves[step-1].after : initial;
const where = (sq,side) => {
  const i = (8 - Number(sq[1])) * 8 + sq.charCodeAt(0)-97;
  const j = side==='w' ? i : 63-i;
  return [j%8,Math.floor(j/8)];
};

function squares(fen,side,mini=false) {
  let cells = new Chess(fen).board().flat();
  let labels = Array.from({length:64},(_,i) => 'abcdefgh'[i%8]+(8-Math.floor(i/8)));
  if(side==='b'){cells.reverse();labels.reverse()}
  return cells.map((p,i)=>{
    const sq=labels[i];
    const cls='sq '+((i%8+Math.floor(i/8))%2?'dark':'light');
    const edge=mini?'':(i%8===0?'<span class="rank">'+sq[1]+'</span>':'')+(i>55?'<span class="file">'+sq[0]+'</span>':'');
    const inside=edge+(p?`<img draggable="false" alt="" src="${pieceURL(p.color+p.type.toUpperCase())}">`:'');
    if(mini) return `<div class="${cls}" data-sq="${sq}">${inside}</div>`;
    return `<button class="${cls}" data-sq="${sq}" tabindex="-1" aria-label="${sq}${p?', '+pieceAt(p):', empty'}">${inside}</button>`;
  }).join('');
}
function arrow(move, side) {
  const [x,y]=where(move.from,side), [a,b]=where(move.to,side);
  const angle=Math.atan2(b-y,a-x)*180/Math.PI, len=Math.hypot(a-x,b-y)*100;
  return `<svg viewBox="0 0 800 800" aria-hidden="true" class="arrow"><g transform="translate(${x*100+50} ${y*100+50}) rotate(${angle})">
    <path d="M29 -7L${len-32} -7V-22L${len+3} 0L${len-32} 22V7H29Q22 0 29 -7Z"/></g></svg>`;
}

function showBoard(animate=false,reverse=false) {
  clearDrag();
  const prevFocus = board.contains(document.activeElement) ? document.activeElement.dataset.sq : '';
  const m = moves[step], last = moves[step-1], target = mode==='intro'||hint ? m : null;
  const change = reverse ? m : last;
  const find = sq => board.querySelector('[data-sq="'+sq+'"]');
  board.innerHTML = squares(fenAt(),o.side);
  board.setAttribute('aria-label', color(o.side)+' at the bottom. '+(m?color(m.color)+' to move.':'End of line.'));
  if(target){
    find(target.from).classList.add('source');
    find(target.to).classList.add('target');
    board.insertAdjacentHTML('beforeend', arrow(target,o.side));
  } else if(last){
    find(last.from).classList.add('last');
    find(last.to).classList.add('land');
  }
  if(selected) find(selected).classList.add('selected');
  const active = find(prevFocus || m?.from || last.to);
  active.tabIndex=0;
  if(prevFocus) active.focus({preventScroll:true});
  if(animate && change && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const slide = (from,to) => {
      if(reverse) [from,to]=[to,from];
      const [x,y]=where(from,o.side),[a,b]=where(to,o.side);
      const el=find(to).querySelector('img');
      if(!el) return;
      const size = board.clientWidth/8;
      el.animate([{transform:`translate(${(x-a)*size}px,${(y-b)*size}px)`},{transform:'translate(0,0)'}],{duration:280,easing:'ease-out'});
    };
    slide(change.from,change.to);
    if(change.san==='O-O') slide('h'+change.to[1],'f'+change.to[1]);
  }
}
function message(text){
  clearTimeout(noticeTimer);
  $('#notice').textContent=text;
  if(text) noticeTimer=setTimeout(()=>$('#notice').textContent='',3200);
}
function loadLesson(item, start='intro', n=0, branch=false){
  clearTimeout(autoTimer);
  o=item; mode=start; alt=branch;
  moves=trace(lineFor(o,alt));
  step=start==='intro'||start==='practice' ? overviewStep() : n;
  document.title=o.name+' | Opening Atlas';
  render();
}
function go(n,animate=true){
  if(n<0 || n>moves.length) return;
  const reverse=n<step, single=Math.abs(n-step)===1;
  step=n;
  if(mode==='intro') {mode='guide';goTop()}
  render(animate && single,reverse);
}
function render(animate=false,reverse=false){
  message(''); selected=''; hint=false;
  const focused = panel.contains(document.activeElement) ? document.activeElement.dataset.act : '';
  showBoard(animate,reverse);
  panel.className=mode+(isOver()?' complete':'');
  panel.innerHTML=mode==='intro' ? overview() : walkthrough();
  $('#announce').textContent=mode==='intro'?o.name+'. '+o.idea:panel.querySelector('.focus')?.innerText || o.name;
  if(focused || document.activeElement===document.body && mode!=='intro' && !animate){
    const next=(focused==='jump' ? panel.querySelector('[aria-current=step]') : panel.querySelector('[data-act="'+focused+'"]')) || panel.querySelector('.primary') || panel.querySelector('h1');
    next?.focus({preventScroll:true});
  }
}
function overview(){
  const g=mapFor(o), fork=o.fork;
  const branch=trace(lineFor(o,true));
  const signature=g.options.find(entry=>entry.o===o).reply;
  const system = o.id==='london' ? 'A system is a setup you can often reuse. In the London, get your bishop outside the pawn triangle before closing it. If Black attacks d4 early, defend it first.' :
    o.id==='colle' ? 'A system is a setup you can often reuse. In the Colle, support d4 with pawns on c3 and e3, then look for a safe chance to push e4.' : '';
  const example=(list,altLine,why)=>control(altLine?'alt':'regular',
    `<b>${plain(list[fork])} (${list[fork].san})</b><strong>Try ${plain(list[fork+1]).toLowerCase()} (${list[fork+1].san})</strong><span>${why}</span>`,'example');
  return `<div class="meta"><span>${icon('pawn')}Play as ${color(o.side)}</span><i></i><span>${icon('steps')}${count(o)} moves</span></div>
    <h1 tabindex="-1" class="${o.name.length>15?'long':''}">${o.name}</h1>
    <p class="lead">${o.side==='b'?'White opened with '+moves[0].san+'. ':''}${o.idea}</p>
    <div class="launch">${mainBtn('start','Start here')}</div>
    <div class="resources">
      <details name="more"><summary>${icon('idea')}Key ideas${icon('down')}</summary>
        <div class="details-body"><p><b>${o.style} play.</b> ${system || styles[o.style]}</p><p><b>${g.moves.length?'After '+notation(g.moves):'On move one'}</b></p><p>${plain(signature)} (${signature.san}). ${o.fit}</p><p><b>What to try next</b></p><p>${o.plan}</p>
        ${control('line','See the moves','link')}</div>
      </details>
      <details name="more"><summary>${icon('reply')}Typical replies${icon('down')}</summary>
        <div class="details-body"><p>After <b>${notation(moves.slice(0,fork))}</b>, ${color(moves[fork].color)} has a choice. Try either reply on the board.</p>
          ${example(moves,false,o.notes[fork+1])}${example(branch,true,o.why)}
        </div>
      </details>
      ${mapTrigger()}
    </div>`;
}
function moveStrip(){
  return `<div class="strip" role="group" aria-label="Jump to a move">${moves.map((m,i)=>
   (i%2===0?'<span class="pair"><span class="number">'+(i/2+1)+'.</span>':'')+
    control('jump',m.san,step===i+1?'active':'',`data-index="${i+1}" aria-label="${Math.floor(i/2)+1}. ${color(m.color)}, ${plain(m)}" ${step===i+1?'aria-current="step"':''}`)+
    (i%2===1 || i===moves.length-1?'</span>':'')).join('')}${control('notation','?','notation-help','aria-label="How to read the moves" aria-haspopup="dialog" title="How to read the moves"')}</div>`;
}
function walkthrough(){
  const practice=mode==='practice', done=isOver(), last=moves[step-1], next=moves[step];
  const yourTurn=next?.color===o.side;
  const current=done?moves.length:step;
  let title, note, label;
  if(practice && !done){
    label=yourTurn?'Your turn':'Opponent’s turn';
    title=yourTurn?'Play as '+color(o.side):color(next.color)+' replies';
    note=yourTurn?(last?color(last.color)+' played '+last.san+'. '+o.notes[step-1]:'Try the opening from memory. Tap a piece, then its destination. Use a hint whenever you like.'):'Watch the board for the next move.';
  }else if(practice){
    label='Practice complete';title='You played all '+count(o)+' moves!';note=o.plan;
  }else if(!step){
    label='Starting position'; title='White moves first';note=o.idea;
  }else{
    label=(last.color===o.side?'You':color(last.color))+' played '+last.san;
    title=plain(last);
    note=alt && step>o.fork ? (done?o.why:'This time '+color(last.color)+' plays '+last.san+' instead of '+o.line.split(' ')[o.fork]+'. See how you can respond.') : o.notes[step-1];
  }
  const prev = control('prev',icon('back')+'Back','secondary');
  const controls = practice && !done ? (yourTurn ? control('hint',icon('idea')+'Hint','secondary')+control('show','Play this move','primary'):'')
    : done ? (alt ? control('mainline','Back to main line','primary') : (practice ? control('nextlesson','Next opening','primary') : control('practice','Try it yourself','primary')))+(practice?control('practice','Play again','secondary'):prev)
    : (step?prev:'')+control('next',step===o.fork+1 && alt ? 'See response':'Next move','primary');
  return `<div class="walk-heading">${control('intro',icon('back')+'Overview','link')}${!practice||done?mapTrigger(true):''}
      ${tiny('restart','reset',practice?'Restart practice':'Restart lesson')}</div>
    <h1 tabindex="-1" class="${o.name.length>15?'long':''}">${o.name}</h1>
    <div class="progress" aria-label="Step ${current} of ${moves.length}">${moves.map((m,i)=>'<span class="'+(i<step?'filled':'')+'"></span>').join('')}</div>
    <div class="focus">
      <div class="label">${label}</div><h2>${title}</h2><p>${note}</p>
    </div>
    <div class="actions">${controls}</div>
    ${practice&&!done?'':moveStrip()}
    ${done && !alt && !practice ? '<div class="after"><b>Next idea</b> '+o.plan+'</div>'+control('nextlesson','Next opening · '+lessons[(lessons.indexOf(o)+1)%lessons.length].name,'link next-lesson'):''}
    ${!practice && !done && !alt && step===o.fork ? control('alt',icon('reply')+'What if '+color(next.color)+' plays '+o.alt.split(' ')[0]+'?','link fork'):''}
    ${alt&&!done ? control('mainline','Return to main line','link fork'):''}`;
}
function playMove() {
  if(isOver())return;
  go(step+1);
  if(mode==='practice'&&!isOver() && moves[step].color!==o.side){
    autoTimer=setTimeout(()=>go(step+1),700);
  }
}
function showHint() {
  const m=moves[step];
  if(!m)return;
  hint=true; showBoard();
  message(m.san==='O-O'?'Move the king from '+m.from+' to '+m.to+'. The rook moves with it.':color(m.color)+' · Move the '+names[m.piece]+' from '+m.from+' to '+m.to+'.');
}
function choose(square){
  const m=moves[step];
  if(!m) {message('Line complete. Go back to review a move.');return}
  if(mode==='practice'&&m.color!==o.side)return;
  if(square===m.from){
    selected=square;hint=true;showBoard();message('Now choose '+m.to+'.');
  }else if(square===m.to && (selected===m.from||hint||mode==='intro')) playMove();
  else showHint();
}
board.addEventListener('pointerdown',e=>{
  const btn=e.target.closest('button'), m=moves[step];
  if(e.button!==0||!btn||!m||btn.dataset.sq!==m.from || (mode==='practice' && m.color!==o.side)) return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,img:btn.querySelector('img')};
  btn.setPointerCapture(e.pointerId);
});
board.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.moving && Math.hypot(x,y)<6)return;
  drag.moving=true;
  drag.img.style.transform='translate('+x+'px,'+y+'px)';
  drag.img.style.zIndex=8;
});
function clearDrag(){
  if(drag)drag.img.removeAttribute('style');
  drag=null;
}
board.addEventListener('pointercancel',clearDrag);
board.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const moved=drag.moving;
  clearDrag();
  if(!moved)return;
  const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('button')?.dataset.sq;
  if(dest===moves[step]?.to) playMove();
  else showHint();
});
board.addEventListener('click',e=>{
  const sq=e.target.closest('button')?.dataset.sq;
  if(sq)choose(sq);
});
board.addEventListener('keydown',e=>{
  const from=e.target.closest('button');
  if(!from || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[e.key];
  const buttons=Array.from(board.querySelectorAll('button')), i=buttons.indexOf(from);
  if((offset===-1&&i%8===0)||(offset===1&&i%8===7)||!buttons[i+offset])return;
  from.tabIndex=-1;buttons[i+offset].tabIndex=0;buttons[i+offset].focus();
});

let sideFilter='', styleFilter='';
const tab = (act,side,current,label)=>control(act,label,'tab',`data-side="${side}" aria-pressed="${current===side}"`);
const filterBar = (act,current,all=false)=>`<div class="tabs">${all?tab(act,'',current,'All'):''}${tab(act,'w',current,'White')}${tab(act,'b',current,'Black')}</div>`;
function openDialog(title,body,cls) {
  mapSizing.disconnect();
  dialog.className=cls;
  dialog.innerHTML=`<div class="dialog-heading"><h2 id="dialog-title">${title}</h2>${tiny('close','close','Close')}</div>${body}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  dialog.querySelector('[data-act="close"]').focus({preventScroll:true});
}
function library(){
  sideFilter=styleFilter='';
  openDialog('Browse openings',`
    <div class="search">${icon('search')}<input type="search" id="query" autocomplete="off" placeholder="Search 24 openings" aria-label="Search openings"></div>
    <div class="filters">${filterBar('side',sideFilter,true)}<label class="select"><select id="style" aria-label="Playing style"><option value="">All styles</option>${Object.keys(styles).map(s=>'<option>'+s+'</option>').join('')}</select>${icon('down')}</label></div>
    <div id="matches"></div>
    <div class="foot">${mapTrigger(true)}<a href="credits.html" target="_blank" rel="noopener">Credits</a></div>`,'library');
  $('#query').oninput=results;
  $('#style').onchange=e=>{styleFilter=e.target.value;results()};
  results();
}
const normal = s=>s.normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replaceAll('-',' ').toLowerCase().trim();
function results(){
  const query=normal($('#query').value);
  const list=lessons.filter(l=>(!sideFilter||l.side===sideFilter)&&(!styleFilter||l.style===styleFilter) && normal(l.name+' '+l.line+' '+l.style+' '+color(l.side)).includes(query));
  $('#matches').innerHTML=`<div class="count" role="status">${list.length} opening${list.length===1?'':'s'}${styleFilter?' · '+styles[styleFilter]:''}</div>
    <div class="choices">${list.map(l=>control('pick',`<img alt="" width="34" height="34" src="${pieceURL(l.side+'P')}"><span><b>${l.name}</b><small>${color(l.side)} · ${l.style} · ${count(l)} moves</small></span>${l===o?icon('check'):icon('more')}`,'choice'+(l===o?' current':''),`data-id="${l.id}"`)).join('') || '<div class="empty">Try another name or '+control('library','reset the filters','link')+'.</div>'}</div>`;
}
// The map is a sandbox. It only changes the lesson when "Open lesson" is chosen.
let tree, mapNode, originNode, mapSide, mapLesson, mapAlternate;
const twigColors = ['#b9552e','#207665','#906423','#516d97','#98566b','#597443'];
const mapTrigger = (compact=false) => control('map',
  icon('tree')+'Opening map'+(compact?'':icon('more')),
  compact?'link lesson-map':'map-link','aria-haspopup="dialog"');

function openMap(){
  if(!tree) tree=makeOpeningTree();
  originNode=tree.index.get(pathKey(moves.slice(0,step)));
  if(!originNode || originNode.fen!==fenAt()) throw Error('Lesson and map position differ');
  mapSide=o.side;
  mapLesson=o;
  mapAlternate=alt;
  const jumps = (rows, label) => rows.map(g=>{
    const key=pathKey(g.moves);
    return `<option value="${key}" data-view="${g.side}" data-opening="${g.opening?.id || ''}">${label(g)}</option>`;
  }).join('');
  const positions=['w','b'].map(side=>{
    const bySide=g=>g.side===side;
    return `<optgroup label="${color(side)} to move">
      ${jumps(groups.filter(g=>bySide(g)&&g.moves.length),g=>'After '+notation(g.moves))}
      </optgroup>
      <optgroup label="Play as ${color(side)} against an opening">
      ${jumps(responses.filter(bySide),g=>'Against '+g.opening.name)}
      </optgroup>`;
  }).join('');
  openDialog('Opening map',`
    <div class="map-tools">
      <p>Pick a move to explore the next position.</p>
      <label class="select"><select id="position" aria-label="Jump to a position">
        <option disabled selected value="jump">Jump to a position</option>
        <option value="origin">My lesson position</option>
        <option value="${pathKey(mapFor(o).moves)}" data-view="${o.side}" data-opening="${o.id}">${o.name} · key position</option>
        <option value="" data-view="w">Starting position</option>${positions}
      </select>${icon('down')}</label>
    </div>
    <div id="trail" role="group" aria-label="Go back to a position"></div>
    <div id="canopy" role="group" aria-label="Opening branches"></div>
    <div class="map-note" aria-live="polite"></div>
    <div class="foot">${control('library',icon('book')+'All openings','link')}
      <div id="to-lesson"></div>
    </div>`,'map-view');
  $('#position').onchange=e=>{
    const choice=e.target.selectedOptions[0];
    mapSide=choice.dataset.view || o.side;
    mapLesson=byId[choice.dataset.opening] || o;
    mapAlternate=choice.value==='origin' && alt;
    visit(choice.value==='origin'?originNode:tree.index.get(choice.value));
    e.target.selectedIndex=0;
    e.target.focus({preventScroll:true});
  };
  visit(originNode);
  mapSizing.observe($('#canopy'));
}
function trailButton(node, label, last=false){
  return control('trail',label,'crumb',`data-path="${node.key}" ${last?'aria-current="step"':''}`);
}
function visit(node,focusMap=false){
  mapNode=node;
  dialog.scrollTop=0;
  const last=node.move;
  const current = matchingLesson(node,mapLesson,mapAlternate);
  const children=[...node.children.values()];
  const trail=$('#trail');
  const trailMoves=node.moves.map((m,i)=>{
    const stop=tree.index.get(pathKey(node.moves.slice(0,i+1)));
    return (i%2===0?`<span class="turn-no">${i/2+1}.</span>`:'')+
      trailButton(stop,m.san,stop===node);
  }).join('');
  trail.innerHTML = `<div class="trail-steps">${trailButton(tree.root,'Start',!last)}${trailMoves}</div>
    ${last?control('mapback',icon('back')+'Back','link map-back','aria-label="Back one move"'):''}`;
  const steps=trail.querySelector('.trail-steps');
  steps.scrollLeft=steps.scrollWidth;
  const branch=(next,i)=>{
    const m=next.move;
    const badge=`<span class="move-token">${m.san}</span>`;
    const title=next.title;
    return control('branch',`${badge}<span class="node-copy"><b>${title}</b>${next.named?'<small>'+plain(m)+'</small>':''}</span>`,
      'twig',`style="--hue:${twigColors[i]}" data-move="${m.san}" aria-label="Play ${m.san}, ${title}${next.named?', '+plain(m):''}"`);
  };
  const prev=last?control('mapback',`<span class="move-token">${last.san}</span><span class="node-copy"><b>${color(last.color)} played</b><small>${plain(last)}</small></span>`,'twig previous','aria-label="Undo '+last.san+'"'):'';
  const leaf=children.length===0;
  const label=leaf?'End of this line':color(node.side)+' to move';
  const canvas=$('#canopy');
  // Small forks use an incoming move on the left and both answers on the right.
  // Three or more continuations fan out to both sides of the board.
  const narrow=children.length<=2;
  const midpoint=Math.ceil(children.length/2);
  const nodes=children.map(branch);
  canvas.className=(narrow?'short ':'')+(leaf?'leaf ':'')+(children.length>4?'wide':'');
  canvas.innerHTML=`
    <svg class="joins" aria-hidden="true"></svg>
    <div class="trunk">
      <div class="mini" role="img" aria-label="${notation(node.moves)||'Starting position'}, ${label}. ${color(mapSide)} at bottom.">${squares(node.fen,mapSide,true)}</div>
      <div class="to-play" tabindex="-1"><img src="${pieceURL(node.side+'P')}" alt="">${label}</div>
    </div>
    <div class="limb west">${narrow ? prev : nodes.slice(0,midpoint).join('')}</div>
    <div class="limb east">${narrow ? nodes.join('') : nodes.slice(midpoint).join('')}
    ${leaf ? control('lastfork',icon('tree')+'Previous fork','twig fork-node'):''}</div>`;
  const mini=canvas.querySelector('.mini');
  const explain=(preview)=>{
    const m=preview?.move || last;
    mini.querySelectorAll('.last,.land').forEach(b=>b.classList.remove('last','land'));
    mini.querySelector('.arrow')?.remove();
    if(m){
      mini.querySelector('[data-sq="'+m.from+'"]').classList.add('last');
      mini.querySelector('[data-sq="'+m.to+'"]').classList.add('land');
      if(preview)mini.insertAdjacentHTML('beforeend',arrow(m,mapSide));
    }
    const title=m?(preview?'Try ':color(m.color)+' played ')+m.san:'First move';
    const idea=preview?.reason || node.reason || 'White moves first. Try e4 to open a path for your bishop and queen.';
    dialog.querySelector('.map-note').innerHTML=`<b>${title}</b> <span>${idea}</span>`;
  };
  explain();
  canvas.querySelectorAll('[data-move]').forEach(btn=>{
    const next=node.children.get(btn.dataset.move);
    const enter=()=>{
      if(btn.classList.contains('aimed'))return;
      canvas.querySelector('.aimed')?.classList.remove('aimed');
      btn.classList.add('aimed');
      explain(next);
      drawBranches(btn);
    };
    const leave=()=>{
      if(!btn.isConnected || !btn.classList.contains('aimed'))return;
      btn.classList.remove('aimed');
      explain();
      drawBranches();
    };
    // Replacing the diagram beneath an unmoving pointer must not preview a new move.
    btn.onpointermove=e=>{if(e.pointerType!=='touch')enter()};
    btn.onpointerleave=leave;
    btn.onfocus=()=>{if(btn.matches(':focus-visible'))enter()};
    btn.onblur=leave;
  });
  const lesson=current?.opening || o;
  const shared=!last || new Set(node.lines.map(l=>l.opening)).size>1;
  const labelText=current ? 'Open lesson' : 'Start lesson';
  $('#to-lesson').innerHTML=`<span>${shared?'Example · ':''}${lesson.name}</span>${control('maplesson',icon('play')+labelText,'primary')}`;
  drawBranches();
  if(focusMap) canvas.querySelector('.to-play').focus({preventScroll:true});
}
function drawBranches(highlight){
  const canvas=$('#canopy');
  if(!canvas || !dialog.open || !canvas.clientWidth)return;
  const svg=canvas.querySelector('.joins'), r=canvas.getBoundingClientRect();
  const center=canvas.querySelector('.mini').getBoundingClientRect();
  const mobile=getComputedStyle(canvas).getPropertyValue('--vertical').trim()==='1';
  const middle=center.left+center.width/2-r.left;
  const startY=center.top+center.height/2-r.top;
  const firstY=canvas.querySelector('.to-play').getBoundingClientRect().bottom-r.top;
  svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
  svg.innerHTML=Array.from(canvas.querySelectorAll('.twig')).map(btn=>{
    const q=btn.getBoundingClientRect();
    if(!q.width)return '';
    const style=getComputedStyle(btn), tint=style.getPropertyValue('--hue').trim();
    const offset=q.left+q.width/2-r.left-middle;
    const west=offset<0, centered=mobile && Math.abs(offset)<2;
    const x=centered?middle:(west?q.right:q.left)-r.left;
    const y=q.top-r.top+(centered?0:q.height/2);
    const rootX=mobile?middle:(west?center.left:center.right)-r.left;
    const rootY=mobile?firstY:startY;
    const dx=x-rootX;
    const path=centered?`M${rootX} ${rootY} V${y}`:mobile?`M${rootX} ${rootY} V${y-22} Q${rootX} ${y} ${x} ${y}`:
      `M${rootX} ${rootY} C${rootX+dx*.59} ${rootY} ${x-dx*.59} ${y} ${x} ${y}`;
    return `<g stroke="${tint}" opacity="${highlight && highlight!==btn ? .35:1}">
      <path d="${path}" fill="none" stroke-width="${highlight===btn?3:2}" ${btn.classList.contains('previous')?'stroke-dasharray="4 4"':''}/>
      <circle cx="${x}" cy="${y}" r="3.6" fill="${tint}"/></g>`;
  }).join('');
}
const mapSizing=new ResizeObserver(()=>drawBranches());
dialog.addEventListener('close',()=>{
  mapSizing.disconnect();
  if(location.hash==='#map')history.replaceState(null,'',location.pathname+location.search);
});

function goTop(){
  if($('#lesson').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:'instant'});
}
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-act]');
  if(!btn)return;
  const {act,id,index,side}=btn.dataset;
  switch(act){
    case 'start':case 'next':playMove();break;
    case 'prev':go(step-1);break;
    case 'jump':go(+index,false);break;
    case 'intro':loadLesson(o);goTop();break;
    case 'practice':loadLesson(o,'practice');goTop();break;
    case 'show':playMove();break;
    case 'hint':showHint();break;
    case 'restart':loadLesson(o,mode,0,alt);break;
    case 'nextlesson':loadLesson(lessons[(lessons.indexOf(o)+1)%lessons.length]);goTop();break;
    case 'mainline':loadLesson(o,'guide',o.fork);break;
    case 'line':loadLesson(o,'guide',0);goTop();break;
    case 'regular':case 'alt':
      loadLesson(o,'guide',o.fork,act==='alt');go(o.fork+1);goTop();break;
    case 'close':dialog.close();break;
    case 'library':library();break;
    case 'notation':
      openDialog('How to read the moves',`
        <div class="notation">
          <p>Each number starts a pair of moves. White moves first, then Black. Tap a move to see it on the board.</p>
          <dl>
            <dt>e4</dt><dd>Move a pawn to the square in column e, row 4. A pawn has no starting letter.</dd>
            <dt>Nf3</dt><dd>Move a knight to f3. N stands for knight. B is bishop, R is rook, Q is queen and K is king.</dd>
            <dt>Nxe5</dt><dd>The x means capture. The knight takes the piece on e5.</dd>
            <dt>exd5</dt><dd>The pawn in column e captures on d5.</dd>
            <dt>O-O</dt><dd>Castle by moving your king two squares toward the closer rook. The rook hops over the king.</dd>
            <dt>+</dt><dd>Check. The king is under attack and must be safe after the next move.</dd>
          </dl></div>`,'help');break;
    case 'map':openMap();break;
    case 'branch':{
      const child=mapNode.children.get(btn.dataset.move);
      if(child && child.move.before===mapNode.fen)visit(child,true);
      break;
    }
    case 'trail':visit(tree.index.get(btn.dataset.path),true);break;
    case 'mapback':if(mapNode.parent)visit(mapNode.parent,true);break;
    case 'lastfork':{
      let fork=mapNode.parent;
      while(fork?.parent && fork.children.size<2)fork=fork.parent;
      visit(fork,true);break;
    }
    case 'maplesson':{
      const line=matchingLesson(mapNode,mapLesson,mapAlternate);
      dialog.close();
      loadLesson(line?.opening||o,'guide',mapNode.moves.length,line?.alternate||false);
      goTop();panel.querySelector('h1').focus({preventScroll:true});
      break;
    }
    case 'side':
      sideFilter=side;
      dialog.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      results();break;
    case 'pick':
      dialog.close();loadLesson(byId[id]);
      goTop();panel.querySelector('h1').focus({preventScroll:true});break;
  }
});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||board.contains(e.target))return;
  if(mode==='guide' && ['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();go(step+(e.key==='ArrowRight'?1:-1));
  }
});
loadLesson(o);
window.addEventListener('hashchange',()=>{if(location.hash==='#map')openMap()});
if(location.hash==='#map')openMap();
