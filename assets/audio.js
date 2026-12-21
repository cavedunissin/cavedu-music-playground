var ACtx=null;
function ac(){if(!ACtx)ACtx=new (window.AudioContext||window.webkitAudioContext)();if(ACtx.state==="suspended")ACtx.resume();return ACtx}
function tone(freq,dur,type,vol,when,dest,slideTo){var a=ac(),t=when||a.currentTime,o=a.createOscillator(),g=a.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.2,t+0.015);
 g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 o.connect(g);g.connect(dest||a.destination);o.start(t);o.stop(t+dur+0.05);return o}
function noiseHit(dur,vol,when,filterFreq,type,dest){var a=ac(),t=when||a.currentTime,len=a.sampleRate*dur,
 buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
 var src=a.createBufferSource();src.buffer=buf;
 var f=a.createBiquadFilter();f.type=type||"highpass";f.frequency.value=filterFreq||6000;
 var g=a.createGain();g.gain.setValueAtTime(vol||0.2,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 src.connect(f);f.connect(g);g.connect(dest||a.destination);src.start(t);src.stop(t+dur+0.02)}
function midiHz(m){return 440*Math.pow(2,(m-69)/12)}
var NOTE_NAMES=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
function noteName(m){return NOTE_NAMES[((m%12)+12)%12]+(Math.floor(m/12)-1)}
