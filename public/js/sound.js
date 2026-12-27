// 효과음: assets/audio/sfx 의 개별 파일을 한 번 읽어 두고 WebAudio 로 바로 재생합니다.
window.Sound=(()=>{
  const list=window.GAME_ASSETS.sfx||[],version=window.GAME_VERSION||'';
  const buffers={},last={},live=new Set();
  let ctx=null,master=null,muted=false,uiAt=-1,loading=false,raw={};
  // 같은 소리가 겹칠 때의 최소 간격(초). 적어 두지 않은 소리는 0.05초입니다.
  const GAP={hit_bone:.09,hit_armor:.09,hit_flesh:.09,hit_big:.12,castle_hit:.3,slash:.06,bow:.07,chop:.12,mine:.12,block:.16,die_bone:.08,die_human:.08,roar:.8,explosion:.09,cannon:.09,stun:.3,heal:.2,holy:.3,meow:.35,screech:.3,bark:.15,wood:.15,coal:.15,laugh:1,laser:.4,laser_charge:.6};
  // 전투가 붐벼도 중요한 소리가 묻히지 않도록 한 번에 나는 전투음 수를 제한합니다.
  const LIMIT=14;
  // 파일은 첫 화면이 뜬 뒤에 받아 두고, 첫 터치 때 풀어서 씁니다.
  function fetchAll(){if(loading)return;loading=true;for(const name of list)fetch('assets/audio/sfx/'+name+'.mp3'+(version?'?v='+version:'')).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b){raw[name]=b;decode(name);}}).catch(()=>{});}
  function decode(name){
    if(!ctx||!raw[name])return;const data=raw[name];delete raw[name];
    const done=buffer=>{const d=buffer.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.004)i++;buffers[name]={buffer,offset:Math.max(0,i/buffer.sampleRate-.001)};};
    const p=ctx.decodeAudioData(data,done,()=>{});if(p&&p.catch)p.catch(()=>{});
  }
  function unlock(){
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();
      master=ctx.createGain();master.gain.value=muted?0:.8;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=5;comp.attack.value=.003;comp.release.value=.16;master.connect(comp);comp.connect(ctx.destination);
      const b=ctx.createBufferSource();b.buffer=ctx.createBuffer(1,1,22050);b.connect(ctx.destination);b.start(0);
      fetchAll();for(const name of Object.keys(raw))decode(name);
    }
    if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});
  }
  // opt: vol 크기, pan 좌우(-1~1), rate 빠르기, vary 음높이 흔들림, battle 전투음 여부, delay 지연(초)
  function play(name,opt={}){
    if(muted||!ctx||ctx.state!=='running')return false;const item=buffers[name];if(!item)return false;
    const now=ctx.currentTime;if(now-(last[name]??-9)<(GAP[name]??.05))return false;
    if(opt.battle&&live.size>=LIMIT)return false;last[name]=now;
    const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=item.buffer;src.playbackRate.value=(opt.rate||1)*(1+(Math.random()*2-1)*(opt.vary??0));gain.gain.value=opt.vol??1;src.connect(gain);
    let out=gain;if(opt.pan&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,opt.pan));gain.connect(p);out=p;}out.connect(master);
    src.start(now+(opt.delay||0),item.offset);if(opt.battle){live.add(src);src.onended=()=>live.delete(src);}
    return true;
  }
  function ui(name,vol){uiAt=performance.now();return play(name,{vol});}
  function setMuted(v){if(muted===v)return;muted=v;if(master)master.gain.setTargetAtTime(v?0:.8,ctx.currentTime,.01);}
  for(const type of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(type,unlock,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{});});
  // 버튼을 누르면 기본 딸깍 소리. 그 버튼이 고유한 소리를 냈다면 겹치지 않게 뺍니다.
  document.addEventListener('click',e=>{const b=e.target.closest?.('button,label.check,input');if(!b||b.disabled)return;const t=performance.now();setTimeout(()=>{if(uiAt<t-1)play('click');},0);},true);
  window.addEventListener('load',()=>setTimeout(fetchAll,600));
  return {play,ui,unlock,setMuted,get ready(){return Object.keys(buffers).length;},get state(){return ctx?.state;}};
})();
