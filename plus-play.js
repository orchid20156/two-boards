/* Two Boards: play tools. Take back a move, resign, and save unfinished games. Loaded after plus-records.js. */
(function(){
'use strict';
if(typeof state==='undefined'||typeof render!=='function'||typeof renderPlaySection!=='function'||!window.tbRecords||!window.tbRecords.finishEarly)return;
var GAMES=['chess','xiangqi','go','checkers','gomoku'];
var DRAWG={chess:1,xiangqi:1,janggi:1,shogi:1};
var S={},ask='';
function friendBusy(){return typeof DUEL!=='undefined'&&DUEL.state!=='idle';}
function over(g){var o=state.play[g];if(!o)return true;
  return g==='chess'||g==='xiangqi'?!!(o.status&&o.status.over):g==='go'?!!o.gameOver:g==='checkers'?!!o.winner:!!o.over;}
function count(g,o){return g==='chess'||g==='xiangqi'?(o.moveHistory||[]).length:(o.moveLog||[]).length;}
function mine(g,o){
  if(g==='chess')return o.gs&&o.gs.turn==='w';
  if(g==='xiangqi')return o.gs&&o.gs.turn==='r';
  if(g==='checkers')return o.turn==='red';
  if(g==='gomoku')return o.turn===o.human;
  if(g==='go')return o.turn?o.turn==='black':true;
  return false;
}
function clone(o){try{if(typeof structuredClone==='function')return structuredClone(o);}catch(e){}try{return JSON.parse(JSON.stringify(o));}catch(e){return null;}}
function snap(){
  GAMES.forEach(function(g){
    var o=state.play[g];if(!o||o.thinking||over(g)||friendBusy())return;
    if(!o.__sid)o.__sid=Math.random().toString(36).slice(2);
    var st=S[g];if(!st||st.sid!==o.__sid)st=S[g]={sid:o.__sid,list:[],tb:0};
    if(!mine(g,o))return;
    var c=count(g,o),last=st.list[st.list.length-1];
    if(last&&last.c===c)return;
    if(last&&last.c>c)st.list=st.list.filter(function(x){return x.c<c;});
    var cp=clone(o);if(cp)st.list.push({c:c,st:cp});
    if(st.list.length>200)st.list.shift();
  });
}
function canUndo(g){
  var o=state.play[g],st=S[g];if(!o||!st||o.thinking||over(g)||st.sid!==o.__sid)return false;
  var c=count(g,o);return st.list.some(function(x){return x.c<c;});
}
function undo(g){
  var o=state.play[g],st=S[g];if(!canUndo(g))return;
  var c=count(g,o),i=-1;for(var k=st.list.length-1;k>=0;k--)if(st.list[k].c<c){i=k;break;}
  if(i<0)return;
  var back=clone(st.list[i].st);if(!back)return;
  back.__sid=st.sid;delete back.__rec;back.thinking=false;
  st.list=st.list.slice(0,i+1);st.tb++;
  state.play[g]=back;ask='';render();
}
function mgGame(g){var a=MG[g]&&MG[g].game;return a&&!a.over&&!a.task&&!a.puz&&a.rec&&a.rec.length>0?a:null;}
/* ---------- clock ---------- */
var CK={},note={},DN={},pref=0;
try{pref=+localStorage.getItem('tb-clock-v1')||0;}catch(e){}
function curObj(g){return g==='janggi'||g==='shogi'?(MG[g]&&MG[g].game):state.play[g];}
function isMgG(g){return g==='janggi'||g==='shogi';}
function sidOf(g,o){if(!o)return'';if(!o.__sid)o.__sid=Math.random().toString(36).slice(2);return o.__sid;}
function gOver(g,o){return isMgG(g)?(!o||o.over||o.task||o.puz):over(g);}
function humanTurn(g,o){return isMgG(g)?o.pos&&o.pos.turn===o.human:mine(g,o);}
function nmoves(g,o){return isMgG(g)?(o.rec||[]).length:count(g,o);}
function tr(x){try{return (typeof i18nT==='function'&&i18nT(x))||x;}catch(e){return x;}}
function fmt(ms){var s=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(s/60);s=s%60;return m+':'+(s<10?'0':'')+s;}
function clk(g){
  var o=curObj(g);if(!o)return null;var id=sidOf(g,o),c=CK[g];
  if(!c||c.sid!==id){c=CK[g]={sid:id,lim:pref*60000,me:pref*60000,ai:pref*60000,t:0,done:false};}
  if(nmoves(g,o)===0&&c.lim!==pref*60000){c.lim=c.me=c.ai=pref*60000;}
  return c;
}
function clockBar(g){
  var c=clk(g),h='<div class="px-tools px-clock" role="group" aria-label="Clock"><label><span aria-hidden="true">⏱️</span> <span>Clock</span> <select data-pxclock="1">';
  [[0,'No clock'],[3],[5],[10],[15],[30]].forEach(function(p){h+='<option value="'+p[0]+'"'+(p[0]===pref?' selected':'')+'>'+(p[1]?tr(p[1]):p[0]+' '+tr('min'))+'</option>';});
  h+='</select></label>';
  if(c&&c.lim)h+=' <span class="px-t"><span>You</span> <b id="px-me">'+fmt(c.me)+'</b></span> <span class="px-t"><span>Computer</span> <b id="px-ai">'+fmt(c.ai)+'</b></span>';
  if(note[g])h+=' <span class="rc-dim"><span>'+note[g]+'</span></span>';
  return h+'</div>';
}
function tick(){
  try{
    var g=state.play&&state.play.game;if(!g||state.section!=='play')return;
    if(!isMgG(g)&&GAMES.indexOf(g)<0)return;
    if(friendBusy()||(isMgG(g)&&!MG[g]))return;
    var o=curObj(g),c=o&&clk(g),now=Date.now();
    if(!c||!c.lim||gOver(g,o)||nmoves(g,o)<1){if(c)c.t=0;return;}
    if(!c.t){c.t=now;note[g]='';return;}
    var d=now-c.t;c.t=now;if(d>2000)d=250;
    var h=humanTurn(g,o);
    if(h)c.me-=d;else c.ai-=d;
    var a=document.getElementById('px-me'),b=document.getElementById('px-ai');
    if(a){a.textContent=fmt(c.me);a.classList.toggle('px-low',c.me<30000);}
    if(b){b.textContent=fmt(c.ai);b.classList.toggle('px-low',c.ai<30000);}
    if(c.me<=0||c.ai<=0){
      var lost=c.me<=0;
      window.tbRecords.finishEarly(g,lost?'loss':'win','timeout');
      note[g]=lost?"Time's up: you lost on time.":"Time's up: the computer ran out of time, you win!";
      newGame(g,o);ask='';S[g]=null;CK[g]=null;render();
    }
  }catch(e){}
}
setInterval(tick,250);
function drawAdv(g,o){
  /* how far ahead the computer thinks it is (centipawn-like units); only called on the player's turn */
  try{
    if(g==='chess')return -minimax(o.gs,2,-Infinity,Infinity,true);
    if(g==='xiangqi')return -xqMinimax(o.gs,2,-Infinity,Infinity,true);
    var E=mgEngine(g),jg=g==='janggi',S=jg?jgSearch:sgSearch,M=100000,L=(E.status(o.pos).moves||[]),best=null,info={nodes:0,abort:false,deadline:Date.now()+3000};
    for(var i=0;i<L.length;i++){var u=E.doM(o.pos,L[i]),v=-S(o.pos,1,-M*2,M*2,1,info);E.undo(o.pos,u);if(best===null||v>best)best=v;}
    return best===null?0:-best;
  }catch(e){return null;}
}
function offerDraw(g){
  var isMg=g==='janggi'||g==='shogi',o=isMg?mgGame(g):state.play[g];if(!o)return;
  var c=isMg?nmoves(g,o):count(g,o),res;
  if(c<20)res="Too early for a draw. Play at least 10 moves each first.";
  else if(!(isMg?humanTurn(g,o):mine(g,o)))res="You can only offer a draw on your own turn.";
  else{
    var adv=drawAdv(g,o),lim=isMg?2:100;
    if(adv===null)res="The computer could not judge the position.";
    else if(adv>lim)res="The computer declines. It thinks it is doing better.";
    else{
      window.tbRecords.finishEarly(g,'draw','draw agreed');
      var o0=state.play[g];
      newGame(g,o0);ask='';S[g]=null;CK[g]=null;note[g]="Draw agreed. The game was saved in My games.";render();return;
    }
  }
  DN[g]={c:c,t:res};render();
}
function tools(){
  var g=state.play&&state.play.game;if(!g||friendBusy())return'';
  var cb=(GAMES.indexOf(g)>=0||isMgG(g))&&curObj(g)&&!gOver(g,curObj(g))?clockBar(g):(note[g]&&(GAMES.indexOf(g)>=0||isMgG(g))?clockBar(g):'');
  return cb+tools2(g);
}
function tools2(g){
  var isMg=g==='janggi'||g==='shogi';
  if(!isMg&&GAMES.indexOf(g)<0)return'';
  var o=state.play[g];
  if(isMg){if(!mgGame(g))return'';}
  else{if(!o||over(g)||count(g,o)<1)return'';}
  var h='<div class="px-tools" role="group" aria-label="Game tools">';
  if(!isMg)h+='<button type="button" class="action-btn" data-px="undo"'+(canUndo(g)?'':' disabled')+'><span aria-hidden="true">↩️</span> <span>Take back my last move</span></button>';
  if(ask===g)h+='<span class="rc-dim"><span>Give up this game? It counts as a loss in My games.</span></span> <button type="button" class="action-btn rc-danger" data-px="resign2"><span>Yes, resign</span></button> <button type="button" class="action-btn" data-px="resign0"><span>Keep playing</span></button>';
  else{
    h+=(DRAWG[g]?'<button type="button" class="action-btn" data-px="draw"><span aria-hidden="true">🤝</span> <span>Offer a draw</span></button> ':'')+'<button type="button" class="action-btn" data-px="resign1"><span aria-hidden="true">🏳️</span> <span>Resign</span></button>';
    var dn=DN[g];if(dn&&dn.c===(isMg?nmoves(g,mgGame(g)):count(g,o)))h+=' <span class="rc-dim"><span>'+dn.t+'</span></span>';
  }
  return h+'</div>';
}
function newGame(g,o){
  if(g==='chess')initPlayChess();else if(g==='xiangqi')initPlayXiangqi();else if(g==='go')initPlayGo();else if(g==='checkers')initPlayCheckers();
  else if(g==='gomoku')initPlayGomoku(o&&o.human==='white'?'white':'black');
  else if(g==='janggi'||g==='shogi')mgNewGame(g);
}
function resign(g){
  var o=state.play[g];
  window.tbRecords.finishEarly(g,'loss','resigned');
  newGame(g,o);ask='';S[g]=null;render();
}
/* unfinished games are saved when a new one starts */
GAMES.forEach(function(g){
  var name='initPlay'+g.charAt(0).toUpperCase()+g.slice(1),f=window[name];if(typeof f!=='function')return;
  window[name]=function(){
    try{var o=state.play[g];if(o&&!o.__rec&&!over(g)&&!friendBusy()&&count(g,o)>=8)window.tbRecords.finishEarly(g,'other','unfinished');}catch(e){}
    return f.apply(this,arguments);};
});
if(typeof mgNewGame==='function'){var mg0=mgNewGame;mgNewGame=function(e){
  try{var a=MG[e]&&MG[e].game;if(a&&!a.over&&!a.__rec&&!a.task&&!a.puz&&a.rec&&a.rec.length>=8&&!friendBusy())window.tbRecords.finishEarly(e,'other','unfinished');}catch(x){}
  return mg0.apply(this,arguments);};}
var render0=render;
render=function(){var out=render0.apply(this,arguments);try{snap();}catch(e){}return out;};
var play0=renderPlaySection;
renderPlaySection=function(){
  var h=play0.apply(this,arguments);
  if(h.indexOf('class="rc-box"')>=0)return h;
  return h+tools();
};

/* ---------- puzzle misses: say WHY the move did not work (chess and xiangqi mate puzzles) ---------- */
function csq(r,c){return String.fromCharCode(97+c)+(8-r);}
function xsq(r,c){return String.fromCharCode(97+c)+(10-r);}
function explain(xq,a,mv){
  try{
    var gen=xq?xqGenerateLegalMoves:generateLegalMoves,app=xq?xqApplyMove:applyMove,chk=xq?xqInCheck:inCheck,nm=xq?xsq:csq;
    var res=app(a,mv),replies=gen(res);
    if(!chk(res.board,res.turn))return'';
    if(!replies.length)return'';
    var cap=replies.filter(function(r){return r.to[0]===mv.to[0]&&r.to[1]===mv.to[1];})[0];
    if(cap)return'That move gives check, but the defender can simply capture the attacking piece on '+nm(cap.to[0],cap.to[1])+'.';
    var r0=replies[0];
    return'That move gives check, but it is not checkmate. The defender can answer with '+nm(r0.from[0],r0.from[1])+' → '+nm(r0.to[0],r0.to[1])+'.';
  }catch(e){return'';}
}
function wrapPuzzle(name,key,getList,xq){
  var f=window[name];if(typeof f!=='function')return;
  window[name]=function(e,t){
    var o=state.puzzles[key],mv=null,a=null,P=null;
    try{if(o&&!o.solved&&o.selected){a=o.gs;P=getList()[state.puzzles[key.replace('Attempt','Index')]];
      mv=(xq?xqGenerateLegalMoves:generateLegalMoves)(a).filter(function(r){return r.from[0]===o.selected[0]&&r.from[1]===o.selected[1];}).filter(function(r){return r.to[0]===e&&r.to[1]===t;})[0]||null;}}catch(x){mv=null;}
    var out=f.apply(this,arguments);
    try{if(mv&&P&&(P.type==='mate'||P.type==='xq-mate'||(P.sequence&&P.sequence.length))&&o&&!o.solved&&!o.progress){var w=explain(xq,a,mv);if(w&&o.message&&o.message.indexOf(w)<0){o.message=o.message+' '+w;render();}}}catch(x){}
    return out;};
}
wrapPuzzle('puzzleChessSquareClick','chessAttempt',function(){return CHESS_PUZZLES;},false);
wrapPuzzle('puzzleXiangqiSquareClick','xiangqiAttempt',function(){return XIANGQI_PUZZLES;},true);
var app=document.getElementById('app');
app.addEventListener('click',function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-px]');if(!b||b.disabled)return;
  var g=state.play.game,a=b.dataset.px;
  ev.preventDefault();ev.stopPropagation();
  if(a==='undo')undo(g);
  else if(a==='resign1'){ask=g;render();}
  else if(a==='resign0'){ask='';render();}
  else if(a==='resign2')resign(g);
  else if(a==='draw')offerDraw(g);
},true);
app.addEventListener('change',function(ev){
  var t=ev.target;if(!t||!t.dataset||!t.dataset.pxclock)return;
  pref=+t.value||0;try{localStorage.setItem('tb-clock-v1',String(pref));}catch(e){}
  var g=state.play.game;note[g]='';var c=clk(g);if(c&&nmoves(g,curObj(g))>0){c.lim=pref*60000;c.me=c.ai=pref*60000;c.t=0;}
  render();
});
})();

/* ---- puzzles: accept every correct answer (any checkmate, any move that still forces mate) ---- */
(function(){
var _adv=advanceDailySequence,_hint=getDailyHintTarget;
function srch(gs,k,gen,app,st,B){
  if((++B.c&255)===0&&Date.now()>B.t)throw 0;
  var ms=gen(gs),chk=(gen===generateLegalMoves)?inCheck:xqInCheck,list=[],i;
  for(i=0;i<ms.length;i++){
    var g2=app(gs,ms[i]),s=st(g2);
    if(s.over){if(/checkmate$/.test(s.result)&&s.result[0]===gs.turn)return ms[i];continue;}
    if(k>1)list.push({m:ms[i],g:g2,c:chk(g2.board,g2.turn)?0:1});
  }
  if(k>1){
    list.sort(function(a,b){return a.c-b.c;});
    for(i=0;i<list.length;i++){
      var g3=list[i].g,rs=gen(g3);if(!rs.length)continue;var ok=true;
      for(var j=0;j<rs.length;j++){if(!srch(app(g3,rs[j]),k-1,gen,app,st,B)){ok=false;break;}}
      if(ok)return list[i].m;
    }
  }
  return null;
}
function restore(e){if(e&&e._seq0)e.sequence=e._seq0;}
advanceDailySequence=function(e,t,o,a,n){
  if(e&&t&&t.seqIndex===0)restore(e);
  var r=_adv(e,t,o,a,n);
  if(!r||r.solved||r.progressed||r.stalemateWin||!e.sequence||!n)return r;
  var gen=a===applyMove?generateLegalMoves:a===xqApplyMove?xqGenerateLegalMoves:null;
  if(!gen||t.seqIndex%2!==0)return r;
  try{
    var om=gen(t.gs).find(function(m){return m.from[0]===o.from[0]&&m.from[1]===o.from[1]&&m.to[0]===o.to[0]&&m.to[1]===o.to[1];});
    if(!om)return r;
    var g2=a(t.gs,om),s=n(g2);
    if(s.over){
      if(/checkmate$/.test(s.result)&&s.result[0]===t.gs.turn)return{solved:true,progressed:false,gs:g2,seqIndex:e.sequence.length};
      return r;
    }
    var len=e.sequence.length,k=Math.ceil((len-t.seqIndex)/2);
    if(k<2||k>4)return r;
    var B={c:0,t:Date.now()+1200},rs=gen(g2);if(!rs.length)return r;
    for(var j=0;j<rs.length;j++)if(!srch(a(g2,rs[j]),k-1,gen,a,n,B))return r;
    // forcing: build the main line from here, preferring the stubbornest defence
    var line=[om],g=g2,kr=k-1,guard=0;B={c:0,t:Date.now()+4000};
    while(guard++<6){
      var reps=gen(g),pick=reps[0];
      for(var q=0;q<reps.length;q++){
        var gg=a(g,reps[q]),worse=false;
        try{worse=!srch(gg,1,gen,a,n,{c:0,t:Date.now()+500});}catch(x){worse=false;}
        if(worse){pick=reps[q];break;}
      }
      line.push(pick);g=a(g,pick);
      var um=srch(g,kr,gen,a,n,B);if(!um)return r;
      line.push(um);g=a(g,um);
      if(n(g).over)break;
      kr--;
    }
    if(!e._seq0)e._seq0=e.sequence;
    e.sequence=e.sequence.slice(0,t.seqIndex).concat(line.map(function(m){return{from:m.from,to:m.to};}));
    return _adv(e,t,om,a,n);
  }catch(x){return r;}
};
getDailyHintTarget=function(g,t,o){if(t&&o&&o.seqIndex===0)restore(t);return _hint.apply(this,arguments);};
var _ic=initPuzzleChess,_ix=typeof initPuzzleXiangqi==='function'?initPuzzleXiangqi:null;
initPuzzleChess=function(i){restore(CHESS_PUZZLES[i]);return _ic.apply(this,arguments);};
if(_ix)initPuzzleXiangqi=function(i){restore(XIANGQI_PUZZLES[i]);return _ix.apply(this,arguments);};
})();
