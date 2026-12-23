
function v(id){var e=document.getElementById(id);return e?parseFloat(e.value):0}
function sv(id){var e=document.getElementById(id);return e?e.value:""}
function fmt(n,d){if(!isFinite(n))return"—";d=(d===undefined?2:d);return Number(n).toLocaleString("zh-TW",{maximumFractionDigits:d,minimumFractionDigits:0})}
var cv=document.getElementById("cv"),ctx=cv?cv.getContext("2d"):null;
function clear(){ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle="#fbfaff";ctx.fillRect(0,0,cv.width,cv.height);ctx.font="15px sans-serif";ctx.fillStyle="#2b2622"}
function line(x1,y1,x2,y2,c,w){ctx.strokeStyle=c||"#2b2622";ctx.lineWidth=w||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function circ(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
function txt(s,x,y,c,align,size){ctx.fillStyle=c||"#2b2622";ctx.textAlign=align||"left";ctx.font="bold "+(size||15)+"px sans-serif";ctx.fillText(s,x,y);ctx.textAlign="left"}
function rect(x,y,w,h,fill,stroke){if(fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h)}}
function bars(data,maxv,unit){ // data: [[label,value,color],...]
 clear();var W=cv.width,H=cv.height,bw=Math.min(110,(W-120)/data.length-24),base=H-52,top=44;
 line(56,base,W-24,base,"#7c6aa8",2);
 data.forEach(function(d,i){var h=Math.max(2,(H-top-52)*Math.min(1,Math.abs(d[1])/(maxv||1)));var x=76+i*((W-120)/data.length);
  rect(x,base-h,bw,h,d[2]||"#7c3aed");txt(fmt(d[1],2)+(unit||""),x+bw/2,base-h-8,"#5b21b6","center",14);txt(d[0],x+bw/2,base+24,"#2b2622","center",14)});
}
function plot(series,ymin,ymax,ylabel){ // series: [[points,color,label],...] points=[y,...]
 clear();var W=cv.width,H=cv.height,L=64,Rr=W-24,T=34,B=H-44;
 line(L,T,L,B,"#7c6aa8",2);line(L,B,Rr,B,"#7c6aa8",2);
 txt(fmt(ymax,1),L-8,T+5,"#6f6259","right",13);txt(fmt(ymin,1),L-8,B,"#6f6259","right",13);
 if(ylabel)txt(ylabel,L,T-12,"#6f6259","left",13);
 series.forEach(function(s,si){var pts=s[0];ctx.strokeStyle=s[1];ctx.lineWidth=2.5;ctx.beginPath();
  pts.forEach(function(p,i){var x=L+(Rr-L)*i/(pts.length-1),y=B-(B-T)*(p-ymin)/(ymax-ymin);y=Math.max(T-6,Math.min(B+6,y));i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
  ctx.stroke();if(s[2])txt(s[2],L+8+si*170,T+16,s[1],"left",14)});
}
function metrics(list){document.getElementById("out").innerHTML=list.map(function(m){
 return '<div class="metric"><b>'+m[1]+'</b><span>'+m[0]+'</span></div>'}).join("")}
function verdict(t,cls){var e=document.getElementById("verdict");e.textContent=t;e.className="verdict "+(cls||"")}
function seeded(seed){var s=seed;return function(){s=(s*1103515245+12345)%2147483648;return s/2147483648}}
document.addEventListener("DOMContentLoaded",function(){
 document.querySelectorAll("input[type=range]").forEach(function(e){
  var o=document.getElementById(e.id+"-val");
  function show(){if(o)o.textContent=e.value+(e.dataset.unit||"")}
  e.addEventListener("input",function(){show();if(window.update)update()});show()});
 document.querySelectorAll("select").forEach(function(e){e.addEventListener("change",function(){if(window.update)update()})});
 var cb=document.getElementById("copyprompt");
 if(cb)cb.addEventListener("click",function(){var t=document.getElementById("prompttext").textContent;
  function done(){cb.textContent="已複製 ✓";setTimeout(function(){cb.textContent="複製 Prompt"},1600)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,done);
  else{var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}});
 if(window.update)update();
});

/* Per-lab real view counter (GoatCounter public counts; 404 body = 0 views) */
document.addEventListener("DOMContentLoaded",function(){
 var nav=document.querySelector("header.top .wrap"); if(!nav||document.getElementById("labVisits"))return;
 var pill=document.createElement("span"); pill.id="labVisits";
 pill.textContent="👁️ 真實瀏覽 … 次"; pill.title="本頁 GoatCounter 真實瀏覽次數";
 pill.style.cssText="margin-left:auto;padding:.3rem .75rem;border-radius:999px;font-size:.85rem;font-weight:700;white-space:nowrap;background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.35)";
 nav.appendChild(pill);
 fetch("https://cavedu.goatcounter.com/counter/"+encodeURIComponent(location.pathname+location.search)+".json")
  .then(function(r){return r.json()})
  .then(function(d){var n=Number(String(d.count||"").replace(/[^0-9]/g,""));
   if(Number.isFinite(n))pill.textContent="👁️ 真實瀏覽 "+n.toLocaleString()+" 次";else pill.style.display="none"})
  .catch(function(){pill.style.display="none"});
});

/* ===== Music 大彩蛋 B「合唱團 20 年」：探索 10 個不同 lab 解鎖（比照 STEAM）=====
   共用載入點：本檔由 index + 14 個 labs 共同載入，只注入這一處。
   音訊走 audio.js 的 masterOut()（主音量 -> limiter -> 輸出），
   並 registerStop 註冊停止函式：緊急停止／切頁（visibilitychange、pagehide）都會停聲。 */
(function(){
 "use strict";
 var LABS=["synthesizer","drum-machine","chords-scales","ai-composition","spatial-audio",
  "fourier-harmonics","consonance-fifth","tension-resolution","earworm-melody","shepard-tone",
  "missing-fundamental","voice-changer","spectrogram","air-instrument"];
 var VISITED_KEY="cavedu-music-visited-labs";
 var UNLOCKED_KEY="cavedu-music-choir-egg-unlocked";
 var GOAL=10;
 /* SATB 四聲部和聲進行 I - vi - IV - V - I（C 大調），notes 順序 S/A/T/B，MIDI 音高 */
 var VOICES=[
  {key:"S",label:"Soprano 女高音",pan:-0.35,level:0.16,color:"#db2777"},
  {key:"A",label:"Alto 女低音",pan:-0.12,level:0.13,color:"#7c3aed"},
  {key:"T",label:"Tenor 男高音",pan:0.12,level:0.13,color:"#2563eb"},
  {key:"B",label:"Bass 男低音",pan:0.35,level:0.15,color:"#059669"}];
 var CHORDS=[
  {name:"I · C 大調",dur:1.5,notes:[64,60,55,48]},
  {name:"vi · A 小調",dur:1.5,notes:[60,57,52,45]},
  {name:"IV · F 大調",dur:1.5,notes:[65,57,48,41]},
  {name:"V · G 大調",dur:1.5,notes:[67,59,50,43]},
  {name:"I · C 大調",dur:2.6,notes:[72,64,55,48]}];
 var NOTE_NAMES=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
 function noteLabel(m){return NOTE_NAMES[((m%12)+12)%12]+(Math.floor(m/12)-1)}
 function loadVisited(){
  try{var a=JSON.parse(localStorage.getItem(VISITED_KEY)||"[]");
   return Array.isArray(a)?a.filter(function(id){return LABS.indexOf(id)>=0}):[]}
  catch(e){return[]}}
 function saveVisited(a){try{localStorage.setItem(VISITED_KEY,JSON.stringify(a))}catch(e){}}
 function isUnlocked(){try{return localStorage.getItem(UNLOCKED_KEY)==="1"}catch(e){return false}}
 function markUnlocked(){try{localStorage.setItem(UNLOCKED_KEY,"1")}catch(e){}}
 function currentLab(){
  var m=location.pathname.match(/\/labs\/([a-z0-9-]+)\.html$/i);
  return (m&&LABS.indexOf(m[1])>=0)?m[1]:null}

 /* ---- 合唱合成 ---- */
 var choirNodes=[],choirTimers=[],choirGain=null,choirPlaying=false;
 function clearChoirTimers(){choirTimers.forEach(clearTimeout);choirTimers=[]}
 function setVoiceUI(chordIdx){
  VOICES.forEach(function(v,i){
   var row=document.getElementById("choirVoice-"+v.key);
   if(!row)return;
   var note=row.querySelector(".choir-note");
   if(chordIdx>=0){row.classList.add("singing");if(note)note.textContent=noteLabel(CHORDS[chordIdx].notes[i])}
   else{row.classList.remove("singing");if(note)note.textContent="—"}});
  var label=document.getElementById("choirChord");
  if(label)label.textContent=chordIdx>=0?("和弦進行："+CHORDS[chordIdx].name):"和弦進行：I – vi – IV – V – I";
  document.querySelectorAll(".choir-dot").forEach(function(d,i){
   d.classList.toggle("on",i===chordIdx)});}
 function stopChoir(){
  clearChoirTimers();
  var nodes=choirNodes;choirNodes=[];
  if(choirGain&&typeof ac==="function"){
   try{var t=ac().currentTime;
    choirGain.gain.cancelScheduledValues(t);
    choirGain.gain.setTargetAtTime(0.0001,t,0.03)}catch(e){}}
  nodes.forEach(function(o){try{o.stop(ac().currentTime+0.12)}catch(e){}});
  choirGain=null;choirPlaying=false;setVoiceUI(-1);
  var btn=document.getElementById("choirPlayBtn");
  if(btn){btn.textContent="▶ 播放四聲部合唱";btn.setAttribute("aria-pressed","false")}}
 function impulse(a,seconds,decay){
  var len=Math.floor(a.sampleRate*seconds),buf=a.createBuffer(2,len,a.sampleRate);
  for(var ch=0;ch<2;ch++){var d=buf.getChannelData(ch);
   for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay)}
  return buf}
 function playChoir(){
  if(choirPlaying){stopChoir();return}
  if(typeof ac!=="function"||typeof masterOut!=="function")return;
  if(typeof AudioStopped!=="undefined"&&AudioStopped)return; /* 緊急停止後等下一次使用者手勢 */
  var a=ac(); /* audio.js：建立/喚醒 context，主音量 -> limiter */
  stopChoir();
  choirPlaying=true;
  var btn=document.getElementById("choirPlayBtn");
  if(btn){btn.textContent="⏹ 停止合唱";btn.setAttribute("aria-pressed","true")}
  /* 合唱總線：choirGain -> 低通 -> masterOut（主音量+limiter）；殘響並聯送入同一總線 */
  choirGain=a.createGain();choirGain.gain.value=0.6;
  var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2200;lp.Q.value=0.4;
  choirGain.connect(lp);lp.connect(masterOut());
  var wet=a.createGain();wet.gain.value=0.16;
  var verb=a.createConvolver();verb.buffer=impulse(a,1.9,2.6);
  choirGain.connect(verb);verb.connect(wet);wet.connect(lp);
  var t0=a.currentTime+0.06,at=t0;
  CHORDS.forEach(function(chord,ci){
   var start=at,dur=chord.dur;
   chord.notes.forEach(function(midi,vi){
    var v=VOICES[vi],freq=(typeof midiHz==="function")?midiHz(midi):440*Math.pow(2,(midi-69)/12);
    var vg=a.createGain();vg.gain.setValueAtTime(0.0001,start);
    vg.gain.exponentialRampToValueAtTime(v.level,start+0.18);
    vg.gain.setValueAtTime(v.level,start+Math.max(0.2,dur-0.35));
    vg.gain.exponentialRampToValueAtTime(0.0001,start+dur);
    var dest=vg;
    if(a.createStereoPanner){var p=a.createStereoPanner();p.pan.value=v.pan;vg.connect(p);dest=p}
    dest.connect(choirGain);
    /* 人聲感：基頻 + 微失諧合唱層 + 2/3 倍泛音，顫音延遲進來 */
    var lfo=a.createOscillator();lfo.frequency.value=5.1+vi*0.23;
    var lfoGain=a.createGain();lfoGain.gain.setValueAtTime(0,start);
    lfoGain.gain.linearRampToValueAtTime(3.5,start+Math.min(0.7,dur));
    lfo.connect(lfoGain);lfo.start(start);lfo.stop(start+dur+0.05);choirNodes.push(lfo);
    [[1,0.55,0],[1,0.22,5],[2,0.18,0],[3,0.06,0]].forEach(function(part){
     var o=a.createOscillator();o.type="sine";
     o.frequency.value=freq*part[0];o.detune.value=part[2];
     if(part[0]===1)lfoGain.connect(o.detune);
     var og=a.createGain();og.gain.value=part[1];
     o.connect(og);og.connect(vg);o.start(start);o.stop(start+dur+0.05);
     choirNodes.push(o)});});
   choirTimers.push(setTimeout(function(){if(choirPlaying)setVoiceUI(ci)},
    Math.max(0,(start-a.currentTime)*1000)));
   at+=dur-0.06; /* 樂句間輕微重疊，像換氣接唱 */});
  choirTimers.push(setTimeout(function(){stopChoir()},
   Math.max(0,(at+0.1-a.currentTime)*1000)));}
 /* registerStop 在 audio.js（本檔之後載入）定義，延到 init() 才註冊；事件監聽先掛上雙保險 */
 document.addEventListener("cavedu-audio-stop",function(){stopChoir()});

 /* ---- 彈窗 ---- */
 function injectStyle(){
  if(document.getElementById("choirEggStyle"))return;
  var s=document.createElement("style");s.id="choirEggStyle";
  s.textContent=
   ".choir-overlay{position:fixed;inset:0;z-index:999;background:rgba(30,16,51,.62);display:none;align-items:center;justify-content:center;padding:18px}"+
   ".choir-overlay.open{display:flex}"+
   ".choir-modal{position:relative;background:#fffdf9;color:#1e1033;max-width:560px;width:100%;max-height:92vh;overflow:auto;border-radius:20px;padding:28px 28px 24px;box-shadow:0 24px 60px rgba(0,0,0,.35);border:2px solid #d8c8f5}"+
   ".choir-close{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;border:1.5px solid #d8c8f5;background:#f1eafd;color:#5b21b6;font-size:1.05rem;font-weight:900;cursor:pointer}"+
   ".choir-kicker{display:inline-block;background:#7c3aed;color:#fff;font-weight:800;font-size:.82rem;padding:4px 12px;border-radius:999px}"+
   ".choir-modal h2{border:0;padding:0;margin:.55em 0 .35em;font-size:1.7rem}"+
   ".choir-story{margin:.4em 0;line-height:1.75}"+
   ".choir-voices{display:grid;gap:8px;margin:16px 0 10px}"+
   ".choir-voice{display:flex;align-items:center;gap:10px;background:#f6f0ff;border:1.5px solid #e2d4fb;border-radius:12px;padding:8px 14px;font-weight:800;transition:background .2s,transform .2s}"+
   ".choir-voice .choir-key{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;color:#fff;font-weight:900;flex:none}"+
   ".choir-voice .choir-note{margin-left:auto;font-variant-numeric:tabular-nums;background:#fff;border:1.5px solid #d8c8f5;border-radius:999px;padding:2px 12px;min-width:64px;text-align:center}"+
   ".choir-voice.singing{background:#ede4ff;transform:translateX(4px)}"+
   ".choir-chord{font-weight:800;color:#5b21b6;margin:6px 0 2px}"+
   ".choir-dots{display:flex;gap:7px;margin:8px 0 4px}"+
   ".choir-dot{width:11px;height:11px;border-radius:50%;background:#ddd0fb}"+
   ".choir-dot.on{background:#db2777}"+
   ".choir-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}"+
   ".choir-play{background:linear-gradient(180deg,#7c3aed,#6d28d9);color:#fff;border:0;border-radius:999px;padding:11px 22px;font:inherit;font-weight:900;cursor:pointer}"+
   ".choir-dismiss{background:#f1eafd;color:#5b21b6;border:1.5px solid #d8c8f5;border-radius:999px;padding:11px 22px;font:inherit;font-weight:800;cursor:pointer}"+
   ".choir-foot{margin-top:14px;font-size:.85rem;color:#5b5170}";
  document.head.appendChild(s)}
 var lastFocus=null;
 function closeModal(){
  var o=document.getElementById("choirEggModal");
  if(o)o.classList.remove("open");
  stopChoir();
  if(lastFocus&&lastFocus.focus)lastFocus.focus()}
 function showModal(){
  injectStyle();
  var overlay=document.getElementById("choirEggModal");
  if(!overlay){
   overlay=document.createElement("div");
   overlay.id="choirEggModal";overlay.className="choir-overlay";
   overlay.innerHTML=
    '<div class="choir-modal" role="dialog" aria-modal="true" aria-labelledby="choirTitle">'+
    '<button type="button" class="choir-close" id="choirCloseBtn" aria-label="關閉">✕</button>'+
    '<div class="choir-kicker">🏆 探索 10 個實驗室解鎖・Music 隱藏大彩蛋</div>'+
    '<h2 id="choirTitle">🎶 合唱團 20 年</h2>'+
    '<p class="choir-story">恭喜你探索了 10 個音樂實驗室。這一小段四聲部，送給還在聽的你。</p>'+
    '<p class="choir-story">阿吉唱了 20 幾年合唱團。孩子出生後，唱的時間少了；但只要四個聲部一起響起來，那種大家一起呼吸的感覺，還是會回來。</p>'+
    '<p class="choir-story">2026 年 12 月 19 日，他在國家音樂廳演出。有些喜歡，不會因為忙就消失，只是換了一個節奏，繼續唱下去。</p>'+
    '<div class="choir-voices">'+
    VOICES.map(function(v){
     return '<div class="choir-voice" id="choirVoice-'+v.key+'">'+
      '<span class="choir-key" style="background:'+v.color+'">'+v.key+'</span>'+
      '<span>'+v.label+'</span><span class="choir-note">—</span></div>'}).join("")+
    '</div>'+
    '<div class="choir-chord" id="choirChord">和弦進行：I – vi – IV – V – I</div>'+
    '<div class="choir-dots" aria-hidden="true">'+
    CHORDS.map(function(){return '<span class="choir-dot"></span>'}).join("")+'</div>'+
    '<div class="choir-actions">'+
    '<button type="button" class="choir-play" id="choirPlayBtn" aria-pressed="false">▶ 播放四聲部合唱</button>'+
    '<button type="button" class="choir-dismiss" id="choirDismissBtn">關閉</button></div>'+
    '<div class="choir-foot">S／A／T／B 四聲部由 WebAudio 即時合成（非真人錄音），走全站主音量與 limiter；切換頁面會自動停聲。</div>'+
    '</div>';
   document.body.appendChild(overlay);
   overlay.querySelector("#choirCloseBtn").addEventListener("click",closeModal);
   overlay.querySelector("#choirDismissBtn").addEventListener("click",closeModal);
   overlay.querySelector("#choirPlayBtn").addEventListener("click",playChoir);
   overlay.addEventListener("click",function(e){if(e.target===overlay)closeModal()});
   document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&overlay.classList.contains("open"))closeModal()});}
  lastFocus=document.activeElement;
  overlay.classList.add("open");
  var play=document.getElementById("choirPlayBtn");
  if(play)play.focus()}

 /* ---- 探索記錄 + 進度 pill + 解鎖 ---- */
 function init(){
  if(typeof registerStop==="function")registerStop(function(){stopChoir()});
  var visited=loadVisited(),lab=currentLab();
  if(lab&&visited.indexOf(lab)<0){visited.push(lab);saveVisited(visited)}
  var nav=document.querySelector("header.top .wrap");
  if(nav&&!document.getElementById("choirEggPill")){
   var pill=document.createElement("button");
   pill.type="button";pill.id="choirEggPill";
   pill.style.cssText="margin-left:auto;padding:.3rem .75rem;border-radius:999px;font-size:.85rem;font-weight:700;white-space:nowrap;background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.35);cursor:pointer;font-family:inherit";
   if(visited.length>=GOAL){
    pill.textContent="🏆 合唱團 20 年";
    pill.title="已探索 10+ 個實驗室！點我重看「合唱團 20 年」大彩蛋";
    pill.addEventListener("click",showModal);
   }else{
    pill.textContent="🧭 探索 "+visited.length+"/"+GOAL;
    pill.title="再玩 "+(GOAL-visited.length)+" 個不同實驗室，解鎖 Music 隱藏大彩蛋";
    pill.addEventListener("click",function(){
     pill.textContent="🧭 探索 "+visited.length+"/"+GOAL+"・還差 "+(GOAL-visited.length)+" 個"});
   }
   nav.appendChild(pill)}
  if(new URLSearchParams(location.search).get("egg")==="1"){setTimeout(showModal,300)}
  else if(visited.length>=GOAL&&!isUnlocked()){
   markUnlocked(); /* 先記錄已解鎖，之後不重複自動彈窗（pill 仍可手動重看） */
   setTimeout(showModal,900)}}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
 else init();
})();
