import './style.css';

// Starter translation set. Add verified translations to reach the reference's 117 languages.
const LANGUAGES = [
['English','I love you'],['Nepali','म तिमीलाई माया गर्छु'],['Hindi','मैं तुमसे प्यार करता हूँ'],
['Spanish','Te amo'],['French','Je t’aime'],['German','Ich liebe dich'],['Italian','Ti amo'],
['Portuguese','Eu te amo'],['Dutch','Ik hou van jou'],['Afrikaans','Ek het jou lief'],
['Albanian','Të dua'],['Arabic','أحبك'],['Armenian','Ես քեզ սիրում եմ'],['Azerbaijani','Mən səni sevirəm'],
['Basque','Maite zaitut'],['Bengali','আমি তোমাকে ভালোবাসি'],['Burmese','မင်းကိုချစ်တယ်'],
['Bulgarian','Обичам те'],['Catalan','T’estimo'],['Chinese (Mandarin)','我爱你'],
['Croatian','Volim te'],['Czech','Miluji tě'],['Danish','Jeg elsker dig'],['Estonian','Ma armastan sind'],
['Filipino','Mahal kita'],['Finnish','Rakastan sinua'],['Georgian','მიყვარხარ'],['Greek','Σ’ αγαπώ'],
['Gujarati','હું તને પ્રેમ કરું છું'],['Hebrew','אני אוהב אותך'],['Hungarian','Szeretlek'],
['Icelandic','Ég elska þig'],['Indonesian','Aku cinta kamu'],['Irish','Tá grá agam duit'],
['Japanese','愛してる'],['Javanese','Aku tresna karo kowe'],['Kannada','ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ'],
['Korean','사랑해'],['Lao','ຂ້ອຍຮັກເຈົ້າ'],['Latvian','Es tevi mīlu'],
['Lithuanian','Aš tave myliu'],['Macedonian','Те сакам'],['Malay','Saya cintakan awak'],
['Malayalam','ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു'],['Marathi','माझं तुझ्यावर प्रेम आहे'],['Mongolian','Би чамд хайртай'],
['Norwegian','Jeg elsker deg'],['Pashto','زه تا سره مینه لرم'],['Persian','دوستت دارم'],
['Polish','Kocham cię'],['Romanian','Te iubesc'],['Russian','Я тебя люблю'],
['Serbian','Волим те'],['Sinhala','මම ඔයාට ආදරෙයි'],['Slovak','Ľúbim ťa'],
['Slovenian','Ljubim te'],['Swahili','Nakupenda'],['Swedish','Jag älskar dig'],
['Tamil','நான் உன்னை காதலிக்கிறேன்'],['Telugu','నేను నిన్ను ప్రేమిస్తున్నాను'],['Thai','ฉันรักคุณ'],
['Turkish','Seni seviyorum'],['Ukrainian','Я тебе кохаю'],['Urdu','مجھے تم سے محبت ہے'],
['Uzbek','Men seni sevaman'],['Vietnamese','Anh yêu em'],['Welsh','Rwy’n dy garu di'],
['Yiddish','איך האָב דיך ליב'],['Zulu','Ngiyakuthanda']
];

const root = document.querySelector('#root');
root.innerHTML = `
<main class="app">
 <header class="top"><div class="dots"><i></i><i></i><i></i></div><div class="brand">Language_of_Love <span>— a little love, everywhere</span></div><div class="live"><b></b> LIVE</div></header>
 <section class="stats"><div><small>love notes</small><strong>22,186</strong><span> tiny messages</span></div><div><small>languages</small><strong>117</strong><span> around the world</span></div></section>
 <section class="art">
  <canvas id="wordFlower" aria-label="A flower made entirely of I love you phrases in different languages"></canvas>
  <div class="tag"><i></i><span id="lang">English</span><em id="phrase">I love you</em></div>
  <div class="tip">MOVE TO ROTATE · TAP TO BLOOM</div>
  <div class="artfoot"><span>✳ EVERY PETAL IS A LOVE NOTE</span><span>22,186 WORDS · ONE FEELING</span></div>
 </section>
 <section class="caption"><div class="eyebrow">TO SAY IT, IN EVERY WAY</div><h1>I wrote “I love you”<br>22,186 times<span>.</span><br><small>In 117 languages. For you.</small></h1><p>Thousands of little love notes, growing into one flower.</p><button id="bloom">Make it bloom <b>↗</b></button></section>
 <footer><div class="legend"><span><i class="a"></i> bud</span><span><i class="b"></i> stem</span><span><i class="c"></i> bloom</span><span><i class="d"></i> love note</span></div><span id="timer">00:00</span></footer>
</main>`;

const canvas = document.querySelector('#wordFlower');
const ctx = canvas.getContext('2d');
let W=0,H=0,dpr=1, rot=0, targetRot=0, bloom=1, targetBloom=1, start=performance.now();
let words=[];
const TOTAL=22186;
const rand=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};

// Points lie on a shallow 3D rose-like bowl. Each point is rendered as an actual translation.
function buildFlower(){
 words=[];
 for(let i=0;i<TOTAL;i++){
  const u=(i+.5)/TOTAL;
  const angle=i*2.399963229728653;
  const radial=Math.sqrt(u);
  const petalWave=Math.cos(angle*7);
  const edge=1+0.22*Math.pow(Math.max(0,petalWave),2);
  const r=radial*edge;
  const x=Math.cos(angle)*r;
  const z=Math.sin(angle)*r;
  const y=-0.30 + 0.48*r*r + 0.13*Math.sin(angle*7)*r + (rand(i)-.5)*.045;
  const li=i%LANGUAGES.length;
  words.push({x,y,z,angle,phrase:LANGUAGES[li][1],lang:LANGUAGES[li][0],seed:rand(i+88),li});
 }
}
buildFlower();

function resize(){
 const rect=canvas.getBoundingClientRect(); dpr=Math.min(window.devicePixelRatio||1,2);
 W=rect.width;H=rect.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
}
new ResizeObserver(resize).observe(canvas); resize();

function draw(now){
 requestAnimationFrame(draw);
 const elapsed=(now-start)/1000;
 rot+=(targetRot-rot)*.045;
 bloom+=(targetBloom-bloom)*.035;
 ctx.clearRect(0,0,W,H);
 const bg=ctx.createRadialGradient(W*.5,H*.56,10,W*.5,H*.56,Math.max(W,H)*.62);
 bg.addColorStop(0,'#160b13');bg.addColorStop(.58,'#0b070c');bg.addColorStop(1,'#080509');
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 const scale=Math.min(W*.47,H*.72)*bloom;
 const cos=Math.cos(rot),sin=Math.sin(rot);
 const projected=[];
 for(const p of words){
  // Gentle 3D yaw + pitch; depth affects perspective and layering.
  const x=p.x*cos-p.z*sin;
  const z=p.x*sin+p.z*cos;
  const pitch=-.24;
  const yy=p.y*Math.cos(pitch)-z*Math.sin(pitch);
  const zz=p.y*Math.sin(pitch)+z*Math.cos(pitch);
  const perspective=1/(1+zz*.16);
  const px=W*.5+x*scale*perspective;
  const py=H*.56+yy*scale*.77*perspective;
  projected.push({p,px,py,depth:zz,sz:perspective});
 }
 projected.sort((a,b)=>a.depth-b.depth);
 for(const q of projected){
  const {p,px,py,depth,sz}=q;
  if(px<-30||px>W+30||py<-20||py>H+20)continue;
  const alpha=Math.max(.20,Math.min(.96,.66-depth*.055));
  const hue= p.seed>.84 ? '#ffd0dd' : p.seed>.48 ? '#e99ab3' : '#c96f91';
  const fontSize=Math.max(3.1,Math.min(7.8,(W<500?4.5:5.6)*sz));
  ctx.save();ctx.translate(px,py);ctx.rotate(p.angle*.08+rot*.08);
  ctx.globalAlpha=alpha;ctx.fillStyle=hue;
  ctx.font=`500 ${fontSize}px "DM Mono", monospace`;
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(p.phrase,0,0);
  ctx.restore();
 }
 // soft luminous center
 const glow=ctx.createRadialGradient(W*.5,H*.56,0,W*.5,H*.56,scale*.18);
 glow.addColorStop(0,'#f7b1c7aa');glow.addColorStop(1,'#f7b1c700');
 ctx.fillStyle=glow;ctx.fillRect(W*.32,H*.35,W*.36,H*.38);
 document.querySelector('#timer').textContent=`${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(Math.floor(elapsed%60)).padStart(2,'0')}`;
 if(Math.floor(elapsed*2)%8===0){
  const idx=Math.floor(elapsed/4)%LANGUAGES.length;
  document.querySelector('#lang').textContent=LANGUAGES[idx][0];
  document.querySelector('#phrase').textContent=LANGUAGES[idx][1];
 }
}
requestAnimationFrame(draw);

canvas.addEventListener('pointermove',e=>{
 const r=canvas.getBoundingClientRect();targetRot=((e.clientX-r.left)/r.width-.5)*.9;
});
canvas.addEventListener('pointerleave',()=>targetRot=0);
function bloomAction(){targetBloom=targetBloom>1.02?.88:1.12;}
canvas.addEventListener('click',bloomAction);
document.querySelector('#bloom').addEventListener('click',bloomAction);
