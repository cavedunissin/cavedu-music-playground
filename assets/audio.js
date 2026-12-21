/* CAVEDU Music Playground shared audio: master volume -> limiter -> destination.
   Emergency stop + stop-on-hide: registered stop functions run, context suspends,
   and scheduled tones stay blocked until the next user gesture (click/key). */
var ACtx=null,MasterGain=null,AudioStopped=false,StopFns=[];
function masterOut(){ac();return MasterGain}
function ac(){
 if(!ACtx){
  ACtx=new (window.AudioContext||window.webkitAudioContext)();
  var limiter=ACtx.createDynamicsCompressor();
  limiter.threshold.value=-6;limiter.knee.value=0;limiter.ratio.value=20;
  limiter.attack.value=0.003;limiter.release.value=0.25;
  limiter.connect(ACtx.destination);
  MasterGain=ACtx.createGain();
  var saved=parseFloat(localStorage.getItem("cavedu-music-vol"));
  MasterGain.gain.value=isFinite(saved)?Math.min(1,Math.max(0,saved)):0.7;
  MasterGain.connect(limiter);
 }
 if(ACtx.state==="suspended"&&!AudioStopped)ACtx.resume();
 return ACtx}
function registerStop(fn){StopFns.push(fn)}
function emergencyStop(reason){
 AudioStopped=true;
 StopFns.slice().forEach(function(fn){try{fn(reason)}catch(e){}});
 document.dispatchEvent(new CustomEvent("cavedu-audio-stop",{detail:{reason:reason||"stop"}}));
 if(ACtx&&ACtx.state==="running")ACtx.suspend();
 var b=document.getElementById("audioStopBtn");
 if(b){b.textContent="⏹ 已停止";setTimeout(function(){b.textContent="⏹ 緊急停止"},1400)}}
["pointerdown","keydown"].forEach(function(ev){
 document.addEventListener(ev,function(){AudioStopped=false},true)});
document.addEventListener("visibilitychange",function(){
 if(document.hidden)emergencyStop("hide")});
window.addEventListener("pagehide",function(){emergencyStop("pagehide")});
document.addEventListener("DOMContentLoaded",function(){
 var nav=document.querySelector("header.top .wrap");
 if(!nav||document.getElementById("audioBar"))return;
 var bar=document.createElement("span");bar.id="audioBar";bar.className="audiobar";
 bar.innerHTML='<label for="masterVol">🔊 主音量</label>'+
  '<input type="range" id="masterVol" min="0" max="100" step="1" aria-label="全站主音量">'+
  '<button type="button" id="audioStopBtn" title="立刻停止所有聲音、麥克風與攝影機">⏹ 緊急停止</button>';
 nav.appendChild(bar);
 var slider=document.getElementById("masterVol");
 var saved=parseFloat(localStorage.getItem("cavedu-music-vol"));
 slider.value=Math.round((isFinite(saved)?saved:0.7)*100);
 slider.addEventListener("input",function(){
  var val=slider.value/100;
  localStorage.setItem("cavedu-music-vol",String(val));
  if(MasterGain)MasterGain.gain.setTargetAtTime(val,ACtx.currentTime,0.02)});
 document.getElementById("audioStopBtn").addEventListener("click",function(){
  emergencyStop("button")});
});
function tone(freq,dur,type,vol,when,dest,slideTo){
 if(AudioStopped)return null;
 var a=ac(),t=when||a.currentTime,o=a.createOscillator(),g=a.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.2,t+0.015);
 g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 o.connect(g);g.connect(dest||MasterGain);o.start(t);o.stop(t+dur+0.05);return o}
function noiseHit(dur,vol,when,filterFreq,type,dest){
 if(AudioStopped)return;
 var a=ac(),t=when||a.currentTime,len=a.sampleRate*dur,
 buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
 var src=a.createBufferSource();src.buffer=buf;
 var f=a.createBiquadFilter();f.type=type||"highpass";f.frequency.value=filterFreq||6000;
 var g=a.createGain();g.gain.setValueAtTime(vol||0.2,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 src.connect(f);f.connect(g);g.connect(dest||MasterGain);src.start(t);src.stop(t+dur+0.02)}
function midiHz(m){return 440*Math.pow(2,(m-69)/12)}
var NOTE_NAMES=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
function noteName(m){return NOTE_NAMES[((m%12)+12)%12]+(Math.floor(m/12)-1)}
function freqNote(f){if(!f||f<=0)return"—";var m=Math.round(69+12*Math.log2(f/440));
 return noteName(m)+"（"+Math.round(f)+" Hz）"}
