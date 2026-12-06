/* Two Boards: Go joseki lessons built from the same Kogo tree the Openings section uses. */
(function(){
'use strict';
if(typeof JOSEKI_LIBRARY==='undefined'||typeof jdTree!=='function'||typeof jdReady!=='function')return;
var done=false;
function body(i){
  var t=i>=0&&typeof OPN_KOGO_COM!=='undefined'?OPN_KOGO_COM[i]||'':'';
  var k=t.indexOf('\n---');if(k>=0){var e=t.indexOf('\n',k+1);t=t.slice(e>=0?e:t.length);}else t='';
  return t.trim();
}
function para(i,max){
  var p=body(i).split(/\n\s*\n/).filter(function(x){return x&&!/'[a-h]'/.test(x)&&!/^[a-e]\d(,|$)/.test(x)&&x.length>25&&/[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(x)&&!/^[a-h]\d/.test(x);})[0]||'';
  p=p.replace(/\s+/g,' ').trim();
  if(p.length>max){p=p.slice(0,max);p=p.replace(/\s\S*$/,'')+'…';}
  return p;
}
function title(n){return(jdTitle(n)||'').split(/\s=\s/)[0].replace(/\.$/,'').trim();}
function shortStart(n){var t=title(n);return t.replace(/\s*Point$/,'')+' point';}
function best(n){var b=null;n.kids.forEach(function(k){if(!b||jdLeaves(k)>jdLeaves(b))b=k;});return b;}
function build(){
  if(done||!jdReady())return;
  var root=jdTree('kogo'),out=[];
  root.kids.slice(0,5).forEach(function(st){
    var sname=shortStart(st);
    st.kids.forEach(function(w){
      var t=title(w);
      if(jdLeaves(w)<30||/Tenuki|recommended|special|Usual|^'|^White |^Black |Other/i.test(t))return;
      var seq=[st,w],n=w;
      while(seq.length<13){n=best(n);if(!n||n.p<0)break;seq.push(n);}
      if(seq.length<5)return;
      var moves=seq.map(function(m,i){
        var side=m.c==='b'?'Black':'White',sq=opnGoName(m.p),cap;
        if(i===0)cap='Black opens at the '+sname+' ('+sq+'). '+para(m.com,240);
        else{var pv=seq[i-1],pr=(pv.p/19)|0,pc=pv.p%19,r=(m.p/19)|0,c=m.p%19,dr=Math.abs(r-pr),dc=Math.abs(c-pc),mine=m.c===pv.c,rel;
          if(dr+dc===1)rel='attaches directly against the stone on '+opnGoName(pv.p);
          else if(dr===1&&dc===1)rel='plays diagonally from the stone on '+opnGoName(pv.p);
          else if(dr+dc===3&&Math.max(dr,dc)===2)rel='makes a knight\u2019s move from the stone on '+opnGoName(pv.p);
          else rel='answers the stone on '+opnGoName(pv.p)+' from a distance';
          cap=side+' plays '+sq+' and '+rel+'.';
          var x=para(m.com,260);if(x)cap+=' '+x;else if(i===1)cap+=' This is the '+t+' reply.';}
        if(i>=1){
          var alts=seq[i-1].kids.filter(function(k){return k!==m&&k.p>=0&&jdLeaves(k)>=6;}).sort(function(a,b){return jdLeaves(b)-jdLeaves(a);}).slice(0,3);
          if(alts.length)cap=cap.trim()+' Other moves players try here: '+alts.map(function(k){return opnGoName(k.p);}).join(', ')+'. See Openings, then Go, to follow them.';
        }
        return{r:(m.p/19)|0,c:m.p%19,color:m.c==='b'?'black':'white',caption:cap.trim()};
      });
      out.push({name:sname.charAt(0).toUpperCase()+sname.slice(1)+': '+t,blurb:para(w.com,170)||t+' \u2014 a standard line from the same joseki dictionary as the Openings section.',moves:moves});
    });
  });
  if(out.length<4)return;
  done=true;
  try{GO_LESSONS.forEach(function(l){if(l.type==='joseki')l.intro="A \"joseki\" is a sequence of moves in a corner that has been played so often it is considered locally standard. These lessons follow the most-played line of the same joseki dictionary (Kogo) that the Openings section uses, on a full 19×19 board. Pick one and step through it move by move. For every side branch, open Openings and choose Go.";});}catch(e){}
  JOSEKI_LIBRARY.splice.apply(JOSEKI_LIBRARY,[0,JOSEKI_LIBRARY.length].concat(out));
  try{if(state.go&&state.go.joseki){state.go.joseki.patternIdx=null;state.go.joseki.stepIndex=0;}render();}catch(e){}
}
window.tbJosekiBuild=build;
if(jdReady())build();
else setTimeout(function(){try{jdLoad(build);}catch(e){}},1500);
})();
