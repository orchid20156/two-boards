/* Two Boards: a short placement check that suggests which lesson to start with. */
(function(){
'use strict';
if(typeof atlasLessons!=='function'||typeof atlasOpenLesson!=='function'||typeof learnHomeHTML!=='function')return;
var DATA={"chess": [[{"l": 2, "q": "How does a pawn capture?", "c": 1, "o": ["Straight ahead", "Diagonally forward", "In any direction"]}, {"l": 5, "q": "How does a rook move?", "c": 0, "o": ["Straight lines, any distance", "Diagonally only", "In an L shape"]}], [{"l": 3, "q": "Which piece can jump over other pieces?", "c": 1, "o": ["The bishop", "The knight", "The rook"]}, {"l": 9, "q": "You cannot castle if…", "c": 1, "o": ["You have captured a piece", "Your king has already moved", "Your queen is still on the board"]}], [{"l": 11, "q": "Your king is in check. Which is NOT a way out?", "c": 2, "o": ["Move the king away", "Capture the attacker", "Skip your turn"]}, {"l": 13, "q": "What is stalemate?", "c": 0, "o": ["The player to move has no legal move and is not in check: a draw", "The king is captured", "Both sides trade queens"]}], [{"l": 14, "q": "What is a fork?", "c": 0, "o": ["One piece attacking two enemy pieces at once", "Trading two pieces for one", "Moving the king and rook together"]}, {"l": 15, "q": "What is a pin?", "c": 2, "o": ["Capturing with a pawn", "Moving two pieces at once", "A piece that cannot move without exposing a more valuable piece behind it"]}]], "go": [[{"l": 3, "q": "What is a liberty?", "c": 0, "o": ["An empty point next to a stone", "A captured stone", "A point in the corner"]}, {"l": 1, "q": "Who plays the first move in an even game?", "c": 0, "o": ["Black", "White", "Whoever is older"]}], [{"l": 5, "q": "How do you capture a stone?", "c": 1, "o": ["Jump over it", "Fill all its liberties", "Place a stone on top of it"]}, {"l": 7, "q": "What does 'atari' mean?", "c": 1, "o": ["The game is over", "A stone or group has only one liberty left", "A stone has been captured"]}], [{"l": 10, "q": "What does the ko rule stop?", "c": 1, "o": ["Passing", "Repeating the same position forever", "Playing on the edge"]}, {"l": 12, "q": "How is the winner decided?", "c": 0, "o": ["Whoever has more territory (with komi)", "Whoever captured the first stone", "Whoever played the last move"]}], [{"l": 13, "q": "A group lives for good when it has…", "c": 2, "o": ["Many stones", "One liberty", "Two separate eyes"]}, {"l": 19, "q": "What is a ladder?", "c": 2, "o": ["A group with two eyes", "A fight over a ko", "A chase where a stone keeps being put in atari diagonally across the board"]}]], "xiangqi": [[{"l": 2, "q": "Which piece can never cross the river?", "c": 0, "o": ["The elephant", "The chariot", "The horse"]}, {"l": 3, "q": "Where must the general stay?", "c": 1, "o": ["Behind the river", "Inside the palace", "On the edge of the board"]}], [{"l": 6, "q": "When is a horse blocked ('hobbled')?", "c": 0, "o": ["When a piece stands right next to it in the direction of its first step", "When a piece is two points away", "Never, it always jumps"]}, {"l": 7, "q": "How does the chariot move?", "c": 0, "o": ["Straight, any distance, until blocked", "One step diagonally", "Like a horse"]}], [{"l": 9, "q": "How does the cannon capture?", "c": 1, "o": ["One diagonal step", "It jumps over exactly one piece", "It slides like a chariot"]}, {"l": 10, "q": "How does a soldier move before crossing the river?", "c": 2, "o": ["Sideways only", "Diagonally", "One step forward only"]}], [{"l": 13, "q": "What are the three ways out of check?", "c": 0, "o": ["Step away, capture, or block", "Only step away", "Only capture the attacker"]}, {"l": 11, "q": "What is the 'flying general' rule?", "c": 0, "o": ["The two generals may not face each other on an open file", "A general may jump over a piece", "A general may leave the palace"]}]], "checkers": [[{"l": 1, "q": "How many marbles does each player start with (2 players)?", "c": 0, "o": ["10", "15", "6"]}, {"l": 3, "q": "In how many directions can a marble step?", "c": 0, "o": ["6", "4", "8"]}], [{"l": 6, "q": "How does a jump work?", "c": 1, "o": ["Move two steps in any direction", "Hop over an adjacent marble into the empty point right behind it", "Hop over any distance"]}, {"l": 8, "q": "To make a jump, the landing point must be…", "c": 1, "o": ["Occupied", "Empty", "On the edge"]}], [{"l": 11, "q": "Can you jump several times in one turn?", "c": 0, "o": ["Yes, a chain of jumps is one turn", "No, only one jump per turn", "Only with your own marbles"]}, {"l": 7, "q": "Can you jump over your own marbles?", "c": 0, "o": ["Yes, any marble can be a stepping stone", "No, only opponent marbles", "Only at the start"]}], [{"l": 14, "q": "What is a 'bridge'?", "c": 1, "o": ["A blocked path", "A marble you place ahead as a stepping stone for a later jump", "A marble in your home triangle"]}, {"l": 22, "q": "Is the move that gains the most always best?", "c": 1, "o": ["Yes, always", "No, setting up a long chain for next turn can be better", "Only in the endgame"]}]], "gomoku": [[{"l": 1, "q": "How do you win at Gomoku?", "c": 0, "o": ["Five stones in a row", "Capture more stones", "Surround more territory"]}, {"l": 2, "q": "Which point is the centre of the 15×15 board?", "c": 1, "o": ["A1", "H8", "O15"]}], [{"l": 5, "q": "What is an open three?", "c": 1, "o": ["Three stones next to the edge", "Three in a row with room to grow at both ends", "Three stones that cannot be blocked"]}, {"l": 8, "q": "A row with only four free points between enemy stones is…", "c": 2, "o": ["An open four", "A winning line", "A dead line"]}], [{"l": 7, "q": "The opponent makes a four with one open end. You must…", "c": 0, "o": ["Block the fifth point at once", "Make your own three", "Ignore it"]}, {"l": 9, "q": "Your opponent has a four and you could make a three. What first?", "c": 0, "o": ["Block the four", "Make your three", "Ignore both"]}], [{"l": 20, "q": "Why is a double four (4-4) so strong?", "c": 1, "o": ["It captures stones", "Two fours at once and only one can be blocked", "It forces a draw"]}, {"l": 22, "q": "What is a VCF?", "c": 1, "o": ["A kind of draw", "A winning sequence of fours, each forcing a block", "A kind of opening"]}]], "janggi": [[{"l": 2, "q": "Where can the general move?", "c": 1, "o": ["Anywhere on the board", "One step along the palace lines", "Like a horse"]}, {"l": 4, "q": "How does the chariot move?", "c": 0, "o": ["Straight, any distance (and along palace diagonals)", "One step diagonally", "Like a horse"]}], [{"l": 6, "q": "How does the horse move?", "c": 0, "o": ["One step straight, then one diagonally outward", "Two steps in a straight line", "Any distance diagonally"]}, {"l": 8, "q": "How does the elephant move?", "c": 1, "o": ["One step diagonally", "One step straight, then two diagonally outward", "Any distance in a line"]}], [{"l": 9, "q": "What must a cannon do to move or capture?", "c": 0, "o": ["Jump over exactly one piece (never a cannon)", "Move one step forward", "Slide like a chariot"]}, {"l": 11, "q": "In which direction can a soldier NOT move?", "c": 2, "o": ["Forward", "Sideways", "Backward"]}], [{"l": 13, "q": "What is checkmate?", "c": 2, "o": ["Capturing any piece", "Having more pieces", "The general is in check and no move saves it"]}, {"l": 25, "q": "What is 'bikjang'?", "c": 0, "o": ["The two generals face each other on an open file", "A kind of opening", "Capturing the general"]}]], "shogi": [[{"l": 10, "q": "Where can pieces promote?", "c": 1, "o": ["Anywhere", "In the last three rows on the enemy side", "Only on the last row"]}, {"l": 2, "q": "What can the king do?", "c": 0, "o": ["Step one square in any direction", "Slide any distance", "Jump like a knight"]}], [{"l": 12, "q": "What can you do with a captured piece?", "c": 0, "o": ["Drop it back on the board as your own", "Nothing, it is gone", "Count it as points only"]}, {"l": 7, "q": "How does a pawn move?", "c": 1, "o": ["Diagonally forward", "One square straight forward", "Any distance forward"]}], [{"l": 14, "q": "What is checkmate?", "c": 1, "o": ["Capturing a rook", "The king is attacked and cannot escape, capture or block", "Dropping a pawn"]}, {"l": 17, "q": "A promoted rook is called…", "c": 0, "o": ["A dragon", "A horse", "A tokin"]}], [{"l": 23, "q": "Which drop is illegal?", "c": 2, "o": ["Dropping a gold", "Dropping a bishop", "A second unpromoted pawn on the same file"]}, {"l": 23, "q": "Which drop gives a legal checkmate?", "c": 1, "o": ["Dropping a pawn", "Dropping a gold", "No drop can give mate"]}]]};
var NEXT={"chess": 15, "go": 14, "xiangqi": 15, "checkers": 15, "gomoku": 21, "janggi": 16, "shogi": 15};
var NAMES={chess:'Chess',go:'Go',xiangqi:'Xiangqi',checkers:'Chinese Checkers',gomoku:'Gomoku',janggi:'Janggi',shogi:'Shogi'};
var ICON={chess:'♞',go:'●',xiangqi:'象',checkers:'✶',gomoku:'◎',janggi:'將',shogi:'☗'};
var S=null,ov=null,lastSec=null,suppress=false;
var GAMES=Object.keys(DATA);
function off(){try{return localStorage.getItem('tb-pt-off')==='1';}catch(e){return false;}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function mk(g){
  var qs=DATA[g].map(function(tier){var q=tier[Math.floor(Math.random()*tier.length)],idx=shuf(q.o.map(function(_,i){return i;}));
    return{l:q.l,q:q.q,o:idx.map(function(i){return q.o[i];}),c:idx.indexOf(q.c)};});
  qs.sort(function(a,b){return a.l-b.l;});return qs;
}
function fresh(g,auto){return{g:g,i:0,a:null,right:0,wrong:[],auto:!!auto,qs:g?mk(g):null};}
function close(){if(ov){ov.remove();ov=null;}S=null;try{document.body.style.overflow='';}catch(e){}}
function draw(){
  if(!ov){ov=document.createElement('div');ov.className='pt-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Quick check');document.body.appendChild(ov);document.body.style.overflow='hidden';}
  var h='<div class="pt-box"><button type="button" class="pt-x" data-pt="close" aria-label="Close">×</button><h2><span>Quick check</span>';
  if(!S||!S.g){
    h+='</h2><p><span>Choose a game</span></p><div class="pt-games">'+Object.keys(DATA).map(function(g){return'<button type="button" class="action-btn" data-pt="game" data-g="'+g+'"><span aria-hidden="true">'+ICON[g]+'</span> <span>'+NAMES[g]+'</span></button>';}).join('')+'</div>';
  }else if(S.i<S.qs.length){
    var q=S.qs[S.i];
    h+=' · '+(S.i+1)+'/'+S.qs.length+'</h2><p class="pt-q"><span>'+esc(q.q)+'</span></p><div class="pt-opts">'+q.o.map(function(o,k){
      var cls='action-btn pt-o';if(S.a!==null){if(k===q.c)cls+=' pt-ok';else if(k===S.a)cls+=' pt-no';}
      return'<button type="button" class="'+cls+'" data-pt="ans" data-k="'+k+'"'+(S.a!==null?' disabled':'')+'><span>'+esc(o)+'</span></button>';}).join('')+'</div>';
    if(S.auto&&S.i===0&&S.a===null)h+='<p class="pt-skip"><button type="button" class="action-btn" data-pt="close"><span>Skip for now</span></button> <button type="button" class="action-btn" data-pt="never"><span>Don\'t ask me automatically</span></button></p>';
    if(S.a!==null)h+='<p class="pt-fb"><b><span>'+(S.a===q.c?'Right!':'Not quite.')+'</span></b></p><button type="button" class="action-btn" data-pt="next"><span>'+(S.i+1<S.qs.length?'Next':'See result')+'</span></button>';
  }else{
    var L=atlasLessons(S.g),n=S.qs.length,miss=S.wrong,start,perfect=!miss.length;
    start=perfect?NEXT[S.g]:miss[0];
    var lt=L[start-1];
    h+=' · <span>Your result</span></h2><p class="pt-score"><b>'+S.right+'</b>/'+n+' <span>correct</span></p><p><span>'+(perfect?'You know the basics well. Try the puzzles, or jump ahead to:':'Suggested start:')+'</span></p><p class="pt-les"><b><span>Lesson</span> '+start+'</b> '+esc(lt?lt.title:'')+'</p><p><button type="button" class="action-btn" data-pt="open" data-l="'+(start-1)+'"><span>Open the lesson</span></button> <button type="button" class="action-btn" data-pt="again"><span>Try another game</span></button></p>';
  }
  ov.innerHTML=h+'</div>';
  var f=ov.querySelector('button[data-pt]:not([disabled])');if(f&&f.focus)f.focus();
}
var home0=learnHomeHTML;
learnHomeHTML=function(){
  var h=home0.apply(this,arguments);
  var card='<section class="learn-card pt-card"><h3>🧭 <span>Not sure where to start?</span></h3><p><span>Answer four quick questions and I will suggest a lesson to start with.</span></p><button type="button" class="action-btn" data-pt="launch"><span>Take the quick check</span></button></section>';
  return h+card;
};
document.addEventListener('click',function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-pt]');
  if(!b)return;
  ev.preventDefault();ev.stopPropagation();
  var a=b.getAttribute('data-pt');
  if(a==='launch'){S=fresh(null);draw();}
  else if(a==='close')close();
  else if(a==='never'){try{localStorage.setItem('tb-pt-off','1');}catch(e){}close();}
  else if(a==='game'){S=fresh(b.getAttribute('data-g'));draw();}
  else if(a==='ans'&&S&&S.a===null){var q=S.qs[S.i],k=+b.getAttribute('data-k');S.a=k;if(k===q.c)S.right++;else S.wrong.push(q.l);draw();}
  else if(a==='next'){S.i++;S.a=null;draw();}
  else if(a==='again'){S=fresh(null);draw();}
  else if(a==='open'){var g=S.g,l=+b.getAttribute('data-l');close();atlasOpenLesson(g,l);}
},true);
var open0=atlasOpenLesson;
atlasOpenLesson=function(){suppress=true;try{return open0.apply(this,arguments);}finally{suppress=false;lastSec=state.section;}};
var render0=render;
render=function(){
  var out=render0.apply(this,arguments);
  try{
    var sec=state.section;
    if(GAMES.indexOf(sec)>=0&&lastSec!==sec&&!suppress&&!ov&&!off()){S=fresh(sec,true);draw();}
    lastSec=sec;
  }catch(e){}
  return out;
};
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&ov)close();});
})();
