(() => {
  const root = document.getElementById('undead-game-v3');
  const q = s => root.querySelector(s);
  const canvas = q('#battleCanvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
const RARE={"hero": {"name": "스켈레톤영웅", "tier": "epic", "hp": 350, "d": 50, "a": 0.75, "v": 65, "r": 30, "cost": [300, 300], "description": "전장에서의 승리를 이끌어왔던 그가 이곳에 합류하게 되었다.", "def": 5}, "darkKnight": {"name": "다크나이트", "tier": "epic", "hp": 700, "d": 25, "a": 1.5, "v": 35, "r": 120, "cost": [250, 650], "description": "전장을 이끄는 믿음직한 다크나이트.", "def": 15}, "cat": {"name": "고양이", "tier": "legendary", "hp": 250, "d": 200, "a": 1, "v": 58, "r": 15, "cost": [100, 100], "description": "귀여운 고양이 등장!", "def": 2}, "boneDragon": {"name": "본드래곤", "tier": "epic", "hp": 900, "d": 150, "a": 3, "v": 12, "r": 45, "cost": [800, 800], "description": "죽었던 드래곤이 흑마법으로 부활하여 생성된 본드래곤. 시체여도 드래곤. 매우 강한 맷집과 위력을 지니고 있다.", "def": 25}, "ailey": {"name": "흑마법사 에일리", "tier": "legendary", "hp": 200, "d": 50, "a": 1, "v": 25, "r": 200, "cost": [275, 200], "description": "스켈레톤을 사랑하는 흑마법사 에일리는 인간들을 배신하기로 했다.", "def": 2}, "fallenFraham": {"name": "타락한 원정대장 프라함", "tier": "legendary", "hp": 700, "d": 90, "r": 45, "v": 12, "a": 1.8, "cost": [500, 300], "source": "knight", "def": 5, "description": "타락한 원정대장 프라함가 전투에 합류합니다."}, "fallenIsaac": {"name": "타락한 견습기사 아이작", "tier": "epic", "hp": 325, "d": 45, "r": 30, "v": 25, "a": 1.5, "cost": [350, 175], "source": "isaac", "def": 3, "description": "타락한 견습기사 아이작가 전투에 합류합니다."}, "fallenSeline": {"name": "타락한 마법사 셀리네", "tier": "legendary", "hp": 750, "d": 55, "r": 180, "v": 8, "a": 1.5, "cost": [750, 400], "source": "seline", "def": 0, "description": "타락한 마법사 셀리네가 전투에 합류합니다."}, "fallenPhil": {"name": "타락한 필", "tier": "legendary", "hp": 750, "d": 50, "r": 50, "v": 35, "a": 0.5, "cost": [1500, 1200], "source": "phil", "def": 0, "description": "타락한 필가 전투에 합류합니다."}, "toyHammer": {"name": "스켈레톤뿅망치", "tier": "legendary", "hp": 400, "d": 5, "r": 40, "v": 40, "a": 1.5, "cost": [150, 150], "def": 0, "description": "스켈레톤뿅망치가 전투에 합류합니다."}};
RARE.goblin={name:'도둑고블린',tier:'epic',hp:150,d:20,a:.5,v:60,r:20,def:3,cost:[200,150],description:'돈욕심이 많은 도둑고블린.'};
const NEW_UNITS={dog:{name:'스켈레톤견',hp:120,d:30,a:.75,v:50,r:25,def:0,cost:[75,0]},cerberus:{name:'스켈레톤삼두견',hp:360,d:30,a:.4,v:40,r:25,def:0,cost:[225,0]},javelin:{name:'스켈레톤투창병',hp:125,d:55,a:1.5,v:25,r:210,def:1,cost:[115,85]}};
NEW_UNITS.observer={name:'스켈레톤옵저버',hp:120,d:10,a:2,v:30,r:20,def:0,cost:[65,65]};
  RARE.fallenIsaac.v=35;RARE.fallenSeline.v=18;
  const MERCENARIES={"shane": {"name": "셰인", "hp": 1800, "d": 140, "a": 1.5, "r": 35, "v": 10, "cost": [500, 300], "def": 2}, "kon": {"name": "콘", "hp": 1200, "d": 80, "a": 0.8, "r": 190, "v": 10, "cost": [400, 250], "def": 0}, "parhan": {"name": "파르한", "hp": 4650, "d": 20, "a": 3, "r": 12, "v": 10, "cost": [600, 250], "def": 10}, "rifren": {"name": "리프렌", "hp": 1350, "d": 55, "a": 1.3, "r": 180, "v": 10, "cost": [400, 350], "def": 0}};
  Object.assign(RARE,{"fallen_shane": {"name": "타락한 셰인", "hp": 900.0, "d": 100, "a": 1.5, "r": 35, "v": 20, "cost": [500, 300], "def": 2, "tier": "epic", "source": "shane", "description": "타락한 셰인이 전투에 합류합니다."}, "fallen_kon": {"name": "타락한 콘", "hp": 600.0, "d": 80, "a": 1.8, "r": 190, "v": 20, "cost": [400, 250], "def": 0, "tier": "epic", "source": "kon", "description": "타락한 콘이 전투에 합류합니다."}, "fallen_parhan": {"name": "타락한 파르한", "hp": 1825.0, "d": 20, "a": 3, "r": 12, "v": 20, "cost": [600, 250], "def": 10, "tier": "epic", "source": "parhan", "description": "타락한 파르한이 전투에 합류합니다."}, "fallen_rifren": {"name": "타락한 리프렌", "hp": 675.0, "d": 55, "a": 2, "r": 130, "v": 20, "cost": [400, 350], "def": 0, "tier": "epic", "source": "rifren", "description": "타락한 리프렌이 전투에 합류합니다."}});
  Object.assign(NEW_UNITS,{"invisibleSkeleton": {"name": "투명스켈레톤", "hp": 220, "d": 25, "a": 1.2, "v": 35, "r": 25, "cost": [200, 180], "def": -5}, "cursedHand": {"name": "저주받은 손", "hp": 90, "d": 20, "a": 0.8, "v": 35, "r": 18, "cost": [0, 0], "summonOnly": true, "def": -5}, "fallen_humanAssassin": {"name": "타락한 휴먼어쌔신", "tier": "rare", "source": "humanAssassin", "cost": [200, 150], "hp": 150, "d": 40, "a": 0.9, "v": 58, "r": 35, "def": 0}, "fallen_balloon": {"name": "타락한 휴먼열기구병", "tier": "rare", "source": "balloon", "cost": [350, 250], "hp": 390, "d": 25, "a": 1.05, "v": 23, "r": 160, "def": 15}, "fallen_scout": {"name": "타락한 휴먼정찰병", "tier": "rare", "source": "scout", "cost": [65, 65], "hp": 80, "d": 0, "a": 1, "v": 40, "r": 0, "def": 1}});
Object.assign(NEW_UNITS,{"greatWarrior": {"name": "스켈레톤대전사", "tier": "rare", "hp": 250, "d": 70, "r": 50, "v": 25, "a": 1.5, "cost": [200, 50], "def": 4}, "captain": {"name": "스켈레톤선장", "tier": "rare", "hp": 180, "d": 80, "r": 155, "v": 33, "a": 3, "cost": [300, 100], "def": 2}, "shieldKnight": {"name": "스켈레톤방패기사", "tier": "rare", "hp": 400, "d": 0, "r": 30, "v": 9.8, "a": 1, "cost": [250, 150], "def": 10}, "fallen_grunt": {"name": "타락한 휴먼전사", "tier": "rare", "hp": 87.125, "d": 15, "r": 28, "v": 24, "a": 0.85, "cost": [100, 40], "source": "grunt", "def": 0}, "fallen_archer": {"name": "타락한 휴먼궁수", "tier": "rare", "hp": 69.0625, "d": 17.5, "r": 125, "v": 19, "a": 1.1, "cost": [90, 60], "source": "archer", "def": 0}, "fallen_heavy": {"name": "타락한 휴먼대검병", "tier": "rare", "hp": 104.55, "d": 37.5, "r": 32, "v": 12, "a": 1.4166666666666667, "cost": [140, 90], "source": "heavy", "def": 0}, "fallen_healer": {"name": "타락한 휴먼힐러", "tier": "rare", "hp": 65.34375, "d": 0, "r": 120, "v": 19.2, "a": 4.25, "cost": [150, 150], "source": "healer", "def": 0}, "fallen_cavalry": {"name": "타락한 휴먼기사", "tier": "rare", "hp": 174.25, "d": 45, "r": 35, "v": 36, "a": 0.85, "cost": [250, 150], "source": "cavalry", "def": 0}, "fallen_rifle": {"name": "타락한 휴먼소총수", "tier": "rare", "hp": 70, "d": 28, "r": 200, "v": 22, "a": 1.1, "cost": [150, 100], "source": "rifle", "def": 0}, "fallen_cannon": {"name": "타락한 휴먼대포병", "tier": "rare", "hp": 140, "d": 35, "r": 140, "v": 18, "a": 2, "cost": [200, 125], "source": "cannon", "def": 0}, "fallen_apprentice": {"name": "타락한 휴먼견습기사", "tier": "rare", "hp": 450, "d": 45, "r": 30, "v": 25, "a": 1.5, "cost": [300, 175], "source": "apprentice", "def": 3}});NEW_UNITS.javelin.tier='rare';
  Object.assign(RARE.toyHammer,{tier:'ex',hp:2000,a:.8,def:5,cost:[500,700]});
  Object.assign(RARE,{laserKai:{name:'레이저_改',tier:'ex',hp:550,d:100,a:.5,r:200,v:7,def:1,cost:[410,330],description:'8초 차징 후 강력한 레이저를 8초 동안 발사합니다. 차징 중 피격 시 취소됩니다.'},fallenRobin:{name:'타락한 로빈 훗',tier:'ex',source:'robin',hp:1750,d:100,a:1,r:200,v:50,def:3,cost:[1200,150],description:'숲의 파수꾼. 점프 사격과 후퇴, 성에서의 회복을 사용합니다.'}});
  for(const [key,b] of Object.entries(MERCENARIES))Object.assign(RARE['fallen_'+key],{hp:b.hp/2,d:b.d,a:b.a,r:b.r});
  Object.assign(RARE.goblin,{hp:200,def:5});Object.assign(NEW_UNITS.observer,{hp:170,v:60});
  Object.assign(RARE,{
    fallenSphinx:{name:'타락한 스핑크스',source:'sphinx',tier:'legendary',hp:4725,d:200,a:1.2,r:50,v:20,def:30,cost:[1500,1000],description:'스핑크스의 광역 공격을 사용합니다.'},
    fallenAnubis:{name:'타락한 아누비스',source:'anubis',tier:'legendary',hp:5750,d:560,a:2,r:200,v:30,def:10,cost:[1200,900],description:'영혼탄으로 범위 100에 피해를 줍니다.'},
    fallenPharaoh:{name:'타락한 파라오',source:'pharaoh',tier:'ex',hp:10000,d:20,a:1.5,r:200,v:15,def:0,cost:[1800,1400],description:'라의 눈과 저주를 사용하며 사망 시 60% 확률로 부활합니다.'}
  });
  NEW_UNITS.fallen_egyptian={name:'타락한 이집트병사',source:'egyptian',tier:'rare',hp:200,d:20,a:1,r:28,v:30,def:0,cost:[160,80]};
  // ---------------------------------------------------------------- 그리기
  const GROUND=295,CASTLE_X=200,FACE_LEFT=new Set(['human','humanArcher','heavy','healer','knight','rifle','cannon','isaac','seline','phil','phil2','shane','kon','parhan','rifren','robin','humanAssassin','balloon','scout','sphinx','anubis','pharaoh','egyptian']);
  // 공격 동작에서 실제로 타격이 들어가는 프레임
  const HIT_FRAME={soldier:2,warrior:2,archer:3,crossbow:2,assault:1,human:1,humanArcher:5,heavy:2,healer:2,assassin:2,isaac:2,hero:2,darkKnight:2,boneDragon:3,ailey:3,cat:4,dog:4,cerberus:4,greatWarrior:3,captain:3,axeKnight:4,toyHammer:5,goblin:2,phil:3,phil2:4,observer:3,humanAssassin:3,balloon:3,invisibleSkeleton:3,cursedHand:1,shane:3,kon:4,parhan:2,rifren:3,robin:4,sphinx:4,pharaoh:3,anubis:3,egyptian:2,knight:3,rifle:1,cannon:1,pirate:3,seline:4,javelin:3,darkAssault:2};
  // 투사체가 늦게 나가는 유닛은 발사 시점에 타격 프레임을 맞춥니다.
  const RELEASE={javelin:.75,kon:.45,rifren:.45,robin:.5,toyHammer:6/7};
  const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function sourceOf(type){return RARE[type]?.source||NEW_UNITS[type]?.source;}
  // 유닛 종류 → 그림 파일. 아군으로 합류한 휴먼은 fallen/ 의 타락 색상을 씁니다.
  function sheetOf(type,u,enemy){
    if(enemy||u?.enemy){return type==='phil'?(u?.phase===2?'phil2':'phil'):enemySprite(type);}
    const source=sourceOf(type);
    if(source){const base=source==='phil'?(u?.phase===2?'phil2':'phil'):enemySprite(source);return Art.fallen(base)?'fallen/'+base:base;}
    if(type==='shieldKnight'&&u?.axeForm)return 'axeKnight';
    if(type==='phil')return u?.phase===2?'phil2':'phil';
    if(type==='cursedHand'&&u?.handSide==='left')return 'cursedHandLeft';
    return Art.meta(type)?type:enemySprite(type);
  }
  const plain=key=>key.replace('fallen/','');
  function portraitOf(type){const key=sheetOf(type);return Art.portrait(key,FACE_LEFT.has(plain(key)));}
  let laneSerial=0;
  function laneOf(u){
    if(u.lane===undefined){const boss=['knight','seline','phil','sphinx','anubis','pharaoh','robin','robinHut','pyramid','isaac'].includes(u.type)||DESERT_STATS[sourceOf(u.type)];u.lane=boss?0:[0,-5,5,-2,7,3,-4][laneSerial++%7];}
    return u.lane;
  }
  function heightOf(u){return Art.meta(u._motion?.key||sheetOf(u.type,u)).top;}
  function airOf(u){return u.type==='observer'?78:isAir(u)?118:0;}
  function facingRight(u,enemy){
    if(u.type==='wood'||u.type==='coal')return u.phase==='back';
    const key=plain(sheetOf(u.type,u,enemy));
    if((key==='robin')&&u.retreatTo!==undefined)return enemy;
    if(u.type==='pharaoh'&&u.facing)return u.facing===1;
    if((key==='scout'||u.type==='observer'||u.type==='assassin')&&u.facing)return u.facing===1;
    return !enemy;
  }
  function isFrozen(u){return desertGuardWaiting(u)||(S.desert?.phase==='procession'&&(u.type!=='pharaoh'||S.desert.procession==='laugh'))||(S.desert&&['reveal','quiz','speech','pan','death'].includes(S.desert.phase))||S.time<(u.desertWake||0)||bossIntroActive()||S.time<(u.wakeAt||0)||S.time<(u.stunUntil||0);}
  function animate(u,key){
    const m=Art.meta(key),k=plain(key),now=S.time||0,prev=u._motion,n=s=>m.s[s]?.[1]||0;
    const step=prev?Math.abs(u.x-prev.x):0,distance=(prev?.distance||0)+(step<40?step:0);
    // 한두 프레임 멈칫했다고 걷기가 끊기지 않도록 짧은 여유를 둡니다.
    const movedAt=step>.004?now:(prev?.movedAt??-9),moving=now-movedAt<.09;
    let state='idle',idx=0,squash=false;
    const start=s=>prev?.state===s&&now>=prev.start?prev.start:now;
    if(u.death!==undefined){state='death';idx=n('death')?Math.floor(u.death/.75*n('death')):0;}
    else if(isFrozen(u)){state='idle';idx=0;squash=Math.sin(now*3+(u.lane||0))>.2&&!(S.time<(u.stunUntil||0));}
    else if(u.type==='cat'&&now<(u.reviveUntil||0)){state='skill';idx=Math.floor((1-(u.reviveUntil-now)/.5)*n('skill'));}
    else if(u.type==='laserKai'&&u.beamRemaining>0)state='attack';
    else if(u.type==='laserKai'&&u.charge>0){state='charge';idx=Math.floor(u.charge/8*n('charge'));}
    else if(k==='robin'&&u.jumpAge!==undefined){state='jump';idx=Math.floor(u.jumpAge/.5*n('jump'));}
    else if(k==='robin'&&u.retreatTo!==undefined){state='retreat';idx=Math.floor(distance/16)%n('retreat');}
    else if(u.phase==='work'){state='attack';idx=Math.floor(now/.17)%n('attack');}
    else if(now<(u.guardUntil||0)){state=n('guard')?'guard':'idle';idx=Math.min(n(state)-1,Math.floor((now-start('guard'))/.12));}
    else{
      const a=Math.max(.15,u.a||.8),special=u.attack2&&n('attack2')?'attack2':k==='seline'&&u.castKind==='earth'?'cast':'attack',N=n(special),hit=special==='attack'?Math.min(N-1,HIT_FRAME[k]??Math.floor(N/2)):Math.floor(N*.6),frame=Math.max(.045,Math.min(.1,a*.85/N));
      let attackIdx=-1;const span=k==='pirate'&&u.type==='pirate'?.7:k==='healer'?.8:a,since=span-(u.attack||0),late=RELEASE[k]!==undefined?RELEASE[k]*a:u.type==='pirate'?.42:0;
      if(u.attack>0&&N){
        if(late){if(since<late)attackIdx=Math.floor(since/late*hit);else{const f=hit+Math.floor((since-late)/frame);if(f<N)attackIdx=f;}}
        else{const f=hit+Math.floor(since/frame);if(f<N)attackIdx=f;else if(!moving&&(u.cd||0)<hit*frame)attackIdx=Math.max(0,hit-Math.ceil(u.cd/frame));}
      }
      if(attackIdx>=0){state=special;idx=attackIdx;}
      else if(moving){state=u.carry&&n('carry')?'carry':'walk';const stride=Math.max(22,Math.min(46,(u.v||25)*.75+m.half*.3));idx=Math.floor(distance/stride*Math.max(4,n(state)))%n(state);}
      else if(u.guard>0&&n('guard')){state='guard';idx=Math.min(n('guard')-1,Math.floor((now-start('guard'))/.12));}
      else if(n('idle')>1&&!['human','humanArcher'].includes(k))idx=Math.floor((now+(u.lane||0)*.13)/.16)%n('idle');
      else squash=Math.sin(now*3.2+(u.lane||0))>.25;
    }
    const next={key,state,start:start(state),x:u.x,distance,movedAt};unitSound(u,k,state,prev,next);u._motion=next;
    return {state,idx,squash};
  }
  function drawShadow(x,y,half,alpha=.34){ctx.fillStyle='rgba(12,8,13,'+alpha+')';x=Math.round(x);half=Math.round(half);ctx.fillRect(x-half+3,y-2,half*2-6,1);ctx.fillRect(x-half+1,y-1,half*2-2,2);ctx.fillRect(x-half+3,y+1,half*2-6,1);}
  function drawSprite(u,enemy=false){
    const key=sheetOf(u.type,u,enemy),m=Art.meta(key),k=plain(key);if(!m)return;
    const lane=u.phase?(u.type==='wood'?2:5):laneOf(u),y=GROUND+lane,right=facingRight(u,enemy),flip=right===FACE_LEFT.has(k);
    if(u.coffinUntil){Art.unit(ctx,key,'coffin',0,Math.round(u.x),y);return;}
    const {state,idx,squash}=animate(u,key),alpha=ctx.globalAlpha;
    const hidden=isHidden(u)&&!((u.revealedUntil||0)>S.time);if(hidden)ctx.globalAlpha*=.4;
    let air=airOf(u);if(u.jumpAge!==undefined)air=Math.sin(Math.min(1,u.jumpAge/.5)*Math.PI)*40;
    if(air&&isAir(u)){air+=Math.round(Math.sin(S.time*2.2+lane)*2);if(u.death!==undefined)air*=Math.max(0,1-u.death/.45);}
    if(k==='seline'&&u.death===undefined)air=8+Math.round(Math.sin(S.time*3)*2);
    let fade=1,rotate=0;if(u.death!==undefined){fade=u.death>1?Math.max(0,(1.3-u.death)/.3):1;if(!m.s.death)rotate=-Math.min(1,u.death*3)*Math.PI/2*(flip?-1:1);}
    ctx.globalAlpha*=fade;
    drawShadow(u.x,y,Math.min(40,m.half+3)*(air>50?.7:1),air>50?.22:.34);
    const invincible=S.time<(u.invincibleUntil||0),outline=u.death!==undefined?null:invincible?'#ffe27a':u.potion==='red'?'#ff5a4a':u.potion==='blue'?'#58c4ff':u.potion==='gold'?'#ffe27a':null;
    const flash=u.death===undefined&&S.time<(u.flashUntil||0)?.4:0,kick=flash?(right?-1:1):0;
    Art.unit(ctx,key,state,idx,Math.round(u.x)+kick,Math.round(y-air),{flip,squash,outline,flash,rotate});
    ctx.globalAlpha=alpha;
  }
  function drawHp(x,y,p,enemy,large=false){const s=large?'-large':'',side=enemy?'hp-enemy':'hp-ally',w=large?120:38;Art.fx(ctx,'hp-frame'+s,0,x,y,{ay:0});Art.fx(ctx,side+s,0,Math.round(x)-w/2+1,y+1,{ax:0,ay:0,clip:Math.max(0,Math.min(1,p))});}
  function unitBar(u,enemy){if(u.h<u.m&&u.h>0)drawHp(u.x,GROUND+laneOf(u)-airOf(u)-heightOf(u)-9,u.h/u.m,enemy);}
  function drawStatus(u){
    const top=GROUND+laneOf(u)-airOf(u)-heightOf(u)-14;
    if(S.time<(u.stunUntil||0))for(let i=0;i<2;i++){const im=Art.images['fx/hit'];const a=S.time*5+i*Math.PI;Art.fx(ctx,'hit',1,u.x+Math.cos(a)*10,top+4+Math.sin(a)*3);}
    else if(u.buff){const im=u.buffRed?'heal-red':'heal-gold';Art.fx(ctx,im,0,u.x,top-Math.round(Math.abs(Math.sin(S.time*4))*2));}
    if(S.time<(u.curseUntil||0))Art.fx(ctx,'orb-purple',0,u.x,top-2);
  }
  function drawEnemy(e){
    if(e.type==='pyramid'){Art.scene(ctx,'pyramid',e.x-137,GROUND-160);drawHp(e.x,GROUND-172,e.h/e.m,true,true);return;}
    if(e.type==='robinHut'){if(e.h<=0)return;Art.scene(ctx,'robin-hut',e.x-101,GROUND-130);drawHp(e.x,GROUND-142,e.h/e.m,true,true);if(S.enemies.some(r=>r.type==='robin'&&isSheltered(r)))drawRecovery(e.x);return;}
    if(isSheltered(e))return;drawSprite(e,true);if(e.type==='seline'){drawBarrier(e);drawOrbit(e);}drawStatus(e);unitBar(e,true);
  }
  function drawUnit(u){
    if(isSheltered(u)){drawRecovery(CASTLE_X);return;}
    if(u.type==='banner'){const r=bannerRange();ctx.fillStyle=(profile.level.banner||1)>=10?'rgba(232,80,66,.5)':'rgba(240,206,120,.42)';for(let i=0;i<64;i++){const a=i/64*Math.PI*2+S.time*.25;ctx.fillRect(Math.round(u.x+Math.cos(a)*r),Math.round(GROUND+2+Math.sin(a)*9),2,1);}}
    drawSprite(u,false);if(u.type==='laserKai')drawLaser(u);if(u.type==='fallenSeline'){drawBarrier(u);drawOrbit(u);}drawStatus(u);unitBar(u,false);
  }
  function drawCastles(){
    const time=performance.now()/1000,frame=i=>Math.floor(time*8+i*1.7)%4;
    const castle=(side,p,x)=>{const stage=p<=0?3:p<.5?2:1,name='castle-'+side+'-'+stage,im=Art.images['s/'+name],left=Math.round(x-im.width/2),top=GROUND+4-im.height;drawShadow(x,GROUND+3,im.width/2,.3);Art.scene(ctx,name,left,top);
      const fires=side==='skeleton'?(stage===1?[[.215,.5],[.775,.5]]:stage===2?[[.16,.52],[.845,.52],[.66,.42]]:[[.27,.66],[.62,.6],[.76,.66]]):stage===1?[]:stage===2?[[.64,.42],[.36,.62],[.8,.6]]:[[.5,.5],[.7,.55],[.36,.6]];
      if(!reducedMotion?.matches){fires.forEach(([fx,fy],i)=>Art.fx(ctx,'flame',frame(i),left+im.width*fx,top+im.height*fy,{ay:1}));
        if(stage>1)for(let i=0;i<3;i++){const t=(time*.35+i/3)%1;Art.fx(ctx,'smoke',Math.floor(t*5),left+im.width*(.35+i*.17)+Math.sin(t*4+i)*4,top+im.height*.35-t*42,{alpha:.8});}}
    };
    castle('skeleton',S.ph/S.pm,CASTLE_X);if(!S.bossStage)castle('human',S.eh/S.em,enemyBaseX()+14);
  }
  function drawBackdrop(){
    const themes=['plains','dusk','night','autumn','winter','desert','desert','desert','cave','fortress','forest','blossom','sanctum','volcano','marsh'],chapter=Math.floor((stageNo-1)/10),name=themes[chapter]||themes[8+(chapter-8)%7],im=Art.images['bg/'+name];
    // 넓은 배경은 한 화면짜리 전장에서 스테이지마다 다른 구간을 보여 줍니다.
    const sx=im.width>worldWidth()?[0,400,800,200,600][(stageNo-1)%5]:0,w=Math.min(im.width,worldWidth());
    for(let x=0;x<worldWidth();x+=w)ctx.drawImage(im,sx,0,w,350,x,0,w,350);
  }
  function drawWeather(){
    if(reducedMotion?.matches)return;const chapter=Math.floor((stageNo-1)/10),t=performance.now()/1000,cam=S.cameraX||0;
    const kind=chapter===4?'snow':chapter===3?'leaf':chapter===11?'petal':chapter===13?'ember':null;if(!kind)return;
    for(let i=0;i<34;i++){const sp=kind==='snow'?22+i%5*7:14+i%4*6,x=((i*97.3+t*(kind==='ember'?9:-16)*(1+i%3*.4)+Math.sin(t+i)*9)%820+820)%820-10+cam;let y=(i*53.7+t*sp)%340;if(kind==='ember')y=340-y;ctx.fillStyle=kind==='snow'?'rgba(240,248,255,.85)':kind==='leaf'?(i%2?'#d8702c':'#e8b23f'):kind==='petal'?'#f6b9d0':(i%2?'#ff9a3c':'#ffd869');const s=kind==='snow'?1+i%2:i%3?2:1;ctx.fillRect(Math.round(x),Math.round(y),s,kind==='snow'?s:1);}
  }
  function drawOrbit(u){const phase=(bossIntroActive()?0:S.time||0)*3;Art.fx(ctx,'orb-orbit',2,u.x+Math.cos(phase)*30,GROUND-50+Math.sin(phase)*6,{alpha:Math.sin(phase)<0?.65:1});}
  function drawBarrier(u){
    if(S.time<(u.barrierUntil||0))Art.fx(ctx,'barrier',0,u.x,GROUND+6,{ay:1,alpha:.75+.2*Math.sin(S.time*8)});
    if(S.time<(u.blockUntil||0))label('막음!',u.x,GROUND-108,'#d3ff9a');
  }
  function label(text,x,y,color='#fff0cf',font='bold 12px Galmuri11'){ctx.save();ctx.font=font;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='#120a10';x=Math.round(x);y=Math.round(y);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1]])ctx.fillText(text,x+a,y+b);ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore();}
  function drawRecovery(x){const t=S.time%1;Art.fx(ctx,'heal-green',0,x,GROUND-150-t*12,{alpha:1-t*.6});}
  function laserMuzzle(u){return {x:u.x+17,y:GROUND+laneOf(u)-24};}
  function drawLaser(u){if(!(u.beamRemaining>0))return;const {x,y}=laserMuzzle(u),end=Math.min(u.x+500,worldRight()),f=Math.floor(S.time*18)%3,im=Art.images['fx/laser'];for(let at=Math.round(x);at<end;at+=32)ctx.drawImage(im,f*32,0,Math.min(32,end-at),34,at,Math.round(y-17),Math.min(32,end-at),34);Art.fx(ctx,'burst-blue',Math.floor(S.time*14)%2,x+4,y,{alpha:.9});}
  const once=(e,total,n)=>Math.min(n-1,Math.max(0,Math.floor((1-e.life/total)*n)));
  // 모든 이펙트는 assets/fx 의 개별 이미지로 그립니다.
  function drawEffect(e){
    effectSound(e);
    const G=GROUND;
    switch(e.kind){
      case 'hit':Art.fx(ctx,'hit',once(e,.2,4),e.x,e.y);return;
      case 'dust':Art.fx(ctx,'dust',once(e,.35,4),e.x,e.y,{ay:1});return;
      case 'holy':{const t=1-e.life/(e.total||1);Art.fx(ctx,'holy',Math.floor(Math.min(1,t*3)*3.99),e.x,G+3,{alpha:Math.min(1,e.life*2)});for(let i=0;i<6;i++)Art.fx(ctx,'heal-gold',0,e.x-90+i*36,G-12-((t*70+i*17)%46),{alpha:Math.min(1,e.life*2)});return;}
      case 'slash':if(e.wave)Art.fx(ctx,'knight-wave',0,e.x-(1-e.life)*145,G-32,{alpha:Math.min(1,e.life*3)});return;
      case 'friendlySword':Art.fx(ctx,'knight-wave',0,e.x+145*(1-e.life/.5),G-32,{flip:true,alpha:Math.min(1,e.life*6)});return;
      case 'orb':Art.fx(ctx,'orb-green',0,e.x,G-43,{flip:true});return;
      case 'earth':Art.fx(ctx,'eruption',once(e,1.2,12),e.x-32,G+6,{ay:1});Art.fx(ctx,'eruption',once(e,1.2,12),e.x+32,G+8,{ay:1,flip:true});return;
      case 'bomb':{if(e.life<=0)return;const p=Math.min(1,e.age/e.flight);Art.fx(ctx,'bomb',0,e.x,G-38-Math.sin(p*Math.PI)*65,{rotate:Math.round(p*8)*Math.PI/4});return;}
      case 'blast':Art.fx(ctx,'blast',once(e,.6,5),e.x-26,G+6,{ay:1});Art.fx(ctx,'blast',once(e,.6,5),e.x+26,G+8,{ay:1,flip:true});return;
      case 'shell':Art.fx(ctx,'cannonball',0,e.x,G-34-Math.sin(Math.PI*Math.min(1,e.age/e.flight))*30);return;
      case 'rifleShot':{const p=1-e.life/.15,dir=e.to<e.from?-1:1;if(p<.5)Art.fx(ctx,'hit',1,e.from+dir*30,e.y??G-36);Art.fx(ctx,'bullet',0,e.from+dir*30+(e.to-e.from-dir*30)*p,e.y??G-36,{flip:dir<0});return;}
      case 'cannonBlast':{const big=e.radius>80;Art.fx(ctx,big?'boom-large':'boom',once(e,.45,5),e.x,G-(big?28:20));return;}
      case 'balloonArrow':{if(e.hit)return;const f=Math.min(1,e.age/e.flight),arc=e.arc?Math.sin(f*Math.PI)*e.arc:0,x=e.from+(e.to-e.from)*f,y=e.fromY+(e.toY-e.fromY)*f-arc,slope=(e.toY-e.fromY)-(e.arc?Math.cos(f*Math.PI)*Math.PI*e.arc:0);Art.fx(ctx,e.sprite||'arrow',0,x,y,{rotate:Math.atan2(slope,e.to-e.from)});return;}
      case 'spear':{const f=Math.min(1,e.age/e.flight),y=G-42+f*14-Math.sin(f*Math.PI)*10;Art.fx(ctx,'spear',0,e.from+(e.to-e.from)*f,y,{rotate:(f-.4)*.35});return;}
      case 'mercBurst':Art.fx(ctx,'burst-blue',once(e,.35,4),e.x,G-22,{alpha:Math.min(1,e.life*6)});return;
      case 'mercProjectile':{const dir=Math.sign(e.to-e.from)||1;if(e.orb)Art.fx(ctx,'orb-blue',0,e.x,G-40);else Art.fx(ctx,'arrow',0,e.x,G-40,{flip:dir<0});return;}
      case 'advancedProjectile':{const left=e.to<e.from;if(e.mode==='philWave')Art.fx(ctx,'phil-wave',0,e.x,G-36,{flip:left});else if(e.mode==='orb')Art.fx(ctx,'orb-green',0,e.x,G-43,{flip:!left});else Art.fx(ctx,'cannonball',0,e.x,G-36);return;}
      case 'fearBolt':{const t=Math.max(0,Math.min(1,(e.x-e.from)/(e.to-e.from))),y0=e.startY??G-72,y1=e.endY??G-30;Art.fx(ctx,'fear',0,e.x,y0+(y1-y0)*t,{rotate:Math.atan2(y1-y0,248)});return;}
      case 'loot':{const key=e.item==='coin'?null:e.item,x=e.owner?.x??e.x,y=G-84-(.5-e.life)*20;const im=key?itemIcon(key):Art.images['i/coin-bag'];if(im?.complete&&im.naturalWidth){ctx.save();ctx.globalAlpha*=Math.min(1,e.life*6);const w=Math.round(im.naturalWidth/3),h=Math.round(im.naturalHeight/3);ctx.drawImage(im,Math.round(x-w/2),Math.round(y-h/2),w,h);ctx.restore();}return;}
      case 'heroHeal':Art.fx(ctx,'heal-red',0,e.x,G-74-(.5-e.life)*20,{alpha:Math.min(1,e.life*5)});return;
      case 'revive':Art.fx(ctx,'heal-gold',0,e.x,G-60-(.5-e.life)*20,{alpha:Math.min(1,e.life*5)});return;
      case 'catWave':Art.fx(ctx,'cat-wave',once(e,.45,4),e.x+e.radius/2,G-12,{alpha:Math.min(1,e.life*5)});return;
      case 'darkArea':Art.fx(ctx,'dark-area',once(e,.45,4),e.x+e.radius/2,G-6,{alpha:Math.min(1,e.life*5)});return;
      case 'darkBolt':Art.fx(ctx,'orb-purple',0,e.x+24+(e.to-e.x-24)*(1-e.life/.16),G-40);return;
      case 'shock':Art.fx(ctx,'shock',once(e,.35,4),e.x,G+2,{alpha:Math.min(1,e.life*6)});return;
      case 'desertSoul':Art.fx(ctx,'soul',0,e.x,G-52+Math.round(Math.sin(S.time*9)*2),{flip:e.side==='player'});return;
      case 'raSun':Art.fx(ctx,'sun-ray',Math.floor(e.age*10)%2,e.x,G+4,{ay:1});Art.fx(ctx,'ra-eye',0,e.x,GROUND-232);return;
      case 'pharaohCurse':{const a=Math.min(1,e.life*4);for(let i=-1;i<2;i++)Art.fx(ctx,'curse',0,e.x+i*34,G-26-Math.abs(i)*-4-Math.round(Math.sin(S.time*8+i)*4),{alpha:a});return;}
    }
  }
  const ITEM_ICONS={};
  function itemIcon(key){const file=['red','blue','gold'].includes(key)?'potion-'+key:key;if(!ITEM_ICONS[file]){const im=new Image();im.src=Art.path('assets/items/'+file+'.png');ITEM_ICONS[file]=im;}return ITEM_ICONS[file];}
  function drawBubble(name,text,tipX,tipY){
    const w=340,x=Math.max(w/2+6,Math.min(794-w/2,tipX)),y=Math.max(60,Math.min(170,tipY-66));Art.fx(ctx,'bubble',0,x,y,{ay:0});
    ctx.save();ctx.textAlign='center';ctx.fillStyle='#7a2320';ctx.font='bold 12px Galmuri11';if(name)ctx.fillText(name,Math.round(x),y+19);ctx.fillStyle='#33200f';ctx.font='12px Galmuri11';ctx.fillText(text,Math.round(x),y+(name?37:28));ctx.restore();
  }
  function drawSpeech(){
    const cam=S.cameraX||0,tip=u=>[u.x-cam,GROUND-heightOf(u)-6];
    const intro=S.isaacSpeech&&S.time<S.isaacSpeech.until?S.isaacSpeech:S.bossIntro;
    if(intro&&S.time<intro.until){const u=S.enemies.find(e=>e.type===intro.type&&e.h>0);if(u)drawBubble(intro.name,S.time<intro.speechUntil?intro.text:'전투 시작까지 '+Math.ceil(intro.until-S.time),...tip(u));}
    if(stageNo===40&&S.mercenaryBattle){
      const speeches=[['shane','이번 의뢰는 돈을 많이 준다는데?'],['kon','이 의뢰가 끝나면 그녀와 결혼할 거야.'],['parhan','음..'],['rifren','스켈레톤도 예쁜 사람은 공격 안 한다고 하는군요.']];
      if(S.time<12){const [key,text]=speeches[Math.floor(S.time/3)],u=S.enemies.find(e=>e.type===key);if(u)drawBubble(MERCENARIES[key].name,text,...tip(u));}
      else if(S.time<15)label('전투 시작까지 '+Math.ceil(15-S.time),400,120,'#ffe9b8');
    }
    const d=S.desert;if(d&&d.text&&(d.phase==='speech'||d.phase==='death'||S.time<(d.replyUntil||0))){const u=S.enemies.find(e=>e.type===(stageNo===60?'sphinx':stageNo===80?'pharaoh':'anubis'));drawBubble(desertName(),d.text,(d.speakerX??u?.x??1380)-cam,GROUND-(u?heightOf(u):60)-6);}
  }
  function draw(){
    if(!S)return;const R=canvas.width/800;ctx.setTransform(R,0,0,R,0,0);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;
    // 화면 흔들림은 큰 폭발과 거대 유닛의 타격에만 씁니다.
    const shake=S.shakeUntil>S.time&&!reducedMotion?.matches?Math.round(Math.sin(S.time*90)*2):0;
    ctx.save();ctx.translate(-Math.round((S.cameraX||0)*R)/R,shake);
    drawBackdrop();Art.scene(ctx,'forest',-38,GROUND-104);Art.scene(ctx,'mine',48,GROUND-60);drawCastles();
    for(const u of S.corpses)drawSprite(u,!!u.enemy);
    const actors=[...S.workers.map(u=>[u.type==='wood'?2:5,()=>drawSprite(u)]),...S.units.map(u=>[laneOf(u),()=>drawUnit(u)]),...S.enemies.map(u=>[['pyramid','robinHut'].includes(u.type)?-99:laneOf(u),()=>drawEnemy(u)])].sort((a,b)=>a[0]-b[0]);
    for(const [,paint] of actors)paint();
    Art.fx(ctx,'sign-wood',0,16,GROUND+30,{ay:1});Art.fx(ctx,'sign-coal',0,92,GROUND+30,{ay:1});
    for(const e of S.effects)drawEffect(e);
    drawWeather();ctx.restore();drawSpeech();sceneSound();
  }

  // 메인 화면: 횃불과 떠오르는 불씨
  const menuCtx=q('#menuFx').getContext('2d');let menuLast=0;
  function drawMenu(now){
    if(!onMain||document.hidden||now-menuLast<66)return;menuLast=now;menuCtx.clearRect(0,0,800,450);if(reducedMotion?.matches)return;const t=now/1000;
    [[724,315],[690,330],[747,302],[603,308],[525,327],[497,334]].forEach(([x,y],i)=>Art.fx(menuCtx,'flame',Math.floor(t*8+i*1.3)%4,x,y-6,{ay:1}));
    for(let i=0;i<22;i++){const life=(t*(.05+i%5*.012)+i*.137)%1,x=(i*173.3+Math.sin(t*.8+i)*14+life*60)%800,y=450-life*330;menuCtx.globalAlpha=Math.min(1,(1-life)*1.6)*.85;menuCtx.fillStyle=i%3?'#f0752a':'#ffd869';menuCtx.fillRect(Math.round(x),Math.round(y),i%4?1:2,i%4?1:2);}menuCtx.globalAlpha=1;
  }

  const ready=Art.load(p=>{q('#loadingFill').style.width=Math.round(p*278)+'px';q('#loadingText').textContent='불러오는 중 '+Math.round(p*100)+'%';}).then(()=>{q('#loadingScreen').classList.add('hidden');q('#continueBtn').disabled=!S;}).catch(e=>{console.error(e);q('#loadingText').textContent='이미지를 불러오지 못했습니다. 새로고침해 주세요.';});
  const UI={main:q('#mainScreen'),game:q('#gameScreen'),stage:q('#stageTitle'),sub:q('#stageSub'),overlay:q('#resultOverlay'),rDesc:q('#resultDesc'),xp:q('#xpResult')};
  let muted=false;
  const initAudio=()=>Sound.unlock();
  // 전투 소리는 soundfx 부분에서 동작에 맞춰 내고, 여기서는 진행 소리만 냅니다.
  function sfx(n){if(n==='buy')Sound.ui('order');else if(n==='wood'||n==='coal')Sound.play(n,{vol:.8,vary:.04,pan:-.4});else if(n==='win'||n==='lose')Sound.play(n,{delay:S?.bossStage&&n==='win'?.5:.8});}
  function freshProfile(){return {gold:0,potions:{red:0,blue:0,gold:0},loot:{},gachaTickets:{epic:0,legendary:0}, clearedStages:[],pirateUnlocked:false,archerUnlocked:false,shieldUnlocked:false,assaultUnlocked:false,assassinUnlocked:false,bannerUnlocked:false,darkUnlocked:false,shieldEvolved:false,loadout:null,archerEvolved:false,evolved:false, xp:{soldier:0,archer:0,warrior:0,crossbow:0,shield:0,assault:0,heavyShield:0,assassin:0,banner:0,darkAssault:0,pirate:0},level:{soldier:1,archer:1,warrior:1,crossbow:1,shield:1,assault:1,heavyShield:1,assassin:1,banner:1,darkAssault:1,pirate:1} };}
  let profile=freshProfile();
  const POTIONS={red:{name:'레드포션',price:1,description:'1회용 · 다음에 생성되는 전투 유닛 1명의 공격력 +50%'},blue:{name:'블루포션',price:1,description:'1회용 · 다음에 생성되는 전투 유닛 1명의 이동속도 +30%'},gold:{name:'골드포션',price:2,description:'1회용 · 다음에 생성되는 전투 유닛 1명이 생성 후 10초간 무적'}};
  const LOOT={sword:{name:'한손검',price:1,rect:[15,5,125,190]},shield:{name:'소형 나무방패',price:1,rect:[15,215,130,150]},bow:{name:'휴먼 활',price:1,rect:[1090,5,140,195]},greatsword:{name:'대검',price:2,rect:[440,5,185,195]},saddle:{name:'말안장',price:2,rect:[10,675,240,155]},book:{name:'성스러운 서적',price:2,rect:[865,855,140,145]},gem:{name:'푸른 보석',price:3,rect:[500,855,100,140]},stone:{name:'돌',price:0,rect:[375,860,115,130]}};
  Object.assign(LOOT,{gem:{name:'푸른 보석',price:10,rect:[500,855,100,140]},ruby:{name:'붉은 보석',price:10,rect:[605,855,95,140]},necklace:{name:'보석 목걸이',price:10,rect:[1410,675,125,160]},ring:{name:'보석 반지',price:5,rect:[1300,690,110,145]},royalSword:{name:'왕실 대검',price:5,rect:[440,5,185,195]},spear:{name:'기사의 창',price:3,rect:[630,0,150,200]},axe:{name:'양날 도끼',price:3,rect:[790,0,145,200]},hammer:{name:'전투 망치',price:3,rect:[940,0,145,200]},quiver:{name:'화살통',price:1,rect:[1235,0,150,200]},arrow:{name:'낡은 화살',price:0,rect:[1395,0,140,200]},helmet:{name:'철 투구',price:2,rect:[930,210,140,155]},royalHelmet:{name:'황금 투구',price:5,rect:[1390,210,145,155]},armor:{name:'중갑옷',price:4,rect:[705,370,165,165]},gloves:{name:'가죽 장갑',price:1,rect:[1080,380,130,150]},boots:{name:'철 각반',price:2,rect:[280,540,120,130]},belt:{name:'가죽 허리띠',price:1,rect:[650,540,140,130]},scroll:{name:'두루마리',price:2,rect:[710,855,140,140]},silver:{name:'은괴',price:4,rect:[210,855,160,145]},herb:{name:'약초',price:1,rect:[1400,850,130,145]},horseshoe:{name:'말굽',price:1,rect:[420,690,90,140]}});
  const DROP_TABLE={grunt:['sword','shield','stone'],archer:['bow','stone'],heavy:['greatsword','shield','stone'],cavalry:['saddle','sword','gem'],knight:['saddle','greatsword','gem'],healer:['book','gem','stone'],seline:['book','gem'],isaac:['sword','shield','gem']};
  for(const type of ['rifle','cannon'])DROP_TABLE[type]=['helmet','gloves','silver','quiver'];Object.assign(DROP_TABLE,{grunt:['sword','shield','helmet','armor','gloves','boots','belt'],heavy:['greatsword','royalSword','axe','hammer','armor','royalHelmet'],cavalry:['saddle','horseshoe','spear','royalHelmet','armor'],knight:['saddle','horseshoe','spear','royalSword','royalHelmet'],archer:['bow','quiver','arrow','gloves','belt']});for(const key of Object.keys(DROP_TABLE))DROP_TABLE[key]=[...new Set([...DROP_TABLE[key],'stone','silver','gem','ruby','necklace','ring','herb','scroll'])];
  const THANKS=['고맙네! 자네 덕분에 오늘도 장사가 되는군!','좋은 거래였어! 또 들러 주게!','헤헤, 보는 눈이 있구먼. 고맙네!','자네와 거래하니 기분이 좋군!','고맙네, 다음에도 좋은 물건을 준비해 두지!'];
  let shopOpen=false,shopSelection=null,lastThanks=-1,lootPage=0;
  function ensureGold(){ensureRare();profile.gold??=0;profile.potions??={red:0,blue:0,gold:0};profile.loot??={};profile.gachaTickets??={epic:0,legendary:0};}
  function itemDropKind(r){return r<.15?'red':r<.30?'blue':r<.40?'gold':r<.42?'coins':'loot';}
  function awardDrop(enemy){if(['robinHut','pyramid'].includes(enemy.type))return;
    ensureGold();if(enemy.lootRolled||enemy.h>0)return;enemy.lootRolled=true;S.souls=(S.souls||0)+1;S.totalDefeated=(S.totalDefeated||0)+1;
    const goldRoll=Math.random(),itemRoll=Math.random();let found=[];
    if(enemy.lootOwner?.type==='goblin'&&Math.random()<.1){let key;if(Math.random()<.5){profile.gold++;key='coin';found.push('도둑고블린: 1 골드');}else{const table=DROP_TABLE[enemy.type]||DROP_TABLE.grunt;key=table[Math.floor(Math.random()*table.length)];profile.loot[key]=(profile.loot[key]||0)+1;found.push('도둑고블린: '+LOOT[key].name);}S.effects.push({kind:'loot',item:key,owner:enemy.lootOwner,x:enemy.x,life:.5});}
    if(goldRoll<.03){const n=1+Math.floor(Math.random()*2);profile.gold+=n;found.push(n+' 골드');S.effects.push({kind:'loot',item:'coin',owner:enemy.lootOwner,x:enemy.x,life:.5});}
    if(itemRoll<.03){const reward=itemDropKind(Math.random());let key;if(reward==='coins'){profile.gold+=5;found.push('5 골드');key='coin';}else if(reward!=='loot'){profile.potions[reward]++;found.push(POTIONS[reward].name);key=reward;}else{const table=DROP_TABLE[enemy.type]||DROP_TABLE.grunt;key=table[Math.floor(Math.random()*table.length)];profile.loot[key]=(profile.loot[key]||0)+1;found.push(LOOT[key].name);}S.effects.push({kind:'loot',item:key,owner:enemy.lootOwner,x:enemy.x,life:.5});}
    if(enemy.type==='scout'&&!profile.advancedUnlocked?.includes('invisibleSkeleton')&&Math.random()<.6)recruitUnit('invisibleSkeleton');tryRecruit(enemy);if(found.length){Sound.play('loot');msg('획득: '+found.join(' · '));save();}
  }
  function thankMerchant(extra=''){let i=(lastThanks+1+Math.floor(Math.random()*(THANKS.length-1)))%THANKS.length;lastThanks=i;q('#merchantSpeech').textContent=THANKS[i]+(extra?' '+extra:'');}
  function openGoldShop(){if(!S?.over||onMain)return;Sound.ui('open');ensureGold();shopOpen=true;shopSelection=null;q('#goldShop').classList.remove('hidden');q('#merchantSpeech').textContent='어서 오게! 포션도 사고, 전리품도 팔아 보게.';renderGoldShop();}
  function closeGoldShop(){Sound.ui('close');shopOpen=false;q('#goldShop').classList.add('hidden');save();updateUI();}
  function gachaResult(roll){const rewards=[[20,{text:'이번에는 꽝!'}],[10,{type:'red',n:1}],[10,{type:'red',n:2}],[10,{type:'blue',n:1}],[10,{type:'blue',n:2}],[10,{type:'gold',n:1}],[5,{type:'gold',n:2}],[10,{coins:3}],[5,{coins:5}],[2,{coins:25}],[1,{coins:50}],[.2,{coins:100}],[.3,{ticket:'ex'}],[4.5,{ticket:'epic'}],[.5,{ticket:'legendary'}],[1.5,{loot:20}]];let total=0;for(const [weight,result] of rewards){total+=weight;if(roll*100<total)return result;}return {loot:20};}
  function purchaseGold(key){
    if(!shopOpen||!S?.over)return false;ensureGold();if(!POTIONS[key]&&key!=='gacha')return false;const price=POTIONS[key]?.price||3;if(profile.gold<price)return false;profile.gold-=price;let text;
    if(key!=='gacha')Sound.ui('coin');if(key==='gacha'){const result=gachaResult(Math.random());Sound.ui('gacha');Sound.play(result.ticket||result.coins>=25?'gacha_rare':result.coins||result.loot?'coins':result.type?'gacha_small':'gacha_fail',{delay:.72});if(result.type){profile.potions[result.type]+=result.n;text=POTIONS[result.type].name+' '+result.n+'개 당첨!';}else if(result.coins){profile.gold+=result.coins;text=result.coins+'골드 당첨!';}else if(result.loot){const keys=Object.keys(LOOT),items={};for(let i=0;i<result.loot;i++){const key=keys[Math.floor(Math.random()*keys.length)];profile.loot[key]=(profile.loot[key]||0)+1;items[key]=(items[key]||0)+1;}text='잡템 20개 당첨!\n'+Object.entries(items).map(([k,n])=>LOOT[k].name+' ×'+n).join(' · ');}else if(result.ticket){text=grantRare(result.ticket);}else text=result.text;}
    else{profile.potions[key]++;text=POTIONS[key].name+' 1개를 받았네.';}
    thankMerchant(key==='gacha'?'':text);if(key==='gacha'){q('#gachaResultText').textContent=text;q('#gachaResultText').classList.toggle('long',text.length>60);q('#gachaResultModal').classList.remove('hidden');}save();renderGoldShop();selectProduct(key);return true;
  }
  function sellLoot(key){if(!shopOpen||!S?.over||!LOOT[key]||!(profile.loot[key]>0))return false;profile.loot[key]--;profile.gold+=LOOT[key].price;Sound.ui(LOOT[key].price?'sell':'click');thankMerchant(LOOT[key].name+'을 '+LOOT[key].price+'골드에 샀네.');save();renderGoldShop();return true;}
  function selectPotion(key){ensureGold();if(!S||S.over||S.pause||onMain||!POTIONS[key]||profile.potions[key]<=0)return false;S.selectedPotion=S.selectedPotion===key?null:key;msg(S.selectedPotion?POTIONS[key].name+' 선택: 다음에 완성되는 전투 유닛 1명에 적용됩니다.':'포션 선택 해제');updateGoldUI();save();return true;}
  function applySpawnPotion(u){const key=S.selectedPotion;if(!POTIONS[key]||!(profile.potions[key]>0))return;profile.potions[key]--;S.selectedPotion=null;u.potion=key;Sound.play('potion',{delay:.05});if(key==='red')u.d*=1.5;if(key==='blue')u.v*=1.3;if(key==='gold')u.invincibleUntil=S.time+10;save();}
  let stageNo=1, S=null, last=performance.now();
  // ---------------------------------------------------------------- 효과음
  // 전투음은 계산 순간이 아니라 화면의 동작(타격 프레임·발사·쓰러짐)에 맞춰 냅니다.
  const ATTACK_SOUND={soldier:'slash',assault:'slash',goblin:'stab',shane:'slash',egyptian:'slash',human:'slash',hero:'slash_heavy',warrior:'slash_heavy',greatWarrior:'slash_heavy',heavy:'slash_heavy',darkKnight:'slash_heavy',axeKnight:'slash_heavy',darkAssault:'stab',assassin:'stab',humanAssassin:'stab',knight:'lance',isaac:'holy_slash',phil:'slash',phil2:'holy_slash',
    crossbow:'crossbow',javelin:'throw',kon:'bow',robin:'bow',cannon:'cannon',captain:'cannon',rifren:'magic_blue',seline:'magic_green',ailey:'magic_dark',anubis:'magic_dark',cat:'claw',cursedHand:'claw',cursedHandLeft:'claw',invisibleSkeleton:'claw',dog:'bite',cerberus:'bite_heavy',boneDragon:'bite_heavy',observer:'screech',parhan:'block',toyHammer:'hammer'};
  const ATTACK2_SOUND={boneDragon:'roar',cat:'meow',phil:'holy_slash',phil2:'holy_slash',darkKnight:'slash_heavy',hero:'slash_heavy',ailey:'magic_dark'};
  const EFFECT_SOUND={holy:'holy',slash:'holy_slash',friendlySword:'holy_slash',earth:'eruption',bomb:'throw',blast:'explosion',rifleShot:'gun',balloonArrow:'bow',mercBurst:'magic_blue',loot:'loot',heroHeal:'heal',revive:'revive',darkArea:'curse',shock:'stomp',raSun:'sun',pharaohCurse:'curse'};
  const EFFECT_VOLUME={slash:.7,friendlySword:.7,balloonArrow:.8,mercBurst:.5,heroHeal:.6,shock:.7,loot:.9};
  const LOOKS={armor:new Set(['human','humanArcher','heavy','knight','rifle','cannon','isaac','parhan','laserKai','darkKnight']),shield:new Set(['shield','heavyShield','shieldKnight']),flesh:new Set(['healer','seline','phil','phil2','shane','kon','rifren','robin','humanAssassin','scout','egyptian','ailey','cat','goblin','anubis','pharaoh']),big:new Set(['sphinx','boneDragon','balloon'])};
  const DEATH_SOUND={healer:'die_woman',seline:'die_woman',rifren:'die_woman',ailey:'die_woman',dog:'die_beast',cerberus:'die_beast',robin:'die_beast',observer:'die_beast',cat:'meow',goblin:'laugh_goblin',balloon:'explosion_big',boneDragon:'die_big',sphinx:'die_big',anubis:'die_big',pharaoh:'die_big'};
  // 등장할 때 우는 유닛
  const CALL_SOUND={dog:'bark',cerberus:'growl',cat:'meow',goblin:'laugh_goblin',boneDragon:'roar',observer:'screech'};
  const hitSound=k=>LOOKS.shield.has(k)?'block':LOOKS.big.has(k)?'hit_big':LOOKS.armor.has(k)?'hit_armor':LOOKS.flesh.has(k)?'hit_flesh':'hit_bone';
  const deathSound=k=>DEATH_SOUND[k]||(LOOKS.armor.has(k)&&!['laserKai','darkKnight'].includes(k)||LOOKS.flesh.has(k)?'die_human':'die_bone');
  // 화면 밖에서 나는 소리는 작게, 좌우 위치는 화면 위치대로
  function battleSound(name,x,vol=1,opt={}){
    if(!name||onMain)return;const sx=x-(S?.cameraX||0),off=Math.max(0,-sx,sx-800);if(off>500)return;
    Sound.play(name,{vary:.05,battle:true,...opt,vol:vol*(1-off/700),pan:(sx-400)/400*.55});
  }
  function unitSound(u,k,state,prev,next){
    const now=S.time||0,side=u.enemy||S.enemies.includes(u)?.85:1;
    if(!prev){next.att=u.attack||0;next.flash=u.flashUntil||0;next.stun=u.stunUntil||0;next.barrier=u.barrierUntil||0;return;}
    next.att=u.attack||0;next.due=prev.due;next.flash=u.flashUntil||0;next.stun=u.stunUntil||0;next.barrier=u.barrierUntil||0;next.block=u.blockUntil||0;
    if(state==='death'){if(prev.state!=='death')battleSound(k==='toyHammer'?'die_bone':deathSound(k),u.x,k==='cat'?.8:1,k==='cat'?{rate:.8}:{});return;}
    if(u.phase==='work'){const beat=Math.floor(now/(u.type==='wood'?.42:.51));next.beat=beat;if(prev.beat!==undefined&&beat!==prev.beat)battleSound(u.type==='wood'?'chop':'mine',u.x,.75);return;}
    if(u.phase)return;
    if((u.attack||0)>(prev.att||0)+.03&&u.type!=='pirate'){const late=RELEASE[k]!==undefined?RELEASE[k]*Math.max(.15,u.a||.8):0;next.due=now+late;next.second=!!u.attack2;}else next.second=prev.second;
    if(next.due!==undefined&&now>=next.due){next.due=undefined;if(!(k==='seline'&&u.castKind==='earth'))battleSound((next.second&&ATTACK2_SOUND[k])||ATTACK_SOUND[k],u.x,side*(k==='observer'?.7:1));}
    if((u.flashUntil||0)>(prev.flash||0))battleSound(hitSound(k),u.x,.9);
    if((u.stunUntil||0)>(prev.stun||0)&&u.stunUntil>now)battleSound('stun',u.x);
    if((u.barrierUntil||0)>(prev.barrier||0))battleSound('barrier',u.x);
    if((u.blockUntil||0)>(prev.block||0))battleSound('block',u.x);
    if(state!==prev.state){if(state==='guard'&&u.guardUntil>now)battleSound('block',u.x);else if(state==='jump')battleSound('jump',u.x);else if(state==='skill')battleSound('meow',u.x);}
    if(u.type==='laserKai'){next.charge=u.charge||0;next.beam=u.beamRemaining>0;if(next.charge>=6.9&&!(prev.charge>=6.9))battleSound('laser_charge',u.x);if(next.beam&&!prev.beam)battleSound('laser',u.x);}
  }
  function effectSound(e){
    if(e._s)return;e._s=1;let name=EFFECT_SOUND[e.kind],x=e.x??e.from??400;
    if(e.kind==='cannonBlast')name=e.radius>80?'explosion_big':'explosion';if(e.kind==='slash'&&!e.wave)name=null;
    if(name)battleSound(name,x,EFFECT_VOLUME[e.kind]||1);
  }
  // 성·보스·대사처럼 유닛에 붙지 않은 소리
  let heard={};
  function sceneSound(){
    const now={s:S,ph:S.ph/S.pm,eh:S.bossStage?1:S.eh/S.em,boss:S.bossIntro?.text,isaac:S.isaacSpeech?.text,phase:S.desert?.phase,procession:S.desert?.procession,over:S.over},p=heard;heard=now;if(p.s!==S)return;
    for(const [k,x] of [['ph',CASTLE_X],['eh',enemyBaseX()]]){
      if(now[k]<=0&&p[k]>0)battleSound('collapse',x,1,{battle:false});else if(now[k]<.5&&p[k]>=.5)battleSound('crumble',x,1,{battle:false});else if(now[k]<p[k]-1e-6)battleSound('castle_hit',x,.8);
    }
    if(now.boss&&now.boss!==p.boss){Sound.play('boss');Sound.play('speak',{delay:.9,rate:S.bossIntro.type==='seline'?1.4:S.bossIntro.type==='phil'?1.2:.9});}
    if(now.isaac&&now.isaac!==p.isaac)Sound.play('speak',{rate:1.1});
    if(now.phase!==p.phase&&now.phase){if(now.phase==='reveal')Sound.play('boss');else if(now.phase==='quiz')Sound.play('page');else if(now.phase==='speech'||now.phase==='death')Sound.play('speak',{rate:.75,delay:.1});}
    if(now.procession==='laugh'&&p.procession!=='laugh')Sound.play('laugh');
  }

  // ---------------------------------------------------------------- 유닛 카드
  const BUILD_SECONDS={wood:2.2,coal:2.4,soldier:1.7,warrior:1.7,archer:2.3,crossbow:2.3,shield:2.8,heavyShield:2.8,assault:1.5,darkAssault:1.5,assassin:2,banner:2.5,pirate:2.5};
  const icon=name=>'<img src="'+Art.path('assets/icons/'+name+'.png')+'" alt="">';
  function costHtml(type){const [w,c]=COSTS[type];return (type==='cat'?icon('gold')+'<span>1</span>':'')+icon('wood')+'<span>'+w+'</span>'+(c?icon('coal')+'<span>'+c+'</span>':'');}
  function tierOf(type){return type==='wood'||type==='coal'?'worker':RARE[type]?.tier||NEW_UNITS[type]?.tier||'common';}
  const measure=document.createElement('canvas').getContext('2d'),cards=new Map(),shopBox=q('.unitShop');
  function makeCard(type){
    const slot=document.createElement('div');slot.className='unitSlot';slot.dataset.type=type;
    slot.innerHTML='<button type="button" class="card" style="background-image:url('+Art.path('assets/ui/card-'+tierOf(type)+'.png')+')"><span class="niche"><img class="pt" src="'+portraitOf(type)+'" alt=""><img class="mound" src="'+Art.path('assets/ui/card-mound.png')+'" alt=""></span><span class="nm"></span><span class="cs">'+costHtml(type)+'</span><span class="lv"></span><span class="tm"></span></button><span class="cnt">0</span><span class="grip" role="button" tabindex="0" aria-label="카드 위치 옮기기">'+icon('grip')+'</span>';
    const card={type,slot,button:slot.firstElementChild,count:slot.querySelector('.cnt'),level:slot.querySelector('.lv'),portrait:slot.querySelector('.pt'),time:slot.querySelector('.tm'),name:slot.querySelector('.nm'),last:{}};
    card.name.textContent=cardName(type);measure.font='10px Galmuri9';const wide=measure.measureText(cardName(type)).width-cardName(type).length*.4;if(wide>64)card.name.style.transform='scaleX('+(64/wide).toFixed(3)+')';card.button.setAttribute('aria-label',UNIT_NAMES[type]||cardName(type));
    card.button.addEventListener('click',()=>buy(type));bindCardDrag(slot.querySelector('.grip'),slot,shopBox);return card;
  }
  // 카드 폭에 맞춘 짧은 이름
  function cardName(type){return {wood:'목재 일꾼',coal:'석탄 일꾼',soldier:'스켈레톤병',archer:'궁수',dog:'스켈레톤견'}[type]||UNIT_NAMES[type].replace(/^타락한 /,'타락 ').replace(/^스켈레톤\s*/,'').replace('휴먼','')||UNIT_NAMES[type];}
  function visibleTypes(){const list=['wood','coal',...(profile.loadout||[])],order=profile.cardOrder||[];return list.sort((a,b)=>{const x=order.indexOf(a),y=order.indexOf(b);return (x<0?999:x)-(y<0?999:y);});}
  let cardKey='';
  function syncUnitCards(){
    if(!S)return;const types=visibleTypes(),key=types.join();
    if(key!==cardKey){cardKey=key;for(const t of types)if(!cards.has(t))cards.set(t,makeCard(t));shopBox.replaceChildren(...types.map(t=>cards.get(t).slot));}
    const full=pop()>=S.cap;
    for(const type of types){
      const c=cards.get(type),set=(k,v,fn)=>{if(c.last[k]!==v){c.last[k]=v;fn(v);}},left=S.build[type]||0,total=BUILD_SECONDS[type]||2.5;
      const n=(type==='wood'||type==='coal'?S.workers:S.units).filter(u=>u.type===type&&(u.h===undefined||u.h>0)).length;
      const ex=isEx(type),used=ex&&((S.used[type]||0)>0||left>0),capped=isUnique(type)&&n+(left>0?1:0)>=2,poor=S.wood<COSTS[type][0]||S.coal<COSTS[type][1]||type==='cat'&&profile.gold<1;
      set('n',n,v=>{c.count.textContent=v;});set('off',S.over||S.pause||full&&left<=0||used||capped||left>0,v=>{c.button.disabled=v;});set('poor',poor,v=>c.button.classList.toggle('poor',v));set('busy',left>0,v=>c.button.classList.toggle('busy',v));
      set('lv',RARE[type]?({epic:'에픽',legendary:'전설',ex:'EX'}[RARE[type].tier]||''):type==='wood'||type==='coal'?'일꾼':'Lv.'+(profile.level[type]||1)+' '+Math.floor(profile.xp[type]||0)+'%',v=>{c.level.textContent=v;});
      // 생산 중에는 무덤에서 올라오는 모습으로 진행도를 보여 줍니다.
      set('rise',left>0?Math.max(1,Math.round(36*left/total)):0,v=>{c.portrait.style.transform=v?'translateY('+v+'px)':'';});set('time',left>0?left.toFixed(1)+'초':used?'출전함':capped?'최대':total.toFixed(1)+'초',v=>{c.time.textContent=v;});
    }
  }
  function bindCardDrag(handle,slot,shop){
    let pointer=null;const persist=()=>{profile.cardOrder=[...shop.children].map(e=>e.dataset.type);cardKey=[...shop.children].map(e=>e.dataset.type).join();save();};
    const move=e=>{if(e.pointerId!==pointer)return;e.preventDefault();const list=[...shop.children],target=list.find(el=>{const r=el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right;});if(!target||target===slot)return;shop.insertBefore(slot,list.indexOf(target)>list.indexOf(slot)?target.nextSibling:target);};
    const finish=e=>{if(e.pointerId!==pointer)return;pointer=null;slot.classList.remove('moving');document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',finish);document.removeEventListener('pointercancel',finish);persist();};
    handle.addEventListener('pointerdown',e=>{if(pointer!==null||e.button>0)return;e.preventDefault();e.stopPropagation();pointer=e.pointerId;slot.classList.add('moving');document.addEventListener('pointermove',move,{passive:false});document.addEventListener('pointerup',finish);document.addEventListener('pointercancel',finish);});
    handle.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const to=e.key==='ArrowLeft'?slot.previousElementSibling:slot.nextElementSibling;if(to)shop.insertBefore(slot,e.key==='ArrowLeft'?to:to.nextSibling);persist();handle.focus();});
  }
  // 마우스 휠로도 카드 줄을 넘길 수 있게
  shopBox.addEventListener('wheel',e=>{shopBox.scrollLeft+=e.deltaY||e.deltaX;e.preventDefault();},{passive:false});

  // ---------------------------------------------------------------- 화면 갱신
  const uiLast={};
  function setText(id,v){if(uiLast[id]!==v){uiLast[id]=v;q(id).textContent=v;}}
  function setIcon(id,name){if(uiLast[id]!==name){uiLast[id]=name;q(id+' img').src=Art.path('assets/icons/'+name+'.png');}}
  function setGauge(id,p,width){const w=Math.round(width*Math.max(0,Math.min(1,p||0)));if(uiLast[id]!==w){uiLast[id]=w;q(id).style.width=w+'px';}}
  function bossTitle(){return S.desert?desertName():stageNo===50?'숲의 파수꾼 로빈 훗':stageNo===40?'용병단 · '+S.enemies.filter(e=>MERCENARIES[e.type]&&e.h>0).length+' / 4명':stageNo===30?'테넨제국의 천재소년 필':stageNo===20?'프렌의 수호마법사 셀리네':'원정대장 프라함';}
  function updateUI(){Sound.setMuted(muted);
    setIcon('#soundBtn',muted?'sound-off':'sound-on');if(!S)return;updateGoldUI();setIcon('#pauseBtn',S.pause?'play':'pause');
    q('#cameraControls').classList.toggle('hidden',worldWidth()===800||S.over||!cameraReady());q('#pauseActions').classList.toggle('hidden',!S.pause||S.over);
    setText('#woodText',String(Math.floor(S.wood)));setText('#coalText',String(Math.floor(S.coal)));setText('#popText',pop()+'/'+S.cap);
    setText('#timerText',Math.floor(S.time/60)+':'+String(Math.floor(S.time%60)).padStart(2,'0'));
    setText('#playerHp',Math.ceil(S.ph)+' / '+Math.ceil(S.pm));setGauge('#playerGauge',S.ph/S.pm,178);
    q('#enemyBox').classList.toggle('hidden',!!S.bossStage);q('#bossBanner').classList.toggle('hidden',!S.bossStage);
    if(S.bossStage){setText('#bossName',bossTitle());setText('#bossHp',Math.ceil(S.eh)+' / '+Math.ceil(S.em));setGauge('#bossGauge',S.eh/S.em,308);}
    else{setText('#enemyHp',Math.ceil(S.eh)+' / '+Math.ceil(S.em));setGauge('#enemyGauge',S.eh/S.em,178);}
    if(S.result)q('#resultOverlay').dataset.outcome=S.result.win?'win':'lose';
  }
  let noticeTimer=0;
  function msg(t){const n=q('#notice');n.textContent=t;n.classList.remove('quiet');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.add('quiet'),3200);}
  function updateGoldUI(){ensureGold();setText('#goldText',String(profile.gold));for(const key of Object.keys(POTIONS)){const b=q('#usePotion'+key);b.disabled=!S||S.over||S.pause||profile.potions[key]<=0;b.setAttribute('aria-pressed',S?.selectedPotion===key?'true':'false');setText('#potionCount'+key,String(profile.potions[key]));}}
  function setPause(on){if(!S||S.over)return;if(S.pause!==on)Sound.ui(on?'pause':'resume');S.pause=on;updateUI();}

  // ---------------------------------------------------------------- 편성과 다시 플레이
  function renderLoadout(){
    normalizeLoadout();const box=q('#loadoutChoices'),keep=box.scrollTop;box.innerHTML='';
    const status=t=>q('#loadoutStatus').textContent=t||loadoutCount()+' / 4종 · 일꾼과 EX는 별도';
    for(const type of availableUnits()){const b=document.createElement('button');b.type='button';b.className='chip';b.innerHTML='<img src="'+portraitOf(type)+'" alt=""><span></span>';b.lastElementChild.textContent=cardName(type);b.setAttribute('aria-label',UNIT_NAMES[type]);b.setAttribute('aria-pressed',profile.loadout.includes(type));
      b.addEventListener('click',()=>{if(profile.loadout.includes(type))profile.loadout=profile.loadout.filter(t=>t!==type);else if(isEx(type)||loadoutCount()<4)profile.loadout.push(type);else{status('4종까지만 고를 수 있습니다. 하나를 먼저 빼세요.');return;}b.setAttribute('aria-pressed',profile.loadout.includes(type));status();save();});box.appendChild(b);}
    box.scrollTop=keep;status();
  }
  let replayStage=0;
  function renderReplay(){const stages=[...new Set(profile.clearedStages||[])].sort((a,b)=>a-b);q('#replayBox').classList.toggle('hidden',!stages.length);if(!stages.length)return;if(!stages.includes(replayStage))replayStage=stages.includes(stageNo)?stageNo:stages.at(-1);const i=stages.indexOf(replayStage);q('#replayLabel').textContent=stageLabel(replayStage);q('#replayPrev').disabled=i<=0;q('#replayNext').disabled=i>=stages.length-1;q('#replayPrev').onclick=()=>{replayStage=stages[i-1];renderReplay();};q('#replayNext').onclick=()=>{replayStage=stages[i+1];renderReplay();};}
  q('#replayButton').addEventListener('click',()=>{if(S?.over&&profile.clearedStages?.includes(replayStage)&&commitLoadout())startStage(replayStage);});

  // ---------------------------------------------------------------- 골드 상점
  const LOOT_PAGE=5;
  function selectProduct(key){shopSelection=key;const p=POTIONS[key],price=p?p.price:3;q('#shopDescription').textContent=p?p.name+' · '+p.description.replace('1회용 · ',''):'포션, 골드, 잡템… 운이 아주 좋으면 희귀한 유닛이 나올지도?';q('#confirmGoldBuy').classList.remove('hidden');q('#confirmGoldText').textContent=(p?p.name:'랜덤 가챠')+' '+price+'골드';q('#confirmGoldBuy').disabled=profile.gold<price;for(const k of [...Object.keys(POTIONS),'gacha'])q(k==='gacha'?'#gachaProduct':'#product'+k).setAttribute('aria-pressed',k===key);}
  function renderGoldShop(){
    ensureGold();const owned=Object.entries(LOOT).filter(([k])=>profile.loot[k]>0),pages=Math.max(1,Math.ceil(owned.length/LOOT_PAGE));lootPage=Math.min(lootPage,pages-1);
    q('#lootPageText').textContent=(lootPage+1)+' / '+pages;q('#lootPrev').disabled=lootPage===0;q('#lootNext').disabled=lootPage===pages-1;q('#shopGold').textContent=profile.gold;
    q('#shopInventory').innerHTML=owned.slice(lootPage*LOOT_PAGE,(lootPage+1)*LOOT_PAGE).map(([key,p])=>'<button type="button" class="loot" data-sell="'+key+'" aria-label="'+p.name+' 1개 판매"><img src="'+Art.path('assets/items/'+key+'.png')+'" alt=""><span><b>'+p.name+' ×'+profile.loot[key]+'</b><i>'+icon('gold')+p.price+' · 1개 판매</i></span></button>').join('')||'<p>판매할 전리품이 없습니다.</p>';
    const c=upgradeQuote('castle'),n=upgradeQuote('population');q('#upgradeCastleText').textContent='성 체력 +'+c.amount;q('#upgradeCastlePrice').textContent=c.price;q('#upgradeCastle').disabled=profile.gold<c.price;q('#upgradePopulationText').textContent='최대 인구 +2';q('#upgradePopulationPrice').textContent=n.price;q('#upgradePopulation').disabled=profile.gold<n.price;
    q('#gachaRecords').textContent='보유 포션   레드 '+profile.potions.red+'   블루 '+profile.potions.blue+'   골드 '+profile.potions.gold;q('#confirmGoldBuy').classList.toggle('hidden',!shopSelection);if(shopSelection)q('#confirmGoldBuy').disabled=profile.gold<(POTIONS[shopSelection]?.price||3);
  }
  q('#openGoldShop').addEventListener('click',openGoldShop);q('#closeGoldShop').addEventListener('click',closeGoldShop);q('#confirmGoldBuy').addEventListener('click',()=>purchaseGold(shopSelection));q('#gachaProduct').addEventListener('click',()=>selectProduct('gacha'));for(const key of Object.keys(POTIONS)){q('#product'+key).addEventListener('click',()=>selectProduct(key));q('#usePotion'+key).addEventListener('click',()=>selectPotion(key));}q('#shopInventory').addEventListener('click',e=>{const b=e.target.closest('[data-sell]');if(b)sellLoot(b.dataset.sell);});

  // ---------------------------------------------------------------- 버튼과 단축키
  function openNewGame(){if(S||profile.clearedStages?.length)q('#newGameModal').classList.remove('hidden');else newGame();}
  // 예전 기록이 8-10을 넘어 있으면 8-10 클리어 상태로 되돌립니다.
  function endAtLastStage(){
    profile.clearedStages=(profile.clearedStages||[]).filter(n=>n<=LAST_STAGE);if((profile.frontierResult?.stage||0)>LAST_STAGE)delete profile.frontierResult;if(stageNo<=LAST_STAGE)return;
    if(!allCleared())profile.clearedStages.push(LAST_STAGE);profile.endingSeen=false;stageNo=LAST_STAGE;S.over=true;S.pause=false;S.isReplay=false;S.bossStage=true;S.enemies=[];S.units=[];S.effects=[];S.bossIntro=null;S.cameraX=800;S.unlockQueue=[];S.d=stageData(LAST_STAGE);S.result={win:true,title:'STAGE CLEAR',desc:'8-10까지 모두 돌파했습니다.',xp:''};
  }
  function newGame(){q('#newGameModal').classList.add('hidden');initAudio();profile=freshProfile();replayStage=0;startStage(1);beginChapterStory(true);}
  q('#gameStart').addEventListener('click',openNewGame);q('#newGameYes').addEventListener('click',newGame);q('#newGameNo').addEventListener('click',()=>q('#newGameModal').classList.add('hidden'));
  function setMuted(v){muted=v;q('#soundSetting').checked=!muted;Sound.setMuted(muted);if(!muted)initAudio();updateUI();save();}
  q('#soundBtn').addEventListener('click',()=>setMuted(!muted));q('#soundSetting').addEventListener('change',()=>setMuted(!q('#soundSetting').checked));
  q('#pauseBtn').addEventListener('click',()=>setPause(!S?.pause));q('#resumeButton').addEventListener('click',()=>setPause(false));
  q('#resultMain').addEventListener('click',goMain);q('#mainBtn').addEventListener('click',goMain);q('#pauseMain').addEventListener('click',goMain);q('#continueBtn').addEventListener('click',resume);
  q('#resultRetry').addEventListener('click',()=>{if(commitLoadout())startStage(stageNo);});
  q('#resultNext').addEventListener('click',()=>{if(q('#resultNext').disabled)return;if(allCleared()){Sound.ui('open');showEnding();return;}if(commitLoadout())startStage(S.isReplay||!S.result?.win?frontierStage():stageNo+1);});
  q('#settingsBtn').addEventListener('click',()=>{Sound.ui('open');q('#mainNotice').textContent='진행 상황은 자동으로 저장됩니다.';q('#settingsPanel').classList.remove('hidden');});q('#settingsClose').addEventListener('click',()=>Sound.ui('close')&&0||q('#settingsPanel').classList.add('hidden'));
  q('#exitBtn').addEventListener('click',()=>{save();q('#mainNotice').textContent='저장했습니다. 이 창을 닫으면 게임이 끝납니다.';q('#settingsPanel').classList.remove('hidden');window.close();});
  q('#chapterStory').addEventListener('click',()=>{if(chapterStory&&chapterStory.age>.5)chapterStory.remaining=0;});
  document.addEventListener('keydown',e=>{
    if(e.repeat||e.target.tagName==='INPUT')return;
    if(chapterStory&&(e.key==='Enter'||e.key===' '||e.key==='Escape')){if(chapterStory.age>.5)chapterStory.remaining=0;e.preventDefault();return;}
    if(e.key==='Escape'){if(!q('#newGameModal').classList.contains('hidden')){q('#newGameModal').classList.add('hidden');return;}if(!q('#settingsPanel').classList.contains('hidden')){q('#settingsPanel').classList.add('hidden');return;}if(shopOpen){closeGoldShop();return;}if(!q('#endingScreen').classList.contains('hidden')){closeEnding();return;}}
    if(onMain||!S||S.over)return;
    if(e.key==='Escape'||e.key==='p'||e.key==='P'){setPause(!S.pause);e.preventDefault();}
    else if(!S.pause&&/^[0-9]$/.test(e.key)){const type=visibleTypes()[e.key==='0'?9:Number(e.key)-1];if(type)buy(type);}
    else if(e.key==='ArrowLeft'&&worldWidth()>800&&cameraReady())setCamera((S.cameraX||0)-200);else if(e.key==='ArrowRight'&&worldWidth()>800&&cameraReady())setCamera((S.cameraX||0)+200);
  });

  function chapterName(n){const names=['새벽 평원','황혼의 전장','달빛 황야','가을 평원','겨울 설원','사막 유적','사막 유적','사막 유적','심해 동굴','요새 성벽 앞','숲속 지대','벚꽃 고원','빛의 성역','화산 지대','습지 늪지대'];const i=Math.floor((n-1)/10);return '제'+(i+1)+'장 · '+(names[i]||names[8+(i-8)%7]);}
  const names={1:'죽은 자의 행진',2:'검은 숲',3:'잿빛 탄광',4:'휴먼 초소',5:'왕국 외곽'};
  const DESERT_STATS={sphinx:{hp:6500,d:150,a:1.2,r:50,v:20,def:8},anubis:{hp:7500,d:260,a:2,r:180,v:30,def:5},pharaoh:{hp:12000,d:20,a:1.5,r:200,v:15,def:0},pyramid:{hp:8000,d:0,a:999,r:0,v:0,def:0}};
  const BOSS_STATS={hp:1100,d:70,r:45,v:12,a:1.8,def:5};
  // 8-10이 마지막 스테이지입니다. 각 장의 마지막(1-10, 2-10 … 8-10)이 보스 스테이지입니다.
  const LAST_STAGE=80,BOSS_FIRST_GOLD=10;
  const isBossStage=n=>n%10===0,allCleared=()=>(profile.clearedStages||[]).includes(LAST_STAGE);
  const frontierStage=()=>Math.min(LAST_STAGE,Math.max(0,...(profile.clearedStages||[]))+1);
  function nextLabel(){return allCleared()?'엔딩 보기':S.isReplay||!S.result?.win?frontierLabel():isBossStage(stageNo)?stageLabel(stageNo+1)+' 스테이지로':'다음 스테이지';}
  function stageLabel(n){return (Math.floor((n-1)/10)+1)+'-'+((n-1)%10+1);}
  function stageData(n){const progress=Math.sqrt(Math.max(0,n-1));return{hp:450*.85*(1+.20*progress+.008*Math.max(0,n-1)),player:600,spawn:Math.max(3.5,4.6/(1+.035*progress)),enemyCap:6+Math.min(4,Math.floor(progress)),name:chapterName(n)+(n===8?' · 견습기사 아이작':n===10?' · 원정대장 프라함':n===20?' · 수호마법사 셀리네':n===30?' · 천재소년 필':n===40?' · 용병단과의 결전':n===50?' · 로빈 훗':n===60?' · 스핑크스':n===70?' · 아누비스':n===80?' · 파라오':' · '+((n-1)%10+1)+'번째 전선')}}
  function levelCheck(t){profile.xp[t]??=0;profile.level[t]??=1;while(profile.xp[t]>=100){profile.xp[t]-=100;profile.level[t]++;Sound.play('levelup',{delay:2.3,vol:.8});const next=t==='soldier'?'warrior':t==='archer'?'crossbow':t==='shield'?'heavyShield':t==='assault'?'darkAssault':t==='dog'?'cerberus':t==='crossbow'?'javelin':null;if(next&&profile.level[t]>=(t==='crossbow'?15:t==='dog'||t==='shield'||t==='assault'?7:10)){profile[t==='dog'?'cerberusUnlocked':t==='crossbow'?'javelinUnlocked':t==='soldier'?'evolved':t==='shield'?'shieldEvolved':t==='assault'?'darkUnlocked':'archerEvolved']=true;profile.level[next]=1;profile.xp[next]=0;profile.xp[t]=0;if(t==='dog'||t==='crossbow')evolveField(t,next);break;}}}
  function stats(type){if(type==='cursedHand')return {...NEW_UNITS.cursedHand};
    if(RARE[type])return {...RARE[type]};
    const b=NEW_UNITS[type]|| (type==='pirate'?{hp:130,d:40,r:130,v:30,a:1.8,def:1}:type==='darkAssault'?{hp:260,d:26,r:27,v:55,a:.25,def:2}:type==='banner'?{hp:55,d:0,r:120,v:14.5,a:1,def:0}:type==='heavyShield'?{hp:400,d:0,r:30,v:14*.7,a:1,def:10}:type==='assassin'?{hp:90,d:45,r:30,v:87,a:.7/2.5,def:0}:type==='assault'?{hp:150,d:16,r:27,v:29*1.7,a:.7/2,def:1}:type==='shield'?{hp:225,d:0,r:30,v:14,a:1,def:10}:type==='crossbow'?{hp:115,d:32,r:181.25,v:16.5,a:1.05,def:0}:type==='soldier'?{hp:110,d:18,r:30,v:29,a:.7,def:4}:type==='warrior'?{hp:189.2,d:36,r:36,v:29,a:.7,def:3}:{hp:68,d:17,r:145,v:22,a:1.02,def:0});
    const m=1+Math.max(0,(profile.level[type]||1)-1)*.01; // Add 1% of base HP/damage per level.
    return {...b,hp:b.hp*m,d:b.d*m};
  }
  function mkWorker(type,i){return{type,x:171.5,y:GROUND,phase:'out',wait:0,v:38+(i%3)*2,carry:false,anim:0}}
  function startStage(n){n=Math.max(1,Math.min(LAST_STAGE,n));unlockAdvanced();for(const key of Object.keys(NEW_UNITS)){profile.level[key]??=1;profile.xp[key]??=0;}
    ensureGold();shopOpen=false;q('#goldShop').classList.add('hidden');
    q('#unlockModal').classList.add('hidden');normalizeLoadout();onMain=false;syncMusic();Sound.play('start',{vol:.8});heard={};q('#settingsPanel').classList.add('hidden');stageNo=n; const d=stageData(n);
    S={philSpawned:false,isReplay:(profile.clearedStages||[]).includes(n),cameraX:[40,50,60,70,80].includes(n)?800:0,mercenaryBattle:n===40,bossStage:n===10||n===20||n===40||n===50,bossWakeAt:n===20?20:15,wood:260,coal:n>=3?50:0,souls:0,totalDefeated:0,cap:16+profile.populationBuys*2,ph:d.player+profile.castleBonus,pm:d.player+profile.castleBonus,eh:d.hp,em:d.hp,time:0,pause:false,over:false,spawn:n===20?d.spawn*2:2,
      _clearedAt:0,workers:[mkWorker('wood',0)],units:[],enemies:[],effects:[],activity:emptyActivity(),corpses:[],build:{wood:0,coal:0,soldier:0,archer:0,warrior:0,crossbow:0,shield:0,assault:0,heavyShield:0,assassin:0,banner:0,darkAssault:0,pirate:0},used:{soldier:0,archer:0,warrior:0,crossbow:0,shield:0,assault:0,heavyShield:0,assassin:0,banner:0,darkAssault:0,pirate:0},kills:{soldier:0,archer:0,warrior:0,crossbow:0,shield:0,assault:0,heavyShield:0,assassin:0,banner:0,darkAssault:0,pirate:0},d};
    for(const key of [...Object.keys(RARE),...Object.keys(NEW_UNITS)]){S.build[key]=0;S.used[key]=0;S.kills[key]=0;}
    if(S.bossStage){const b=n===20?{hp:1200,d:45,r:180,v:8,a:1.5,def:0}:BOSS_STATS;S.enemies=[{type:n===20?'seline':'knight',x:650,y:GROUND,h:b.hp,m:b.hp,d:b.d,r:b.r,v:b.v,a:b.a,def:b.def,cd:.1,anim:0,attack:0}];S.eh=b.hp;S.em=b.hp;}
    if(n===40){S.enemies=['parhan','shane','rifren','kon'].map((type,i)=>{const b=MERCENARIES[type];return {type,x:[1210,1300,1390,1470][i],y:GROUND,h:b.hp,m:b.hp,d:b.d,r:b.r,v:b.v,a:b.a,def:b.def,cd:.1,anim:0,attack:0,stationary:true};});S.eh=S.em=9000;S.spawn=999999;}
    if(n===50){S.enemies=[{type:'robinHut',x:1500,y:GROUND,h:8000,m:8000,d:0,v:0,a:99,r:0,def:0},{type:'robin',x:1380,y:GROUND,h:2700,m:2700,d:160,a:1,r:200,v:50,def:3,cd:0,anim:0,attack:0}];S.eh=S.em=2700;S.spawn=999999;beginBossIntro('robin','숲의 파수꾼 로빈 훗','정의의 이름으로!');S.bossIntro.until=S.bossIntro.speechUntil;}
    initDesert(n);
    if(n===10||n===20){S.bossWakeAt=6;beginBossIntro(n===10?'knight':'seline',n===10?'원정대장 프라함':'수호마법사 셀리네',n===10?'하찮은 스켈레톤들이 판을 치는구나..':'이 곳만은 제가 지켜내겠어요!');}
    UI.main.classList.add('hidden'); UI.game.classList.remove('hidden'); UI.overlay.classList.add('hidden');
    UI.stage.textContent=stageLabel(n); UI.sub.textContent=d.name.replace(/^제\d+장 · /,"");
    msg(stageLabel(n)+' 전투 시작! 일꾼으로 자원을 모으고 유닛을 뽑으세요.'); last=performance.now(); updateUI(); save();
  }
  function pop(){return S.workers.length+S.units.length+Object.values(S.build).filter(v=>v>0).length}
  for(const [k,v] of Object.entries({"cat": {"d": 140, "hp": 250}, "ailey": {"hp": 200, "d": 35}, "fallen_kon": {"d": 70, "a": 0.95}, "hero": {"hp": 650, "d": 60}, "darkKnight": {"hp": 900, "d": 50}, "goblin": {"hp": 320, "d": 26}, "fallenIsaac": {"hp": 900, "d": 100, "a": 1.3}, "fallenFraham": {"hp": 1500, "d": 120, "v": 20, "a": 1.5}, "fallenSeline": {"hp": 1300, "d": 70}, "fallenPhil": {"hp": 900}, "fallen_shane": {"hp": 1600, "v": 30, "d": 170}, "boneDragon": {"hp": 1200}}))Object.assign(RARE[k],v);for(const [k,v] of Object.entries({"greatWarrior": {"hp": 320, "d": 70, "a": 1.2}, "javelin": {"hp": 140, "d": 66, "a": 1.35}, "shieldKnight": {"hp": 560}, "captain": {"hp": 200}, "fallen_grunt": {"hp": 220, "d": 30, "def": 2}, "fallen_heavy": {"hp": 300, "d": 75, "v": 20, "def": 2}, "fallen_cavalry": {"hp": 380, "d": 55, "def": 3}, "fallen_apprentice": {"hp": 800, "d": 85, "def": 5}, "fallen_egyptian": {"hp": 330, "d": 38, "def": 2}, "fallen_archer": {"hp": 110, "d": 26}, "fallen_rifle": {"hp": 100, "d": 28}, "fallen_cannon": {"hp": 190, "d": 42}}))Object.assign(NEW_UNITS[k],v);
  const COSTS={wood:[60,0],coal:[80,0],soldier:[100,0],warrior:[125,25],archer:[75,50],crossbow:[100,75],shield:[125,50],heavyShield:[150,100],assault:[75,75],assassin:[50,250],banner:[100,100],darkAssault:[125,125],pirate:[200,75]};
Object.assign(COSTS,Object.fromEntries(Object.entries(NEW_UNITS).map(([k,v])=>[k,v.cost])));
Object.assign(COSTS,Object.fromEntries(Object.entries(RARE).map(([k,v])=>[k,v.cost])));
  Object.assign(COSTS,{"assault": [75, 60], "darkAssault": [125, 90], "assassin": [75, 150], "pirate": [175, 75], "cat": [250, 200], "hero": [300, 225], "darkKnight": [350, 400], "goblin": [150, 75], "fallenIsaac": [300, 150], "fallenFraham": [450, 275], "fallenSeline": [550, 350], "fallenPhil": [1200, 900], "fallen_shane": [450, 250], "boneDragon": [700, 650], "fallenPharaoh": [1400, 1000], "shieldKnight": [225, 140], "fallen_cavalry": [225, 125], "fallen_apprentice": [275, 150], "fallen_egyptian": [150, 70]});
  function afford(type){if(isEx(type)&&((S.used[type]||0)>0||(S.build[type]||0)>0))return false;const cost=COSTS[type];if(!cost)return false;if(isUnique(type)&&(S.units.filter(u=>u.type===type&&u.h>0).length+Number((S.build[type]||0)>0)>=2))return false;if(!['wood','coal'].includes(type)&&(!availableUnits().includes(type)||!profile.loadout?.includes(type)))return false;return S.wood>=cost[0]&&S.coal>=cost[1]&&(type!=='cat'||profile.gold>=1);}
  function buy(type){
    if(!S||onMain||S.pause||S.over)return;
    if(type==='assault'&&!profile.assaultUnlocked||type==='shield'&&!profile.shieldUnlocked||type==='crossbow'&&!profile.archerEvolved||type==='archer'&&profile.archerEvolved)return;
    if(type==='soldier'&&profile.evolved)return;
    if(type==='warrior'&&!profile.evolved)return;
    if(type==='archer'&&!profile.archerUnlocked){msg('스켈레톤궁수는 1-2 클리어 후 해금됩니다.');return}
    if(S.build[type]>0)return;
    if(pop()>=S.cap){Sound.ui('deny');msg('인구 제한에 도달했습니다.');return}
    if(!afford(type)){Sound.ui('deny');msg('자원이 부족합니다.');return}
    if(type==='cat')profile.gold--;S.wood-=COSTS[type][0];S.coal-=COSTS[type][1];
    S.build[type]={wood:2.2,coal:2.4,soldier:1.7,archer:2.3,warrior:1.7,crossbow:2.3,shield:2.8,assault:1.5,heavyShield:2.8,assassin:2,banner:2.5,darkAssault:1.5,pirate:2.5}[type]||2.5; sfx('buy'); msg('생산을 시작했습니다.');
  }
  function finishBuild(type){if(isEx(type)&&(S.used[type]||0)>0)return;
    if(type==='wood'){S.workers.push(mkWorker('wood',S.workers.length));battleSound('spawn',CASTLE_X,.6);}
    else if(type==='coal'){S.workers.push(mkWorker('coal',S.workers.length));battleSound('spawn',CASTLE_X,.6);}
    else{
      battleSound(RARE[type]?'spawn_big':'spawn',CASTLE_X,1);if(CALL_SOUND[type])battleSound(CALL_SOUND[type],CASTLE_X,.8,{delay:.15});const st=stats(type); S.units.push({type,stealthed:['assassin','invisibleSkeleton','cursedHand','fallen_humanAssassin'].includes(type),facing:1,x:250,y:GROUND,anim:0,attack:0,def:st.def,h:st.hp,m:st.hp,d:st.d,r:st.r,v:st.v,a:st.a,cd:.1}); S.used[type]++;
      applySpawnPotion(S.units[S.units.length-1]);const newest=S.units[S.units.length-1];if(type==='fallenSeline'||type==='fallenFraham')newest.wakeAt=S.time+(type==='fallenSeline'?20:15);if(type==='fallenPhil'){newest.phase=1;alliedBurst(newest,200,300);} const spawned=S.units[S.units.length-1];msg(UNIT_NAMES[type]+' 출전!'+(spawned.potion?' · '+POTIONS[spawned.potion].name+' 적용 완료':''));
    }
  }
  function workerTick(w,dt){
    w.anim=(w.anim||0)+dt; const target=w.type==='wood'?45.5:115.5;
    if(w.phase==='out'){
      w.x-=w.v*dt; if(w.x<=target){w.x=target;w.phase='work';w.wait=w.type==='wood'?1.15:1.45}
    } else if(w.phase==='work'){
      w.wait-=dt; if(w.wait<=0){w.phase='back';w.carry=true}
    } else {
      w.x+=w.v*dt; if(w.x>=171.5){w.x=171.5;w.phase='out';w.carry=false;
        if(w.type==='wood'){S.wood+=45;sfx('wood');msg('+45 목재 운반 완료')}
        else{S.coal+=30;sfx('coal');msg('+30 석탄 운반 완료')}
      }
    }
  }
  function enemyStats(type,n=stageNo){if(type==='egyptian')return {hp:200,d:20,a:1,v:30,r:28,def:0};if(type==='humanAssassin')return {hp:130,d:34,a:.9,v:58,r:35,def:0};if(type==='balloon')return {hp:300,d:20,a:1.2,v:23,r:160,def:6};if(type==='scout')return {hp:80,d:0,a:1,v:40,r:0,def:1};
    if(type==='apprentice')return {hp:450,d:45,r:30,v:25,a:1.5,def:3};if(type==='rifle')return {hp:70,d:24,v:22,r:190,def:0,a:1.15};if(type==='cannon')return {hp:130,d:30,v:18,r:140,def:0,a:2.4};
    const m=1+.06*Math.floor((n-1)/10);
    const base={cavalry:{hp:82*2,d:12*3,r:35,v:24*1.5,a:.85},grunt:{hp:82,d:12,r:28,v:24,a:.85},archer:{hp:65,d:14,r:125,v:19,a:1.1},heavy:{hp:82*1.5,d:12*2.5,r:32,v:24*.7,a:.85/.5/1.2},healer:{hp:82*.75,d:0,r:120,v:24*.8,a:.85*5}}[type];
    return {...base,hp:base.hp*m*.85*1.25,d:base.d*m*1.25};
  }
  function enemySprite(type){return {egyptian:'egyptian',sphinx:'sphinx',anubis:'anubis',pharaoh:'pharaoh',robin:'robin',laserKai:'laserKai',shane:'shane',kon:'kon',parhan:'parhan',rifren:'rifren',humanAssassin:'humanAssassin',balloon:'balloon',scout:'scout',apprentice:'isaac',phil:'phil',rifle:'rifle',cannon:'cannon',isaac:'isaac',seline:'seline',cavalry:'knight',knight:'knight',archer:'humanArcher',heavy:'heavy',healer:'healer'}[type]||'human';}
  function baseEnemyWeights(n){
    if(n>=41){const extra=(n>=53?.03:0)+(n>=61?.03:0),m=(.98-extra)/.98;return {grunt:.20*m,apprentice:.02,healer:.10*m,cavalry:.08*m,rifle:.312*m,heavy:.208*m,cannon:.08*m,...(n>=53?{humanAssassin:.03}:{}),...(n>=61?{balloon:.03}:{})};}if(n>=21){const q=Math.min(1,.4+(n-21)*.05);return {grunt:(n>=26?.22:.30)+.312*(1-q),healer:.10,cavalry:.08,rifle:.312*q,heavy:.208,...(n>=26?{cannon:.08}:{})};}
    if(n>=11){const t=Math.min(1,(n-11)/10),grunt=.5-.2*t,healer=.08+.02*t,cavalry=n<15?0:.06+.02*Math.min(1,(n-15)/6),rest=1-grunt-healer-cavalry;return {grunt,healer,cavalry,archer:rest*.6,heavy:rest*.4};}
    const healer=n>=8?.04+(n-8)*(.04/3):0,heavy=n>=5?.08+(n-5)*.012:0,archer=n>=3?.16+(n-3)*.008:0;return {grunt:1-healer-heavy-archer,healer,cavalry:0,archer,heavy};
  }
  function enemyWeights(n){const weights=baseEnemyWeights(n);if(n>=51&&n<=79&&n%10!==0){const fixed=['apprentice','humanAssassin','balloon'],fixedTotal=Object.entries(weights).reduce((sum,[k,v])=>sum+(fixed.includes(k)?v:0),0),scale=(1-fixedTotal-.15)/(1-fixedTotal);for(const k in weights)if(!fixed.includes(k))weights[k]*=scale;return {egyptian:.15,...weights};}return weights;}
  function chooseEnemy(n,roll=Math.random()){let total=0;for(const [type,weight] of Object.entries(enemyWeights(n))){total+=weight;if(roll<total)return type;}return 'grunt';}
  function spawnEnemy(){
    if(S.bossStage&&stageNo!==20)return;
    if(S.enemies.filter(e=>e.h>0).length>=S.d.enemyCap){S.spawn=.8;return;}
    const type=stageNo===20?(Math.random()<.65?'grunt':'healer'):chooseEnemy(stageNo),st=enemyStats(type);
    S.enemies.push({type,stealthed:type==='humanAssassin',facing:-1,x:690,y:GROUND,anim:0,attack:0,h:st.hp,m:st.hp,d:st.d,r:st.r,v:st.v,a:st.a,def:st.def||0,cd:type==='healer'?st.a:.1});
    S.spawn=S.d.spawn*(stageNo===20?2:1)*(.95+Math.random()*.10);
  }
  function healerTick(u,dt){
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,u.cd-dt*(u.buff?1.2:1));
    const wounded=S.enemies.filter(e=>e.h>0&&e.h<e.m&&Math.abs(e.x-u.x)<=u.r).sort((a,b)=>a.h/a.m-b.h/b.m)[0];
    const [foe,dist]=nearest(u,S.units);
    const target=wounded||(foe&&dist<=u.r?u:null);
    if(target){
      u.stationary=true;u.stillTime=(u.stillTime||0)+dt;
      if(u.cd<=0&&u.stillTime>=.2){
        // One pulse uses the primary recipient's 10% maximum health for all targets.
        const amount=Math.min(30,target.m*.14),center=target.x,radius=120;
        for(const e of S.enemies)if(e.h>0&&Math.abs(e.x-center)<=radius)e.h=Math.min(e.m,e.h+amount);
        for(const v of S.units)if(v.h>0&&S.time>=(v.invincibleUntil||0)&&Math.abs(v.x-center)<=radius){if(v.type==='fallenSeline'&&S.time<(v.barrierUntil||0)){v.blockUntil=S.time+.4;continue;}const damage=Math.min(v.h,amount);v.h-=damage;if(v.type==='fallenSeline'&&v.h>0&&Math.random()<.2){v.barrierStart=S.time;v.barrierUntil=S.time+1.5;}rareHitReaction(v,damage);S.activity[v.type].taken+=damage;v.guard=.3;}
        S.effects.push({kind:'holy',x:center,radius,amount,life:1});u.cd=u.a;u.attack=.8;
      }return;
    }
    if(u.attack>0){u.stationary=true;return;}
    u.stationary=true;u.stillTime=0;
    if((!foe||dist>120)&&u.x>362){u.x-=u.v*dt;u.stationary=false;}
  }
  function nearest(u,list){let t=null,d=1e9;for(const v of list){if(v.h<=0||!canTarget(u,v))continue;const z=Math.abs(v.x-u.x);if(z<d){d=z;t=v}}return[t,d]}
  const UNIT_NAMES={soldier:'스켈레톤병',warrior:'스켈레톤 워리어',archer:'스켈레톤궁수',crossbow:'스켈레톤 석궁수',shield:'스켈레톤 방패병',assault:'스켈레톤 돌격병',heavyShield:'스켈레톤 중방패병',assassin:'스켈레톤 암살자',banner:'스켈레톤 기수',darkAssault:'스켈레톤 암흑돌격병',pirate:'스켈레톤 해적'};
Object.assign(UNIT_NAMES,Object.fromEntries(Object.entries(NEW_UNITS).map(([k,v])=>[k,v.name])));
Object.assign(UNIT_NAMES,Object.fromEntries(Object.entries(RARE).map(([k,v])=>[k,v.name])));
  function emptyActivity(){return Object.fromEntries(Object.keys(UNIT_NAMES).map(t=>[t,{damage:0,castle:0,taken:0,blocked:0}]));}
  function availableUnits(){return [profile.evolved?'warrior':'soldier',...(profile.archerUnlocked?[profile.javelinUnlocked?'javelin':profile.archerEvolved?'crossbow':'archer']:[]),...(profile.shieldUnlocked?[profile.shieldEvolved?'heavyShield':'shield']:[]),...(profile.assaultUnlocked?[profile.darkUnlocked?'darkAssault':'assault']:[]),...(profile.assassinUnlocked?['assassin']:[]),...(profile.bannerUnlocked?['banner']:[]),...(profile.pirateUnlocked?['pirate']:[]),...(profile.dogUnlocked?[profile.cerberusUnlocked?'cerberus':'dog']:[]),...(profile.rareUnlocked||[]),...(profile.advancedUnlocked||[])].filter(t=>!((t==='warrior'||t==='soldier'&&profile.evolved)&&profile.advancedUnlocked?.includes('greatWarrior'))&&!(t==='pirate'&&profile.advancedUnlocked?.includes('captain'))&&!(t==='heavyShield'&&profile.advancedUnlocked?.includes('shieldKnight')));}
  function normalizeLoadout(){const available=availableUnits();profile.loadout=(profile.loadout||available).map(t=>(t==='warrior'||t==='soldier'&&profile.evolved)&&profile.advancedUnlocked?.includes('greatWarrior')?'greatWarrior':t==='pirate'&&profile.advancedUnlocked?.includes('captain')?'captain':(t==='shield'||t==='heavyShield')&&profile.advancedUnlocked?.includes('shieldKnight')?'shieldKnight':t==='dog'&&profile.cerberusUnlocked?'cerberus':(t==='crossbow'||t==='archer')&&profile.javelinUnlocked?'javelin':t==='soldier'&&profile.evolved?'warrior':t==='archer'&&profile.archerEvolved?'crossbow':t==='shield'&&profile.shieldEvolved?'heavyShield':t==='assault'&&profile.darkUnlocked?'darkAssault':t).filter((t,i,a)=>available.includes(t)&&a.indexOf(t)===i).filter((t,i,a)=>isEx(t)||a.slice(0,i).filter(x=>!isEx(x)).length<4);if(!profile.loadout.length)profile.loadout=[available[0]];}
  function commitLoadout(){if(!profile.loadout?.length){q('#loadoutStatus').textContent='전투 유닛을 최소 1종 선택하세요.';return false;}save();return true;}
  function knightTick(u,dt){
    if(S.time<(S.bossWakeAt??15)){u.attack=0;return;}
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,u.cd-dt*(u.buff?1.2:1));
    const wave=((u.attackCount||0)+1)%9===0,range=wave?145:u.r,[target,dist]=nearest(u,S.units),castle=Math.abs(u.x-232)<=range+8;
    if((target&&dist<=range)||castle){if(u.cd>0)return;u.attackCount=(u.attackCount||0)+1;u.cd=u.a;u.attack=u.a;const raw=u.d*(wave?2:1),center=target&&dist<=range?target.x:232;
      for(const v of S.units){if(v.h<=0||Math.abs(v.x-center)>(wave?65:38)||Math.abs(v.x-u.x)>range+38)continue;const before=v.h,damage=Math.min(before,Math.max(1,raw-(v.def||0)));hurtSkeleton(v,raw);}
      if(castle&&Math.abs(center-232)<=(wave?65:38))S.ph-=raw;
      if(wave)S.effects.push({kind:'slash',x:u.x,wave:true,life:1});return;
    }
    if(u.attack<=0)u.x-=u.v*dt;
  }
  function updateAuras(dt){for(const u of S.units)if(u.potion){const base=unitStats(u);u.d=base.d*(u.potion==='red'?1.5:1);u.v=base.v*(u.potion==='blue'?1.3:1);}for(const u of S.units)if(u.potion==='gold'&&S.time>=(u.invincibleUntil||0)){delete u.potion;delete u.invincibleUntil;}const bearers=S.units.filter(u=>u.type==='banner'&&u.h>0);for(const u of S.units){u.buffRed=(profile.level.banner||1)>=10;u.buff=u.h>0&&bearers.some(b=>b!==u&&Math.abs(b.x-u.x)<=bannerRange());}for(const b of bearers)S.activity.banner.support=(S.activity.banner.support||0)+dt*S.units.filter(u=>u!==b&&u.h>0&&Math.abs(b.x-u.x)<=bannerRange()).length;}
  function hitMark(u,damage){if(damage<=0||S.time<(u.markAt||0))return;u.markAt=S.time+.16;u.flashUntil=S.time+.06;if(['pyramid','robinHut'].includes(u.type))return;S.effects.push({kind:'hit',x:u.x+(Math.random()*14-7),y:GROUND+(u.lane||0)-airOf(u)-heightOf(u)*(.4+Math.random()*.25),life:.2});}
  function shake(time=.18){S.shakeUntil=Math.max(S.shakeUntil||0,S.time+time);}
  // 화살은 활을 떠나 날아가 맞는 순간에 피해를 줍니다.
  function shootArrow(u,side,target,base,damage,sprite='arrow'){const dir=side==='player'?1:-1,to=target?target.x:base,d=Math.abs(to-u.x);S.effects.push({kind:'balloonArrow',sprite,arc:Math.min(16,d*.08),owner:u,side,from:u.x+dir*14,fromY:GROUND+laneOf(u)-33,to,toY:GROUND-(target&&isAir(target)?150:30),target,age:0,flight:Math.max(.1,d/520),life:3,damage,hit:false});}
  function hurtSkeleton(v,raw){if(v.h<=0||isSheltered(v)||S.time<(v.invincibleUntil||0))return;if(v.type==='fallenSeline'&&S.time<(v.barrierUntil||0)){v.blockUntil=S.time+.4;return;}const reduction=S.time<(v.guardUntil||0)?['fallenIsaac','fallen_apprentice'].includes(v.type)?.2:v.type==='fallen_grunt'?.1:1:1;const damage=Math.min(v.h,Math.max(1,raw-(v.def||0))*reduction);v.h-=damage;hitMark(v,damage);if(v.type==='fallenSeline'&&v.h>0&&Math.random()<.2){v.barrierStart=S.time;v.barrierUntil=S.time+1.5;}rareHitReaction(v,damage);v.guard=.3;S.activity[v.type].taken+=damage;S.activity[v.type].blocked+=Math.max(0,Math.min(raw-damage,v.def||0));}
  function selineTick(u,dt){
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));u.stationary=true;
    if(S.time<(S.bossWakeAt??20))return;
    const orbitX=u.x+Math.cos(S.time*3)*30;
    for(const v of S.units)if(v.h>0&&Math.abs(v.x-orbitX)<=14&&Math.abs(v.x-u.x)<=30&&S.time>=(v.orbitHitAt||0)){hurtSkeleton(v,50);v.orbitHitAt=S.time+1;}
    const earth=(u.shots||0)>=6,range=earth?120:180,[target,dist]=nearest(u,S.units),castle=u.x-232<=range;
    if((target&&dist<=range)||castle){
      if(u.cd>0)return;u.cd=1.5;u.attack=1.5;u.castKind=earth?'earth':'orb';
      if(earth){for(const v of S.units)if(v.h>0&&v.x<=u.x&&v.x>=u.x-120)hurtSkeleton(v,150);if(castle)S.ph-=150;S.effects.push({kind:'earth',x:u.x-60,life:1.2});u.shots=0;}
      else{u.shots=(u.shots||0)+1;const victim=target&&dist<=range?target:null;if(victim&&!victim.magicId)victim.magicId=(S.magicSerial=(S.magicSerial||0)+1);S.effects.push({kind:'orb',x:u.x,from:u.x,targetId:victim?.magicId||null,targetX:victim?victim.x:232,castle:!victim,life:2});}return;
    }
    if(u.attack<=0){u.stationary=false;u.x-=8*dt;}
  }
  function updateMagic(dt){for(const e of S.effects){if(e.kind!=='orb'||e.life<=0)continue;const victim=e.targetId?S.units.find(v=>v.magicId===e.targetId&&v.h>0):null;if(e.targetId&&!victim){e.life=0;continue;}const targetX=victim?victim.x:232,delta=targetX-e.x,step=260*dt;if(Math.abs(delta)<=step){if(victim)hurtSkeleton(victim,45);else if(e.castle)S.ph-=45;e.life=0;}else e.x+=Math.sign(delta)*step;}}
  function refreshPlayerStats(){if(!S)return;for(const u of S.units){const st=unitStats(u),ratio=u.m>0?Math.max(0,u.h/u.m):1;Object.assign(u,{m:st.hp,h:st.hp*ratio,d:st.d*(u.potion==='red'?1.5:1),r:st.r,v:st.v*(u.potion==='blue'?1.3:1),a:st.a,def:st.def});}}
  function hitEnemy(t,raw,attacker){
    if(S.desert&&S.desert.phase!=='fight')return 0;if(t.h<=0||isSheltered(t)||S.time<(t.invincibleUntil||0))return 0;
    if((t.type==='seline'||t.type==='fallenSeline')&&S.time<(t.barrierUntil||0)){t.blockUntil=S.time+.4;return 0;}
    const damage=Math.min(t.h,Math.max(1,raw-(t.def||0))*(S.time<(t.guardUntil||0)?['isaac','apprentice','fallenIsaac','fallen_apprentice'].includes(t.type)?.2:t.type==='grunt'?.1:1:1));t.h-=damage;hitMark(t,damage);if(attacker)t.lootOwner=attacker;rareHitReaction(t,damage);
    if((t.type==='seline'||t.type==='fallenSeline')&&t.h>0&&Math.random()<.2){t.barrierStart=S.time;t.barrierUntil=S.time+1.5;}
    return damage;
  }
  function assassinTick(u,dt){
    u.anim=(u.anim||0)+dt;u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));u.attack=Math.max(0,(u.attack||0)-dt);u.stationary=false;
    const speed=u.v*(u.buff?1.2:1);
    if(u.stealthed){u.facing=1;u.x=Math.min(worldRight(),u.x+speed*dt);if(u.x>=worldRight()){u.stealthed=false;u.facing=-1;}return;}
    u.facing??=-1;if(u.x<=250)u.facing=1;if(u.x>=worldRight())u.facing=-1;
    const dir=u.facing,target=S.enemies.filter(e=>e.h>0&&canTarget(u,e)&&(e.x-u.x)*dir>=0).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];
    if(target&&Math.abs(target.x-u.x)<=u.r){u.stationary=true;if(u.cd<=0){const damage=hitEnemy(target,u.d*(u.buff?1.2:1),u);S.activity.assassin.damage+=damage;if(target.h<=0)S.kills.assassin++;u.cd=u.a;u.attack=u.a;}return;}
    if(!S.bossStage&&Math.abs(u.x-enemyBaseX())<=u.r+8){u.stationary=true;if(u.cd<=0){const damage=Math.min(S.eh,u.d*.35*(u.buff?1.2:1));S.eh-=damage;S.activity.assassin.castle+=damage;u.cd=u.a;u.attack=u.a;}return;}
    if(u.attack<=0)u.x=Math.max(250,Math.min(worldRight(),u.x+dir*speed*dt));
  }
  q('#giveUpButton').addEventListener('click',()=>{if(S&&!onMain&&S.pause&&!S.over){S.pause=false;clearStage(false);}});
  function frontierLabel(){return stageLabel(frontierStage())+' 스테이지';}
  function returnToFrontier(){const highest=Math.max(0,...(profile.clearedStages||[]));if(!highest){startStage(1);return;}const result=profile.frontierResult?.stage===highest?{...profile.frontierResult.result}:{win:true,title:'STAGE CLEAR',desc:stageLabel(highest)+(highest>=LAST_STAGE?' 클리어 · 모든 스테이지를 돌파했습니다.':' 클리어 · 다음 스테이지에 도전하세요.'),xp:''};startStage(highest);S.isReplay=false;S.over=true;S.result=result;S.unlockQueue=[];resume();save();}
  function pirateTick(u,dt){u.anim=(u.anim||0)+dt;u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));u.attack=Math.max(0,(u.attack||0)-dt);
    if(u.pendingBomb){u.pendingBomb.delay-=dt;if(u.pendingBomb.delay<=0){S.effects.push({kind:'bomb',from:u.x,x:u.x,to:u.pendingBomb.to,age:0,flight:.7,life:2,damage:u.d*(u.buff?1.2:1)});delete u.pendingBomb;}return;}
    if(u.attack>0)return;
    const target=S.enemies.filter(e=>e.h>0&&e.x>=u.x&&enemyVisible(e)).sort((a,b)=>a.x-b.x)[0],distance=target?target.x-u.x:enemyBaseX()-u.x;
    if(distance>=0&&distance<=u.r&&(target||!S.bossStage)){if(u.cd<=0){u.pendingBomb={to:target?target.x:enemyBaseX(),delay:.42};u.cd=u.a;u.attack=.7;}return;}u.x+=u.v*(u.buff?1.2:1)*dt;}
  function enemyVisible(e){return !isHidden(e)||S.time<(e.revealedUntil||0)||e.type==='humanAssassin'&&(e.attack||0)>(e.a||.9)-.35;}
  function isHidden(e){return e.stealthed||e.invisible||['humanAssassin','fallen_humanAssassin','invisibleSkeleton','cursedHand'].includes(e.type);}
  function isAir(e){return ['observer','balloon','fallen_balloon'].includes(e.type);}
  function canTarget(u,e){return !isSheltered(e)&&enemyVisible(e)&&(!isAir(e)||isAir(u)||u.r>=100);}
  function updateDetection(){
    for(const list of [S.units,S.enemies])for(const u of list)u.revealedUntil=0;
    for(const u of S.units)if(u.h>0&&['observer','fallen_scout'].includes(u.type))for(const e of S.enemies)if(e.h>0&&Math.abs(e.x-u.x)<=120)e.revealedUntil=S.time+.1;
    for(const e of S.enemies)if(e.h>0&&e.type==='scout')for(const u of S.units)if(u.h>0&&Math.abs(u.x-e.x)<=120)u.revealedUntil=S.time+.1;
  }
  function updateScouts(dt){if(stageNo<47||S.desert)return;S.scoutClock??=10;S.scoutClock-=dt;while(S.scoutClock<=0){S.scoutClock+=10;if(S.units.some(u=>u.h>0&&isHidden(u))&&Math.random()<.5){const st=enemyStats('scout');S.enemies.push({type:'scout',x:enemyBaseX()-10,y:GROUND,h:st.hp,m:st.hp,...st,def:1,cd:0,anim:0,attack:0,facing:-1});}}}
  function newStealthTick(u,side,dt){
    const source=NEW_UNITS[u.type]?.source||u.type,ally=side==='player';if(!['scout','balloon','humanAssassin'].includes(source))return false;
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));const speed=u.v*(u.buff?1.2:1),dir=ally?1:-1;
    if(source==='scout'){u.facing??=dir;if(u.x<=22)u.facing=1;if(u.x>=worldRight())u.facing=-1;u.x=Math.max(22,Math.min(worldRight(),u.x+u.facing*speed*dt));return true;}
    if(source==='humanAssassin')u.stealthed=true;
    const [target,dist]=nearest(u,ally?S.enemies:S.units),base=ally?enemyBaseX():232,castle=(!ally||!S.bossStage)&&Math.abs(base-u.x)<=u.r+8;
    if(target&&dist<=u.r||castle){if(u.cd<=0){u.cd=u.a;u.attack=u.a;
      if(source==='balloon'){for(let archer=0;archer<2;archer++){const victim=target&&dist<=u.r?target:null;S.effects.push({kind:'balloonArrow',owner:u,side,from:u.x+(archer?7:-7),fromY:GROUND-155+(archer?4:0),to:victim?victim.x:base,toY:victim&&isAir(victim)?GROUND-100:GROUND-35,target:victim,age:0,flight:.38,life:.5,damage:u.d*(u.buff?1.2:1),hit:false});}}
      else if(target&&dist<=u.r){if(ally){const damage=hitEnemy(target,u.d*(u.buff?1.2:1),u);S.activity[u.type].damage+=damage;if(target.h<=0)S.kills[u.type]++;}else hurtSkeleton(target,u.d);}else if(ally){const damage=Math.min(S.eh,u.d);S.eh-=damage;S.activity[u.type].castle+=damage;}else S.ph-=u.d;
    }return true;}if(u.attack<=0)u.x+=dir*speed*dt;return true;
  }
  function updateBalloonArrows(dt){for(const e of S.effects)if(e.kind==='balloonArrow'&&!e.hit){e.age+=dt;if(e.target&&e.target.h>0&&!isSheltered(e.target))e.to=e.target.x;if(e.age<e.flight)continue;e.hit=true;e.life=0;if(e.target){if(e.target.h<=0){e.target=(e.side==='player'?S.enemies:S.units).find(v=>v.h>0&&canTarget(e.owner,v)&&Math.abs(v.x-e.to)<=26);if(!e.target)continue;}if(e.side==='player'){const damage=hitEnemy(e.target,e.damage,e.owner);S.activity[e.owner.type].damage+=damage;if(e.target.h<=0)S.kills[e.owner.type]++;}else hurtSkeleton(e.target,e.damage);}else if(e.side==='player'&&!S.bossStage){const damage=Math.min(S.eh,e.damage);S.eh-=damage;S.activity[e.owner.type].castle+=damage;}else if(e.side==='enemy')S.ph-=e.damage;}}
  function observerTick(u,dt){u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));u.facing??=1;u.y=GROUND-78;
    for(const e of S.enemies)if(e.h>0&&Math.abs(e.x-u.x)<=120)e.revealedUntil=S.time+.25;
    const target=S.enemies.filter(e=>e.h>0&&enemyVisible(e)&&Math.abs(e.x-u.x)<=u.r).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];
    if(target&&u.cd<=0){const damage=hitEnemy(target,u.d*(u.buff?1.2:1),u);S.activity.observer.damage+=damage;if(target.h<=0)S.kills.observer++;u.cd=u.a;u.attack=u.a;}
    if(u.x>=worldRight())u.facing=-1;if(u.x<=22)u.facing=1;u.x=Math.max(22,Math.min(worldRight(),u.x+u.facing*u.v*(u.buff?1.2:1)*dt));
  }
  function updateBombs(dt){for(const e of [...S.effects]){if(e.kind!=='bomb'||e.life<=0)continue;e.age+=dt;e.x=e.from+(e.to-e.from)*Math.min(1,e.age/e.flight);if(e.age<e.flight)continue;e.life=0;for(const target of S.enemies){if(target.h<=0||Math.abs(target.x-e.to)>80)continue;const before=target.h,damage=hitEnemy(target,e.damage,{x:e.from});S.activity.pirate.damage+=damage;if(before>0&&target.h<=0)S.kills.pirate++;}if(!S.bossStage&&Math.abs(enemyBaseX()-e.to)<=80){const damage=Math.min(S.eh,e.damage);S.eh-=damage;S.activity.pirate.castle+=damage;}S.effects.push({kind:'blast',x:e.to,life:.6});shake(.14);}}
  function spawnIsaac(){S.isaacSpawned=true;S.isaacIntroShown=true;S.enemies.push({type:'isaac',x:690,y:GROUND,h:650,m:650,d:45,a:1.5,v:25,r:30,def:3,cd:0,anim:0,attack:0,attackCount:0,guardUntil:0});beginBossIntro('isaac','원정대 견습기사 아이작','다 베어주마!');}
  function isaacTick(u,dt){if(S.time<(u.wakeAt||0)||bossIntroActive()){u.stationary=true;u.attack=0;return;}u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);if(S.time<(u.guardUntil||0))return;u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));
    if((u.attackCount||0)>=3&&u.cd<=0){u.guardUntil=S.time+1.5;u.attackCount=0;u.attack=0;return;}
    const [target,dist]=nearest(u,S.units),castle=Math.abs(u.x-232)<=u.r+8;
    if((target&&dist<=u.r)||castle){if(u.cd<=0){if(target&&dist<=u.r)hurtSkeleton(target,45);else S.ph-=45;u.attackCount=(u.attackCount||0)+1;u.cd=1.5;u.attack=1.5;}return;}
    if(u.attack<=0)u.x-=25*dt;
  }
  function unitMargin(u){const type=RARE[u.type]?.source||NEW_UNITS[u.type]?.source||u.type;return type==='boneDragon'?90:type==='balloon'?50:type==='knight'?55:type==='robin'?25:22;}
  function clampUnit(u){const margin=unitMargin(u);u.x=Math.max(margin,Math.min(worldWidth()-margin,Number.isFinite(u.x)?u.x:margin));}
  function combatTick(u,side,dt){clampUnit(u);const beforeX=u.x;updateSpearWindup(u,dt);combatStep(u,side,dt);clampUnit(u);u.stationary=u.x===beforeX;}
  function updateSpearWindup(u,dt){const pending=u.spearWindup;if(!pending)return;if(u.h<=0||S.time<(u.stunUntil||0)){delete u.spearWindup;return;}pending.elapsed+=dt;if(pending.elapsed+1e-8>=pending.release){launchSpear(u,shotTarget(pending.targetId,pending.targetX));delete u.spearWindup;}}
  function aimSpear(u,target){u.spearWindup={targetId:targetIdentity(target),targetX:target?.x??enemyBaseX(),elapsed:0,release:u.a*.75};}
  function targetIdentity(u){if(!u)return null;if(!u.unitId)u.unitId=(S.nextUnitId=(S.nextUnitId||0)+1);return u.unitId;}
  function shotTarget(id,x){return id?[...S.units,...S.enemies].find(u=>u.unitId===id)||{h:0,x}:null;}
  function combatStep(u,side,dt){if(desertCombat(u,dt,side))return;if(u.type==='robinHut')return;if(u.h>0&&!(S.time<(u.stunUntil||0))){if(u.type==='laserKai'){laserTick(u,dt);return;}if(u.type==='robin'||u.type==='fallenRobin'){robinTick(u,side,dt);return;}}if(u.h<=0||S.time<(u.stunUntil||0))return;if(mercenaryTick(u,side,dt))return;if(newStealthTick(u,side,dt))return;if(u.type==='observer'&&side==='player'){observerTick(u,dt);return;}if(advancedTick(u,side,dt))return;
    if(u.h<=0)return;if(u.type==='rifle'||u.type==='cannon'){gunnerTick(u,dt);return;}if(u.type==='grunt'&&stageNo>=17){gruntTick(u,dt);return;}if(u.type==='isaac'||u.type==='apprentice'){isaacTick(u,dt);return;}if(side==='player'&&RARE[u.type]){rareTick(u,dt);return;}if(side==='player'&&u.type==='pirate'){pirateTick(u,dt);return;}if(side==='player'&&u.type==='assassin'){assassinTick(u,dt);return;}if(u.type==='seline'){selineTick(u,dt);return;}if(u.type==='knight'){knightTick(u,dt);return;}if(u.type==='knight'&&S.time<(S.bossWakeAt??15)){u.anim=0;u.attack=0;return;}if(side==='enemy'&&u.type==='healer'){healerTick(u,dt);return;}u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.guard=Math.max(0,(u.guard||0)-dt);u.cd=Math.max(0,u.cd-dt*(u.buff?1.2:1));
    const foes=side==='player'?S.enemies:S.units,[t,dist]=nearest(u,foes),base=side==='player'?enemyBaseX():232,bd=Math.abs(base-u.x);
    const stationaryRanged=side==='player'&&(u.type==='archer'||u.type==='crossbow'||u.type==='javelin');
    if(stationaryRanged){
      const canAim=(t&&dist<=u.r)||(!S.bossStage&&bd<=u.r+8);
      if(canAim){u.stationary=true;u.stillTime=(u.stillTime||0)+dt;if(u.stillTime<.15)return;}
      else if(u.attack>0){u.stationary=true;return;}
      else{u.stationary=false;u.stillTime=0;}
    }
    if(t&&dist<=u.r){
      if(u.type==='shield'||u.type==='heavyShield'||u.type==='banner'){u.guard=.2;return;}
      if(u.cd<=0&&['archer','crossbow'].includes(u.type)){shootArrow(u,side,t,base,u.d*(u.buff?1.2:1),u.type==='crossbow'?'bolt':'arrow');u.cd=u.a;u.attack=u.a;return;}
      if(u.cd<=0){const before=Math.max(0,t.h),raw=u.d*(u.buff?1.2:1),damage=u.type==='javelin'?(aimSpear(u,t),0):hitEnemy(t,raw,side==='player'?u:null);u.cd=u.a;u.attack=u.a;
        if(side==='player'){S.activity[u.type].damage+=damage;sfx(u.type==='archer'||u.type==='crossbow'?'arrow':'sword');if(before>0&&t.h<=0)S.kills[u.type]++;}
        else {S.activity[t.type].taken+=damage;S.activity[t.type].blocked+=Math.min(before,Math.max(0,raw-Math.max(1,raw-(t.def||0))));t.guard=.3;}
      }return;
    }
    if((side==='enemy'||!S.bossStage)&&bd<=u.r+8){if(u.type==='shield'||u.type==='heavyShield'||u.type==='banner')return;if(u.cd<=0&&['archer','crossbow'].includes(u.type)){shootArrow(u,side,null,base,u.d*(u.buff?1.2:1),u.type==='crossbow'?'bolt':'arrow');u.cd=u.a;u.attack=u.a;return;}if(u.cd<=0){if(side==='player'){const damage=u.type==='javelin'?(aimSpear(u,null),0):Math.min(S.eh,u.d*(u.buff?1.2:1));S.eh-=damage;S.activity[u.type].castle+=damage;sfx(u.type==='archer'||u.type==='crossbow'?'arrow':'sword');}else S.ph-=u.d;u.cd=u.a;u.attack=u.a;}return;}
    u.x+=(side==='player'?1:-1)*u.v*(u.buff?1.2:1)*dt;
  }
  function evolveField(from,to){for(const u of S.units)if(u.type===from){const st=stats(to);u.type=to;u.h=st.hp*u.h/u.m;u.m=st.hp;u.d=st.d*(u.potion==='red'?1.5:1);u.r=st.r;u.v=st.v*(u.potion==='blue'?1.3:1);u.a=st.a;u.def=st.def;}S.build[to]=Math.max(S.build[to]||0,S.build[from]||0);S.build[from]=0;if(profile.loadout)profile.loadout=profile.loadout.map(t=>t===from?to:t);}
  function xpGain(type){if(RARE[type])return 0;
    if(!S.used[type])return 0;
    const a=S.activity[type];
    const contribution=a.damage/35+a.castle/50+(a.support||0)/12+S.kills[type]*5+(a.taken+a.blocked)/35;
    // Positive diminishing marginal reward; each new stage starts its own activity ledger.
    return Math.floor(((type==='shield'||type==='heavyShield')?3:1)*(10+Math.floor(50*Math.log1p(Math.max(0,contribution)/50)))*(S.isReplay?.5:1));
  }
  let chapterStory=null;
  function beginChapterStory(opening=false){
    const path=window.GAME_ASSETS.stories?.[opening?'start':stageNo];if(!path)return false;Sound.play('page',{delay:opening?0:.1});
    const panel=q('#chapterStory'),image=q('#chapterStoryImage');image.src=Art.path(path);
    chapterStory={state:S,age:0,remaining:5,image,opening};panel.setAttribute('aria-label',opening?'게임 시작 이야기':'챕터 클리어');q('#chapterStoryText').textContent='화면을 누르면 넘어갑니다';panel.classList.remove('hidden');UI.overlay.classList.add('hidden');return true;
  }
  function tickChapterStory(dt){if(!chapterStory)return;const story=chapterStory;
    if(story.state!==S||onMain){q('#chapterStory').classList.add('hidden');chapterStory=null;return;}
    if(!story.image.complete)return;
    story.remaining-=dt;story.age+=dt;if(story.remaining>0)return;
    q('#chapterStory').classList.add('hidden');chapterStory=null;if(!story.opening){UI.overlay.classList.remove('hidden');showUnlock();}
  }
  function clearStage(win){
    if(S.over)return;const previouslyAvailable=availableUnits(); S.over=true;S._clearedAt=performance.now();
    if(win){
      if(S.result){for(const key of ['desc','xp'])S.result[key]=S.result[key]?.replace(/해골\s*궁수/g,'스켈레톤궁수');}if(profile.frontierResult?.result){for(const key of ['desc','xp'])profile.frontierResult.result[key]=profile.frontierResult.result[key]?.replace(/해골\s*궁수/g,'스켈레톤궁수');}
    S.isaacSpawned??=S.enemies.some(e=>e.type==='isaac');
    profile.pirateUnlocked??=(stageNo>24||(stageNo===24&&S.result?.win));S.isReplay??=false;for(const e of S.enemies)if(e.type==='healer')e.r=120;if(S.result)S.result.xp=S.result.xp.replace(/<div class="xpBreakdown">활약이 많아질수록.*?<\/div>/g,'');
    profile.clearedStages??=[];const firstClear=!profile.clearedStages.includes(stageNo),bossGold=firstClear&&isBossStage(stageNo)?BOSS_FIRST_GOLD:0;if(firstClear)profile.clearedStages.push(stageNo);if(bossGold){ensureGold();profile.gold+=bossGold;Sound.play('coins',{delay:1.6});}
      if(!profile.dogUnlocked&&Math.random()<.01){profile.dogUnlocked=true;profile.level.dog=1;profile.xp.dog=0;}
      const gains={},before={soldier:profile.evolved,archer:profile.archerEvolved,shield:profile.shieldEvolved,assault:profile.darkUnlocked},unlocks=[];
      const earned=Object.keys(UNIT_NAMES).filter(t=>!RARE[t]&&!NEW_UNITS[t]?.summonOnly&&S.used[t]>0&&!(t==='soldier'&&before.soldier)&&!(t==='archer'&&before.archer)&&!(t==='shield'&&before.shield)&&!(t==='assault'&&before.assault)&&!(t==='dog'&&profile.cerberusUnlocked)&&!(t==='crossbow'&&profile.javelinUnlocked));
      for(const t of earned){gains[t]=xpGain(t);profile.xp[t]+=gains[t];levelCheck(t);}
      if(!before.soldier&&profile.evolved){evolveField('soldier','warrior');unlocks.push('스켈레톤 워리어 해금! 병사 Lv.10 → 워리어 Lv.1');}
      if(!before.archer&&profile.archerEvolved){evolveField('archer','crossbow');unlocks.push('스켈레톤 석궁수 해금! 궁수 Lv.10 → 석궁수 Lv.1');}
      if(!before.assault&&profile.darkUnlocked){evolveField('assault','darkAssault');unlocks.push('돌격병 Lv.7 → 암흑돌격병 Lv.1로 진화!');}
      if(!before.shield&&profile.shieldEvolved){evolveField('shield','heavyShield');unlocks.push('중방패병 해금! 방패병 Lv.7 → 중방패병 Lv.1');}
      if(stageNo>=24&&!profile.pirateUnlocked){profile.pirateUnlocked=true;unlocks.push('스켈레톤 해적 해금! 폭탄으로 범위 공격을 합니다.');}
      if(stageNo>=19&&!profile.bannerUnlocked){profile.bannerUnlocked=true;unlocks.push('스켈레톤 기수 해금! 주변 아군 공격력·공격속도·이동속도 +20%');}
      if(stageNo>=15&&!profile.assassinUnlocked){profile.assassinUnlocked=true;unlocks.push('스켈레톤 암살자 해금!');}
      if(stageNo>=2&&!profile.archerUnlocked){profile.archerUnlocked=true;unlocks.push('스켈레톤궁수 해금! 이제 궁수를 생산할 수 있습니다.');}
      if(stageNo>=9&&!profile.assaultUnlocked){profile.assaultUnlocked=true;unlocks.push('스켈레톤 돌격병 해금! 빠른 이동과 연속 공격으로 돌격합니다.');}
      if(stageNo>=5&&!profile.shieldUnlocked){profile.shieldUnlocked=true;unlocks.push('스켈레톤 방패병 해금! 공격 없이 전선을 지키는 수비 유닛입니다.');}
      unlockAdvanced();refreshPlayerStats();sfx('win');UI.rDesc.textContent=(isBossStage(stageNo)?(S.desert?desertName():stageNo===50?'로빈 훗':stageNo===40?'용병단':stageNo===30?'필':stageNo===20?'셀리네':'원정대장 프라함')+([10,30,40,50].includes(stageNo)?'을':'를')+' 쓰러뜨렸습니다!'+(stageNo<LAST_STAGE?'\n':' 올 클리어!\n')+(bossGold?'첫 클리어 보상 골드 +'+bossGold+'\n':''):'')+(unlocks.length?unlocks.join('\n'):isBossStage(stageNo)?'':'적의 성을 무너뜨렸습니다!');
      UI.xp.innerHTML=earned.map(t=>{const a=S.activity[t];return '<div>'+UNIT_NAMES[t]+' EXP +'+gains[t]+'</div><div class="xpBreakdown">피해 '+Math.floor(a.damage)+' · 성 피해 '+Math.floor(a.castle)+' · 처치 '+S.kills[t]+' · 받은/막은 피해 '+Math.floor(a.taken+a.blocked)+'</div>';}).join('');
      q('#resultNextText').textContent=nextLabel();q('#resultNext').disabled=false;
    } else {
      for(const w of S.workers)S.corpses.push({...w,death:0});S.workers=[];sfx('lose'); UI.rDesc.textContent='언데드 성이 파괴되었습니다.'; UI.xp.textContent='패배 시 경험치는 획득하지 않습니다.';
      q('#resultNextText').textContent=nextLabel();q('#resultNext').disabled=false;
    }
    const newlyAvailable=win?availableUnits().filter(t=>!previouslyAvailable.includes(t)):[];normalizeLoadout();for(const type of newlyAvailable)if((isEx(type)||loadoutCount()<4)&&!profile.loadout.includes(type))profile.loadout.push(type);S.unlockQueue=[...new Set([...(S.unlockQueue||[]),...newlyAvailable])];
    S.result={win,title:win?'STAGE CLEAR':'DEFEAT',desc:UI.rDesc.textContent.trim(),xp:UI.xp.innerHTML};q('#resultNextText').textContent=nextLabel();fitResult();if(win&&!S.isReplay&&stageNo>=(profile.frontierResult?.stage||0))profile.frontierResult={stage:stageNo,result:{...S.result}}; UI.overlay.classList.remove('hidden');renderLoadout();renderReplay();if(win&&stageNo===LAST_STAGE&&firstEnding())showEnding();else if(!(win&&beginChapterStory()))showUnlock(); updateUI();save();
  }
  // 글이 길면 작은 글꼴로 바꿔 비석 안에 다 들어가게 합니다.
  function fitResult(){const e=q('#resultDesc');e.classList.toggle('long',e.textContent.split('\n').reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/23)),0)>5);}
  // ---- 올 클리어
  const firstEnding=()=>{if(profile.endingSeen)return false;profile.endingSeen=true;return true;};
  function showEnding(){
    const units=availableUnits(),best=units.filter(t=>!RARE[t]).sort((a,b)=>(profile.level[b]||1)-(profile.level[a]||1))[0];
    q('#endingStats').innerHTML=[['돌파한 스테이지',LAST_STAGE+' / '+LAST_STAGE],['함께한 유닛',units.length+'종'],['가장 높은 레벨',best?cardName(best)+' Lv.'+(profile.level[best]||1):'-'],['남은 골드',profile.gold]].map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('');
    q('#endingScreen').classList.remove('hidden');Sound.play('win',{delay:S?._clearedAt&&performance.now()-S._clearedAt<1500?1.4:.1});save();
  }
  function closeEnding(){q('#endingScreen').classList.add('hidden');}
  q('#endingMain').addEventListener('click',()=>{closeEnding();goMain();});q('#endingBack').addEventListener('click',()=>{closeEnding();showUnlock();});
  function isEx(type){return RARE[type]?.tier==='ex';}
  function loadoutCount(){return (profile.loadout||[]).filter(t=>!isEx(t)).length;}
  function isSheltered(u){return !!u&&u.hiddenUntil!==undefined;}
  function specialHitReaction(u,damage){if(damage<=0)return;if(u.type==='laserKai'&&u.charge>0){u.charge=0;u.attack=0;}if((u.type==='robin'||u.type==='fallenRobin')&&u.h>0&&u.retreatTo===undefined&&!isSheltered(u)&&Math.random()<.15){const dir=u.type==='robin'?1:-1;u.retreatTo=Math.max(unitMargin(u),Math.min(worldWidth()-unitMargin(u),u.x+dir*400));u.attack=0;delete u.jumpAge;delete u.robinShot;}}
  function laserTick(u,dt){u.anim=(u.anim||0)+dt;u.stationary=true;if(u.beamRemaining>0){const elapsed=Math.min(dt,u.beamRemaining);u.beamRemaining=Math.max(0,u.beamRemaining-elapsed);u.beamClock=(u.beamClock||0)+elapsed;while(u.beamClock>=.5-1e-8){u.beamClock-=.5;for(const e of S.enemies)if(e.h>0&&!isSheltered(e)&&e.x>=u.x&&e.x<=u.x+500){const dealt=hitEnemy(e,u.d,u);if(S.activity[u.type])S.activity[u.type].damage+=dealt;}if(!S.bossStage&&enemyBaseX()>=u.x&&enemyBaseX()<=u.x+500)S.eh=Math.max(0,S.eh-u.d);}if(!u.beamRemaining){u.charge=0;u.attack=0;}return;}
    const target=S.enemies.find(e=>e.h>0&&canTarget(u,e)&&e.x>=u.x&&e.x-u.x<=200),castle=!S.bossStage&&enemyBaseX()-u.x<=200;
    if(target||castle||u.charge>0){u.charge=(u.charge||0)+dt;if(u.charge>=8-1e-8){u.charge=0;u.beamRemaining=8;u.beamClock=0;}return;}u.x=Math.min(worldRight(),u.x+u.v*dt);u.stationary=false;
  }
  function robinBow(u,enemy){return {x:u.x+(enemy?-15:15),y:GROUND-20-(u.jumpAge!==undefined?Math.sin(Math.min(1,u.jumpAge/.5)*Math.PI)*40:0)};}
  function updateRobinShot(u,side,dt){const shot=u.robinShot;if(!shot)return;shot.elapsed+=dt;if(shot.elapsed+1e-8<shot.release)return;delete u.robinShot;const target=shotTarget(shot.targetId,shot.toX);const origin=robinBow(u,side==='enemy');S.effects.push({kind:'balloonArrow',from:origin.x,to:shot.toX,fromY:origin.y,toY:GROUND-(target&&isAir(target)?118:28),age:0,flight:Math.max(.08,Math.abs(shot.toX-origin.x)/650),life:3,target,side,owner:u,damage:shot.damage});}
  function robinTick(u,side,dt){const enemy=side==='enemy',dir=enemy?-1:1;u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt);const hut=enemy?S.enemies.find(e=>e.type==='robinHut'&&e.h>0):null,home=enemy?hut?.x:250,homeAlive=enemy?!!hut:S.ph>0;
    if(isSheltered(u)){u.stationary=true;if(!homeAlive||S.time>=u.hiddenUntil){if(homeAlive)u.h=Math.min(u.m,u.h+500);delete u.hiddenUntil;u.x=homeAlive?home+dir*45:u.x;u.cd=.5;}return;}
    if(u.retreatTo!==undefined){u.stationary=false;u.retreatTo=Math.max(unitMargin(u),Math.min(worldWidth()-unitMargin(u),u.retreatTo));const back=-dir,step=180*dt;u.x+=back*Math.min(step,Math.abs(u.retreatTo-u.x));if(homeAlive&&((enemy&&u.x>=home-12)||(!enemy&&u.x<=home+12))){u.x=home;u.hiddenUntil=S.time+3;delete u.retreatTo;return;}if(Math.abs(u.x-u.retreatTo)<.01)delete u.retreatTo;return;}
    if(u.jumpAge!==undefined){u.jumpAge+=dt;u.x=Math.max(22,Math.min(worldRight(),u.jumpStart-dir*100*Math.min(1,u.jumpAge/.5)));updateRobinShot(u,side,dt);if(u.jumpAge>=.5)delete u.jumpAge;return;}
    updateRobinShot(u,side,dt);
    const foes=(enemy?S.units:S.enemies).filter(e=>e.h>0&&canTarget(u,e)).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x));const target=foes[0],distance=target?Math.abs(target.x-u.x):Infinity,base=enemy?232:enemyBaseX(),castle=(enemy||!S.bossStage)&&Math.abs(base-u.x)<=u.r;
    u.stationary=false;if(distance<=u.r||castle){u.stationary=true;if(u.cd<=0){const jump=Math.random()<.10;u.cd=u.a;u.attack=u.a;if(jump){u.jumpAge=0;u.jumpStart=u.x;}const hit=target&&distance<=(jump?300:u.r)?target:null,toX=hit?hit.x:base;u.robinShot={targetId:targetIdentity(hit),toX,elapsed:0,release:jump?.25:u.a*.5,damage:jump?(enemy?800:400):u.d};}return;}
    if(u.attack<=0)u.x=Math.max(22,Math.min(worldRight(),u.x+dir*u.v*dt));
  }
  function update(dt){
    if(!S||onMain||S.pause||S.over||chapterStory?.opening)return; S.time+=dt;if(desertIntroTick(dt))return;mercenaryCamera();if(bossIntroActive())return;updateMercenaryShots(dt);if(stageNo===8&&!S.isaacSpawned&&S.time>=15){spawnIsaac();}S.effects=S.effects.filter(e=>(e.life-=dt)>0);
    for(const w of S.workers){workerTick(w,dt);clampUnit(w);}
    for(const k of Object.keys(S.build)){if(S.build[k]>0){S.build[k]-=dt;if(S.build[k]<=0){S.build[k]=0;finishBuild(k)}}}
    updateAdvancedEffects(dt);updateDragonFear(dt);updateSpears(dt);updateShells(dt);updateBombs(dt);updateMagic(dt);S.spawn-=dt; if(S.spawn<=0)spawnEnemy();
    updateScouts(dt);updateDetection();updateBalloonArrows(dt);updateAuras(dt);updateDesertEffects(dt);for(const u of S.units)combatTick(u,'player',dt); for(const e of S.enemies)combatTick(e,'enemy',dt);
    desertDeaths();for(const e of S.enemies)if(e.h<=0){if(transformUnit(e))continue;if(e.type==='cannon'&&!e.deathBurst){e.deathBurst=true;cannonBlast(e.x,80,40);}awardDrop(e);}
    for(const u of [...S.units])if(u.h<=0){if(u.type==='invisibleSkeleton'&&!u.handsDropped){u.handsDropped=true;for(const offset of [-5,5]){const st=stats('cursedHand');S.units.push({type:'cursedHand',handSide:offset<0?'left':'right',stealthed:true,x:u.x+offset,y:GROUND,h:st.hp,m:st.hp,d:st.d,r:st.r,a:st.a,v:st.v,def:st.def,cd:.1,anim:0,attack:0});S.used.cursedHand=(S.used.cursedHand||0)+1;}}if(transformUnit(u))continue;if(u.type==='fallen_cannon'&&!u.deathBurst){u.deathBurst=true;alliedBurst(u,80,40);}}for(const list of [S.units,S.enemies])for(const u of list)if(u.h<=0&&!['robinHut','pyramid'].includes(u.type)){const c={...u,death:0,enemy:list===S.enemies};delete c.flashUntil;delete c.buff;S.corpses.push(c);S.effects.push({kind:'dust',x:u.x,y:GROUND+(u.lane||0)+2,life:.35});}
    S.corpses=S.corpses.filter(u=>(u.death+=dt)<1.3);
    if(S.desert){S.eh=S.enemies.reduce((v,e)=>v+(DESERT_STATS[e.type]?Math.max(0,e.h):0),0);if(S.desert.deathAt||S.desert.coffinAt)S.eh=Math.max(1,S.eh);}else if(stageNo===40&&S.mercenaryBattle){S.eh=S.enemies.reduce((sum,e)=>sum+(MERCENARIES[e.type]?Math.max(0,e.h):0),0);}else if(S.bossStage){const boss=S.enemies.find(e=>e.type===(stageNo===50?'robin':stageNo===30?'phil':stageNo===20?'seline':'knight'));S.eh=boss?Math.max(0,boss.h):0;}
    S.units=S.units.filter(v=>v.h>0); S.enemies=S.enemies.filter(v=>v.h>0); S.ph=Math.max(0,S.ph); S.eh=Math.max(0,S.eh);
    if(S.eh<=0&&stageNo===30&&!S.philSpawned)spawnPhil();else if(S.eh<=0)clearStage(true); else if(S.ph<=0)clearStage(false);
  }
  function migrate(version){
    for(const u of [...S.units,...S.enemies]){if(u.type==='fallenAnubis'&&u.d===800)u.d=560;const summoned=stageNo===80&&['sphinx','anubis'].includes(u.type);const boss=S.enemies.includes(u)?DESERT_STATS[u.type]||(u.type==='knight'&&stageNo===10?BOSS_STATS:u.type==='seline'?{hp:1200}:u.type==='robin'?{hp:2700}:u.type==='phil'?{hp:u.phase===2?900:1000}:null):null,max=boss?Math.round(boss.hp*(summoned?.3:1)):u.type==='fallenSphinx'?4725:0;if(boss?.def!==undefined)Object.assign(u,{d:boss.d,r:boss.r,def:boss.def});if(boss&&!S.desert&&u.m!==max){S.em=max;S.eh=Math.min(S.eh,max);}if(boss&&u.type==='robin')u.d=160;if(boss&&u.type==='phil'&&u.phase===2){u.d=50;u.a=0.45;}if(summoned)u.pharaohSummoned=true;if(max&&u.m!==max){u.h=max*Math.max(0,u.h/u.m);u.m=max;}}if(S.desert){S.eh=S.enemies.reduce((sum,u)=>sum+(['sphinx','anubis','pharaoh','pyramid'].includes(u.type)?Math.max(0,u.h):0),0);S.em=Math.max(S.eh,S.enemies.reduce((sum,u)=>sum+(['sphinx','anubis','pharaoh','pyramid'].includes(u.type)?u.m:0),0));}
    if(S.bossIntro?.type==='isaac'){const old=S.bossIntro;const u=S.enemies.find(e=>e.type==='isaac');if(u)u.wakeAt=old.speechUntil;S.isaacSpeech={...old,until:old.speechUntil};delete S.bossIntro;}
    if(stageNo===8&&!S.over&&!S.isaacIntroShown&&S.enemies.some(e=>e.type==='isaac'&&e.h>0)){S.isaacIntroShown=true;beginBossIntro('isaac','원정대 견습기사 아이작','다 베어주마!');}
    if(!S.over&&S.bossIntroVersion!==48){if(stageNo===10||stageNo===20){beginBossIntro(stageNo===10?'knight':'seline',stageNo===10?'원정대장 프라함':'수호마법사 셀리네',stageNo===10?'하찮은 스켈레톤들이 판을 치는구나..':'이 곳만은 제가 지켜내겠어요!');S.bossWakeAt=S.bossIntro.until;}else if(stageNo===30&&S.philSpawned){const boss=S.enemies.find(e=>e.type==='phil'&&e.h>0);if(boss)beginBossIntro('phil','필',boss.phase===2?'아직 끝이 아니야..!':'따분한 참이었는데 잘됐군..');}}
    for(const e of S.enemies){if(MERCENARIES[e.type]){const b=MERCENARIES[e.type],ratio=e.m>0?e.h/e.m:1;Object.assign(e,{h:b.hp*ratio,m:b.hp,d:b.d,r:b.r,v:b.v,a:b.a,def:b.def});}}
    for(const u of S.units)if(['fallenIsaac','fallenSeline','fallen_shane','fallen_kon','fallen_parhan','fallen_rifren'].includes(u.type)){const b=stats(u.type),ratio=u.m>0?u.h/u.m:1;Object.assign(u,{h:b.hp*ratio,m:b.hp,d:b.d*(u.potion==='red'?1.5:1),r:b.r,v:b.v*(u.potion==='blue'?1.3:1)});}
    for(const u of S.units)if(u.type==='toyHammer'||u.type==='fallenRobin'||u.type==='laserKai'||u.type==='goblin'||u.type==='observer'){const b=stats(u.type),ratio=u.m>0?u.h/u.m:1;Object.assign(u,{h:b.hp*ratio,m:b.hp,d:b.d,a:b.a,r:b.r,v:b.v,def:b.def});}for(const u of S.units)if(RARE[u.type]?.source&&MERCENARIES[RARE[u.type].source])u.a=stats(u.type).a;
    if(stageNo===40&&S.mercenaryBattle)S.em=9000;
    if(version<23)for(const u of S.enemies){if(u.type==='isaac'){u.h=u.h/u.m*650;u.m=650;}if(stageNo>=21&&u.type==='archer'){const st=enemyStats('rifle');u.type='rifle';u.h=u.h/u.m*st.hp;Object.assign(u,{m:st.hp,d:st.d,v:st.v,r:st.r,a:st.a,def:0});}}
    ensureRare();S.souls??=0;S.totalDefeated??=0;for(const key of [...Object.keys(RARE),...Object.keys(NEW_UNITS)]){S.build[key]??=0;S.used[key]??=0;S.kills[key]??=0;S.activity[key]??={damage:0,castle:0,taken:0,blocked:0};}
    ensureGold();
    if(version<13){const next=stageData(stageNo);if(!S.bossStage){const ratio=S.em>0?S.eh/S.em:1;S.em=next.hp;S.eh=S.em*ratio;}S.d=next;S.spawn=Math.min(S.spawn,next.spawn);for(const e of S.enemies)if(e.type==='heavy')e.a=enemyStats('heavy').a;}
    profile.darkUnlocked??=(profile.level.assault>=7);
    profile.bannerUnlocked??=(stageNo>19||(stageNo===19&&S.result?.win));
    profile.shieldEvolved??=false;profile.assassinUnlocked??=(stageNo>15||(stageNo===15&&S.result?.win));normalizeLoadout();
    for(const e of S.enemies)if(e.type==='knight'){e.d=BOSS_STATS.d;e.a=1.8;if(version<11)e.x=Math.min(e.x,650);}
    for(const e of S.enemies)if(e.type==='seline'&&e.barrierUntil)e.barrierUntil=Math.min(e.barrierUntil,(e.barrierStart??S.time)+1.5);
    if(S.result){for(const key of ['desc','xp'])S.result[key]=S.result[key]?.replace(/해골\s*궁수/g,'스켈레톤궁수');}if(profile.frontierResult?.result){for(const key of ['desc','xp'])profile.frontierResult.result[key]=profile.frontierResult.result[key]?.replace(/해골\s*궁수/g,'스켈레톤궁수');}
    S.isaacSpawned??=S.enemies.some(e=>e.type==='isaac');
    profile.pirateUnlocked??=(stageNo>24||(stageNo===24&&S.result?.win));S.isReplay??=false;for(const e of S.enemies)if(e.type==='healer')e.r=120;if(S.result)S.result.xp=S.result.xp.replace(/<div class="xpBreakdown">활약이 많아질수록.*?<\/div>/g,'');
    profile.clearedStages??=Array.from({length:Math.max(0,stageNo-1)},(_,i)=>i+1);if(S.result?.win&&!profile.clearedStages.includes(stageNo))profile.clearedStages.push(stageNo);
    S.bossStage??=false;
    if(version<8){const next=stageData(stageNo),ratio=S.em>0?S.eh/S.em:1;S.em=next.hp;S.eh=next.hp*ratio;S.d=next;S.spawn=next.spawn;for(const e of S.enemies){const fixed=enemyStats(e.type),hpRatio=e.m>0?e.h/e.m:1;e.m=fixed.hp;e.h=fixed.hp*hpRatio;e.d=fixed.d;e.r=fixed.r;e.v=fixed.v;e.a=fixed.a;}}
    if(version<7)for(const u of S.units)if(u.type==='warrior')u.d=36*(1+(profile.level.warrior-1)*.08);
    S.effects??=[];profile.assaultUnlocked=!!profile.assaultUnlocked||stageNo>9||(stageNo===9&&S.result?.win);
    if(version<6){for(const w of S.workers)w.x*=.7;for(const u of S.units)u.x=Math.max(250,u.x-82);for(const e of S.enemies){if(e.type==='brute')e.type=stageNo>=5?'heavy':'grunt';const st=enemyStats(e.type);e.h=st.hp*(e.h/e.m);e.m=st.hp;Object.assign(e,{d:st.d,r:st.r,v:st.v,a:st.a});}}
    profile.archerEvolved=!!profile.archerEvolved;profile.shieldUnlocked=!!profile.shieldUnlocked||stageNo>5||(stageNo===5&&S.result?.win);
    for(const t of Object.keys(UNIT_NAMES)){profile.level[t]??=1;profile.xp[t]??=0;S.build[t]??=0;S.used[t]??=0;S.kills[t]??=0;}
    S.activity??=emptyActivity();for(const t of Object.keys(UNIT_NAMES))S.activity[t]??={damage:0,castle:0,taken:0,blocked:0};
    if(version<9&&stageNo===10&&!S.over){const b=BOSS_STATS;S.bossStage=true;S.bossWakeAt=S.time+15;S.enemies=[{type:'knight',x:650,y:GROUND,h:b.hp,m:b.hp,d:b.d,r:b.r,v:b.v,a:b.a,def:b.def,cd:.1,anim:0,attack:0}];S.eh=b.hp;S.em=b.hp;S.corpses=[];}
    if(version<10)for(const u of S.units)if(u.type==='shield'||u.type==='heavyShield'||u.type==='banner'){const ratio=u.m>0?u.h/u.m:1;u.m=stats('shield').hp;u.h=u.m*ratio;}
    if(!profile.shieldEvolved&&profile.level.shield>=7){profile.shieldEvolved=true;profile.level.heavyShield=1;profile.xp.heavyShield=0;evolveField('shield','heavyShield');}
    normalizeLoadout();
    if(version<14){if(profile.darkUnlocked){S.unlockQueue=[...new Set([...(S.unlockQueue||[]),'darkAssault'])];if(loadoutCount()<4&&!profile.loadout.includes('darkAssault'))profile.loadout.push('darkAssault');}S.d=stageData(stageNo);for(const u of S.units){const st=unitStats(u),ratio=u.m>0?u.h/u.m:1;Object.assign(u,{m:st.hp,h:st.hp*ratio,d:st.d,r:st.r,v:st.v,a:st.a,def:st.def});}for(const u of S.enemies)if(!['knight','seline'].includes(u.type)){const st=enemyStats(u.type),ratio=u.m>0?u.h/u.m:1;Object.assign(u,{m:st.hp,h:st.hp*ratio,d:st.d,r:st.r,v:st.v,a:st.a});}if(stageNo===20&&!S.over){S.bossStage=true;S.bossWakeAt=S.time+20;S.enemies=[{type:'seline',x:650,h:1500,m:1500,d:55,r:180,v:8,a:1.5,def:0,cd:0,anim:0,attack:0}];S.eh=S.em=1500;S.spawn=S.d.spawn*2;S.effects=[];}}
    if(version<15){if(profile.darkUnlocked){profile.assaultUnlocked=true;evolveField('assault','darkAssault');}refreshPlayerStats();normalizeLoadout();S.effects=S.effects.filter(e=>e.kind!=='slash'||e.wave);}
    if(version<16&&stageNo===10){const boss=S.enemies.find(e=>e.type==='knight');if(boss){const ratio=boss.m>0?boss.h/boss.m:1;boss.m=BOSS_STATS.hp;boss.h=BOSS_STATS.hp*ratio;S.em=BOSS_STATS.hp;S.eh=boss.h;}S.d=stageData(stageNo);if(S.result)S.result.desc=S.result.desc.replace('휴먼기사','원정대장 프라함');}
    if(version<19)refreshPlayerStats();
    
  }
  let onMain=true,saveClock=0;
  const SAVE_KEY='undead-king-v4';
  function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({version:23,profile,stageNo,S,muted},(k,v)=>k==='_motion'||k==='_s'||k==='_clearedAt'||k==='flashUntil'||k==='markAt'?undefined:v));}catch(e){/* In-session Continue still works when storage is unavailable. */}}
  function goMain(){syncClearBadge();q('#unlockModal').classList.add('hidden');onMain=true;syncMusic();UI.game.classList.add('hidden');UI.main.classList.remove('hidden');q('#continueBtn').disabled=!S;save();}
  function syncClearBadge(){q('#clearBadge').classList.toggle('hidden',!allCleared());}
  function resume(){if(!S)return;initAudio();onMain=false;syncMusic();UI.main.classList.add('hidden');UI.game.classList.remove('hidden');UI.stage.textContent=stageLabel(stageNo);S.d.name=stageData(stageNo).name;UI.sub.textContent=S.d.name.replace(/^제\d+장 · /,"");UI.overlay.classList.toggle('hidden',!S.over);q('#resultNextText').textContent=nextLabel();if(S.result){UI.rDesc.textContent=S.result.desc;UI.xp.innerHTML=S.result.xp;fitResult();q('#resultNext').disabled=false;q('#resultNextText').textContent=nextLabel();}last=performance.now();if(S.over){renderLoadout();renderReplay();}showUnlock();updateUI();if(allCleared()&&S.over&&firstEnding())showEnding();}
  try{const saved=JSON.parse(localStorage.getItem(SAVE_KEY));if((saved?.version===4||saved?.version===5||saved?.version===6||saved?.version===7||saved?.version===8||saved?.version===9||saved?.version===10||saved?.version===11||saved?.version===12||saved?.version===13||saved?.version===14||saved?.version===15||saved?.version===16||saved?.version===17||saved?.version===18||saved?.version===19||saved?.version===20||saved?.version===21||saved?.version===22||saved?.version===23)&&saved.profile&&saved.S){profile=saved.profile;stageNo=saved.stageNo;S=saved.S;migrate(saved.version);muted=!!saved.muted;endAtLastStage();q('#continueBtn').disabled=false;}}catch(e){}
  q('#soundSetting').checked=!muted;
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&!S.over&&!onMain){S.pause=true;save();}});
  const menuMusic=new Audio(Art.path(window.GAME_ASSETS.audio.menu));menuMusic.loop=true;menuMusic.volume=.4;
  let musicEnabled=true;try{musicEnabled=localStorage.getItem('undead-king-music')!=='off';}catch(e){}
  q('#musicSetting').checked=musicEnabled;
  function syncMusic(){if(onMain&&musicEnabled&&!document.hidden){menuMusic.play().catch(()=>{});}else{menuMusic.pause();if(!onMain)menuMusic.currentTime=0;}}
  q('#musicSetting').addEventListener('change',()=>{musicEnabled=q('#musicSetting').checked;try{localStorage.setItem('undead-king-music',musicEnabled?'on':'off');}catch(e){}syncMusic();});
  document.addEventListener('pointerdown',()=>{if(onMain)syncMusic();});document.addEventListener('keydown',()=>{if(onMain)syncMusic();});
  document.addEventListener('visibilitychange',syncMusic);window.addEventListener('pagehide',()=>menuMusic.pause());
  syncMusic();syncClearBadge();
  const UNIT_DESCRIPTIONS={invisibleSkeleton:'정찰병 처치 시 60% 확률로 해금. 항시 은신하며 사망 시 은신한 손 두 개가 남습니다. 방어력 -5.',observer:'6-1 클리어 시 해금. 일정한 높이에서 양 끝을 순찰하며 반경 120의 투명·은신 적을 드러냅니다.',greatWarrior:'워리어 Lv.15에서 해금. 최대 두 적을 베어 공격합니다.',captain:'해적 Lv.7에서 해금을 하면 해적을 대체합니다. 직선 포탄으로 반경 110에 피해를 줍니다.',shieldKnight:'중방패병 Lv.20에서 해금되어 중방패병을 대체합니다. 방패가 부서지면 도끼 기사로 변신합니다.',dog:'스테이지 클리어 시 1% 확률로 해금됩니다. 날카로운 이빨로 바로 앞의 적을 공격합니다.',cerberus:'스켈레톤견 Lv.7에서 진화하여 기존 견을 대체합니다.',javelin:'스켈레톤석궁수 Lv.15에서 진화합니다. 창을 던져 먼 거리의 적을 공격합니다.',pirate:'최대 사거리 130까지 폭탄을 던져 반경 80의 적에게 범위 피해를 줍니다.',soldier:'검과 방패로 전선을 지키는 기본 근접 유닛입니다.',warrior:'병사 Lv.10에서 진화합니다. 강한 공격력으로 적을 돌파합니다. 목재 150.',archer:'정지 후 원거리 공격을 합니다. 목재 100 · 석탄 50.',crossbow:'궁수 Lv.10에서 진화합니다. 공격력과 사거리가 늘고 이동속도는 줄어듭니다. 목재 125 · 석탄 75.',shield:'공격 없이 높은 체력과 방어력으로 아군을 보호합니다. 목재 120 · 석탄 40.',heavyShield:'방패병 Lv.7에서 진화합니다. 체력 400, 이동속도 9.8, 방어력 10. 목재 120 · 석탄 100.',assault:'병사 대비 이동속도 1.7배, 공격속도 2배의 돌격 유닛입니다. 목재 50 · 석탄 75.',assassin:'병사 대비 공격력·공격속도 2.5배, 이동속도 3배. 체력은 절반입니다. 목재 25 · 석탄 250.',banner:'공격하지 않으며 반경 120 안의 아군 공격력·공격속도·이동속도를 20% 높입니다. 목재 100 · 석탄 100.'};
  function showUnlock(){const type=S?.unlockQueue?.[0];if(type&&!onMain)Sound.play('unlock',{delay:S.over&&S.result?.win&&performance.now()-(S._clearedAt||0)<800?2.1:0});q('#unlockModal').classList.toggle('hidden',!type||onMain);if(!type)return;q('#unlockName').textContent=UNIT_NAMES[type]+' 해금!';q('#unlockDescription').textContent=(type==='darkAssault'?'돌격병 Lv.7에서 암흑돌격병 Lv.1로 진화합니다. 기존 돌격병을 대체합니다.':(RARE[type]?.description||UNIT_DESCRIPTIONS[type]||'타락한 휴먼 유닛이 아군으로 합류합니다.').replace(/목재.*$/, ''))+'\n체력 '+Math.round(stats(type).hp*100)/100+' · 공격력 '+Math.round(stats(type).d*100)/100;q('#unlockSelection').textContent=profile.loadout.includes(type)?'전투 편성에 자동으로 추가되었습니다.':'편성 창에서 선택할 수 있습니다. (최대 4종)';}
  q('#unlockNext').addEventListener('click',()=>{if(S?.unlockQueue?.length)S.unlockQueue.shift();showUnlock();save();});
  function drawUnlock(now){
    const type=S?.unlockQueue?.[0];if(!type||onMain)return;const c=q('#unlockPreview'),R=3;if(c.width!==190*R){c.width=190*R;c.height=104*R;}const g=c.getContext('2d'),key=sheetOf(type),k=plain(key),m=Art.meta(key);g.setTransform(R,0,0,R,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,190,104);
    const t=now/1000%3.2,attack=t>2.1&&m.s.attack,n=attack?m.s.attack[1]:m.s.walk[1],idx=attack?Math.min(n-1,Math.floor((t-2.1)/1.1*n)):Math.floor(now/110)%n;g.fillStyle='rgba(12,8,13,.5)';g.fillRect(95-m.half-3,97,m.half*2+6,3);
    Art.unit(g,key,attack?'attack':'walk',idx,95,99,{flip:FACE_LEFT.has(k)});
  }
  function loop(now){
    const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
    // 화면 주사율이 낮아도 같은 속도로 진행되도록 잘게 나눠 계산합니다.
    if(dt>.026){update(dt/2);update(dt/2);}else update(dt);
    tickChapterStory(dt);if(onMain)drawMenu(now);else{
      if(!chapterStory)drawUnlock(now);
      if(S?.over){S.corpses=S.corpses.filter(u=>(u.death+=dt)<1.3);S.effects=S.effects.filter(e=>!['loot','heroHeal','revive','hit','dust','blast','cannonBlast'].includes(e.kind)||(e.life-=dt)>0);}
      updateUI();syncUnitCards();if(!S?.over||now-overDraw>120){overDraw=now;draw();}
    }
    saveClock+=dt;if(saveClock>2){saveClock=0;if(!onMain)save();}requestAnimationFrame(loop);
  }
  let overDraw=0;
  function ensureRare(){profile.rareUnlocked??=[];profile.castleBuys??=0;profile.populationBuys??=0;profile.castleBonus??=0;}
  function upgradeQuote(key){ensureRare();return key==='castle'?{price:2**profile.castleBuys,amount:Math.round(300*1.5**profile.castleBuys)}:{price:2*2**profile.populationBuys,amount:2};}
  function purchaseUpgrade(key){if(!shopOpen||!S?.over||!['castle','population'].includes(key))return false;const item=upgradeQuote(key);if(profile.gold<item.price)return false;profile.gold-=item.price;Sound.ui('build');if(key==='castle'){profile.castleBonus+=item.amount;profile.castleBuys++;S.pm+=item.amount;S.ph=Math.min(S.pm,S.ph+item.amount);}else{profile.populationBuys++;S.cap+=2;}thankMerchant((key==='castle'?'성 최대 체력 +':'최대 유닛 수 +')+item.amount+'! 다음 전투에도 유지되네.');renderGoldShop();save();return true;}
  function grantRare(tier){ensureRare();const pool=tier==='ex'?['laserKai','toyHammer']:tier==='epic'?['hero','darkKnight','boneDragon','goblin']:['cat','ailey'],missing=pool.filter(t=>!profile.rareUnlocked.includes(t)),pick=(missing.length?missing:pool)[Math.floor(Math.random()*(missing.length||pool.length))];const duplicate=profile.rareUnlocked.includes(pick);if(!duplicate)profile.rareUnlocked.push(pick);normalizeLoadout();if((isEx(pick)||loadoutCount()<4)&&!profile.loadout.includes(pick))profile.loadout.push(pick);if(S){renderLoadout();}return RARE[pick].name+(duplicate?' · 이미 보유한 유닛입니다.':' 획득!')+' '+RARE[pick].description;}
  function redeemRareTickets(){ensureRare();for(const tier of ['epic','legendary','ex']){let n=profile.gachaTickets[tier]||0;profile.gachaTickets[tier]=0;while(n-->0)grantRare(tier);}}
  function rareHitReaction(u,damage){specialHitReaction(u,damage);if(transformUnit(u))return;if(!RARE[u.type]||damage<=0)return;if(u.type==='hero'&&u.h>0&&Math.random()<.10){u.h=Math.min(u.m,u.h+u.m*.1);S.effects.push({kind:'heroHeal',x:u.x,life:.5});}if(u.type==='cat'&&u.h<=0&&(u.reviveCount??(u.revived?1:0))<1){u.reviveCount=(u.reviveCount??(u.revived?1:0))+1;u.revived=true;u.h=u.m;u.reviveUntil=S.time+.5;u.attack=0;S.effects.push({kind:'revive',x:u.x,life:.5});}}
  function rareStrike(u,range,damage,aoe,kind){const enemies=S.enemies.filter(e=>e.h>0&&(aoe||canTarget(u,e))&&e.x>=u.x-10&&e.x-u.x<=range),targets=aoe?enemies:enemies.slice().sort((a,b)=>a.x-b.x).slice(0,1);for(const e of targets){const before=e.h;const dealt=hitEnemy(e,damage*(u.buff?1.2:1),u);S.activity[u.type].damage+=dealt;if(before>0&&e.h<=0)S.kills[u.type]++;}if(!S.bossStage&&enemyBaseX()-u.x<=range+8&&enemyBaseX()>=u.x){const d=Math.min(S.eh,damage*(u.buff?1.2:1));S.eh-=d;S.activity[u.type].castle+=d;}if(kind==='darkBolt'||kind==='catWave'||kind==='darkArea')S.effects.push({kind:kind||'rareSlash',x:u.x,to:targets[0]?.x||Math.min(enemyBaseX(),u.x+range),radius:range,life:kind==='darkBolt'?.16:.45});}
  function rareTick(u,dt){u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));u.stationary=false;if(u.doubleHit){u.doubleHit.wait-=dt;if(u.doubleHit.wait<=0){rareStrike(u,u.r,u.doubleHit.damage,true,'rareSlash');delete u.doubleHit;}}if(S.time<(u.reviveUntil||0)){u.stationary=true;return;}if(u.type==='boneDragon'){u.h=Math.max(0,u.h-5*dt);if(u.h<=0)return;if(u.fearLeft>0){u.stationary=true;u.fearClock-=dt;while(u.fearClock<=0&&u.fearLeft>0){launchDragonFear(u);u.fearLeft--;u.fearClock+=1;}u.attack2=true;u.attack=.9;return;}}
    if(u.type==='cat'&&u.nextSpecial===undefined&&u.cd<=0)u.nextSpecial=Math.random()<.2;const reach=u.type==='cat'&&u.nextSpecial?80:u.type==='boneDragon'&&(u.strikes||0)>=3?280:u.r;const [target,dist]=nearest(u,S.enemies),castle=!S.bossStage&&enemyBaseX()-u.x<=reach+8;
    if((target&&dist<=reach)||castle){u.stationary=true;if(u.cd>0)return;u.attack2=false;if(u.type==='boneDragon'&&(u.strikes||0)>=3){u.strikes=0;u.fearLeft=3;u.fearClock=1;u.cd=3;u.attack2=true;u.attack=3;return;}
      let range=u.r,damage=u.d,aoe=u.type==='darkKnight',kind='rareSlash';if(u.type==='cat'&&u.nextSpecial){damage=200*(u.potion==='red'?1.5:1);range=80;aoe=true;u.attack2=true;kind='catWave';}if(u.type==='ailey'){u.attack2=Math.random()<.3;damage=u.attack2?75:35;damage*=u.potion==='red'?1.5:1;aoe=u.attack2;kind=u.attack2?'darkArea':'darkBolt';}rareStrike(u,range,damage,aoe,kind);if(u.type==='darkKnight')u.doubleHit={wait:.22,damage:u.d};delete u.nextSpecial;u.strikes=(u.strikes||0)+1;u.attack=u.a;u.cd=u.a;return;
    }if(u.attack>0){u.stationary=true;return;}u.x+=u.v*(u.buff?1.2:1)*dt;
  }
q('#upgradeCastle').addEventListener('click',()=>purchaseUpgrade('castle'));q('#upgradePopulation').addEventListener('click',()=>purchaseUpgrade('population'));
redeemRareTickets();unlockAdvanced();if(S){for(const key of Object.keys(NEW_UNITS)){profile.level[key]??=1;profile.xp[key]??=0;S.build[key]??=0;S.used[key]??=0;S.kills[key]??=0;S.activity[key]??={damage:0,castle:0,taken:0,blocked:0};}refreshPlayerStats();for(const e of S.enemies)if(e.type==='cannon')e.d=30;}
  q('#gachaResultConfirm').addEventListener('click',()=>q('#gachaResultModal').classList.add('hidden'));
  function gruntTick(u,dt){u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);if(S.time<(u.guardUntil||0))return;u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));const [t,d]=nearest(u,S.units),castle=Math.abs(u.x-232)<=u.r+8;if((t&&d<=u.r)||castle){if(u.cd<=0){if(Math.random()<.2){u.guardUntil=S.time+1.5;u.cd=0;u.attack=0;}else{if(t&&d<=u.r)hurtSkeleton(t,u.d);else S.ph-=u.d;u.cd=u.a;u.attack=u.a;}}return;}u.x-=u.v*dt;}
  function gunnerTick(u,dt){u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));const [target,dist]=nearest(u,S.units),castle=Math.abs(u.x-232)<=u.r+8;if((target&&dist<=u.r)||castle){if(u.cd<=0){const to=target&&dist<=u.r?target.x:232;if(u.type==='cannon')S.effects.push({kind:'shell',from:u.x,x:u.x,to,age:0,flight:.55,life:1,damage:30});else{if(target&&dist<=u.r)hurtSkeleton(target,u.d);else S.ph-=u.d;S.effects.push({kind:'rifleShot',from:u.x,to,y:GROUND+laneOf(u)-36,life:.15});}u.cd=u.a;u.attack=u.a;}return;}if(u.attack<=0)u.x-=u.v*dt;}
  function cannonBlast(x,radius,damage){for(const u of S.units)if(u.h>0&&Math.abs(u.x-x)<=radius)hurtSkeleton(u,damage);if(Math.abs(232-x)<=radius)S.ph-=damage;S.effects.push({kind:'cannonBlast',x,radius,life:.45});shake(.16);}
  function updateShells(dt){for(const e of [...S.effects])if(e.kind==='shell'&&e.life>0){e.age+=dt;e.x=e.from+(e.to-e.from)*Math.min(1,e.age/e.flight);if(e.age>=e.flight){e.life=0;cannonBlast(e.to,65,e.damage);}}}
  q('#lootPrev').addEventListener('click',()=>{lootPage=Math.max(0,lootPage-1);renderGoldShop();});q('#lootNext').addEventListener('click',()=>{lootPage++;renderGoldShop();});
  function launchSpear(u,target){S.effects.push({kind:'spear',owner:u,target,from:u.x,to:target?target.x:enemyBaseX(),age:0,flight:Math.max(.08,Math.abs((target?target.x:enemyBaseX())-u.x)/950),life:.6,damage:u.d*(u.buff?1.2:1)});}
  function updateSpears(dt){for(const e of S.effects)if(e.kind==='spear'&&!e.hit){e.age+=dt;if(e.age>=e.flight){e.hit=true;e.life=0;if(e.target&&e.target.h>0){const d=hitEnemy(e.target,e.damage,e.owner);S.activity.javelin.damage+=d;if(e.target.h<=0)S.kills.javelin++;}else if(!e.target&&!S.bossStage){const d=Math.min(S.eh,e.damage);S.eh-=d;S.activity.javelin.castle+=d;}}}}
  function launchDragonFear(u){S.effects.push({kind:'fearBolt',owner:u,x:u.x+32,from:u.x+32,to:u.x+280,y:GROUND-72,startY:GROUND-72,endY:GROUND-30,speed:300,life:1.1,damage:100*(u.potion==='red'?1.5:1)*(u.buff?1.2:1),hitIds:[],castleHit:false});}
  function updateDragonFear(dt){for(const e of S.effects)if(e.kind==='fearBolt'&&e.life>0){const before=e.x;e.x=Math.min(e.to,e.x+e.speed*dt);for(const foe of S.enemies){if(foe.h<=0||foe.x<e.from||foe.x<before-5||foe.x>e.x+5||foe.x>e.to)continue;foe.fearTargetId??=S.nextFearTargetId=(S.nextFearTargetId||0)+1;if(e.hitIds.includes(foe.fearTargetId))continue;e.hitIds.push(foe.fearTargetId);const damage=hitEnemy(foe,e.damage,e.owner);S.activity.boneDragon.damage+=damage;if(foe.h<=0)S.kills.boneDragon++;}if(!S.bossStage&&!e.castleHit&&e.from<=enemyBaseX()&&before<=enemyBaseX()&&e.x>=enemyBaseX()){e.castleHit=true;const damage=Math.min(S.eh,e.damage);S.eh-=damage;S.activity.boneDragon.castle+=damage;}if(e.x>=e.to)e.life=0;}}
  function unitStats(u){const st=stats(u.type);if(u.type==='shieldKnight'&&u.axeForm)return {...st,hp:200,d:60,v:35,a:1.75,r:55,def:5};if(u.type==='fallenPhil'&&u.phase===2)return {...st,hp:750,d:80,v:55,a:.3,r:70,def:0};return st;}
  function isUnique(type){return ['epic','legendary'].includes(RARE[type]?.tier);}
  function bannerRange(){return (profile.level.banner||1)>=10?180:120;}
  function unlockAdvanced(){profile.advancedUnlocked??=[];if((profile.clearedStages||[]).some(n=>n>=51)&&!profile.advancedUnlocked.includes('observer')){profile.advancedUnlocked.push('observer');profile.level.observer??=1;profile.xp.observer??=0;}for(const [from,level,to] of [['warrior',15,'greatWarrior'],['pirate',7,'captain'],['heavyShield',20,'shieldKnight']])if((profile.level[from]||1)>=level&&!profile.advancedUnlocked.includes(to)){profile.advancedUnlocked.push(to);profile.level[to]??=1;profile.xp[to]??=0;}if(S&&profile.advancedUnlocked.includes('greatWarrior'))evolveField('warrior','greatWarrior');}
  function recruitUnit(key){const list=RARE[key]?(profile.rareUnlocked??=[]):(profile.advancedUnlocked??=[]);if(list.includes(key))return false;list.push(key);profile.level[key]??=1;profile.xp[key]??=0;normalizeLoadout();if((isEx(key)||loadoutCount()<4)&&!profile.loadout.includes(key))profile.loadout.push(key);S.unlockQueue=[...new Set([...(S.unlockQueue||[]),key])];msg(UNIT_NAMES[key]+' 합류!');showUnlock();save();return true;}
  function tryRecruit(enemy){if(enemy.recruitRolled)return;enemy.recruitRolled=true;const boss=enemy.type==='sphinx'?'fallenSphinx':enemy.type==='anubis'?'fallenAnubis':enemy.type==='pharaoh'?'fallenPharaoh':stageNo===50&&enemy.type==='robin'?'fallenRobin':stageNo===40&&MERCENARIES[enemy.type]?'fallen_'+enemy.type:enemy.type==='knight'&&stageNo===10?'fallenFraham':enemy.type==='isaac'&&stageNo===8?'fallenIsaac':enemy.type==='seline'&&stageNo===20?'fallenSeline':enemy.type==='phil'&&stageNo===30&&enemy.phase===2?'fallenPhil':null;const key=boss||('fallen_'+enemy.type);if(!RARE[key]&&!NEW_UNITS[key])return;if((profile.rareUnlocked||[]).includes(key)||(profile.advancedUnlocked||[]).includes(key))return;if(Math.random()<(['fallenRobin','fallenPharaoh'].includes(boss)?.005:boss?.01:.0003))recruitUnit(key);}
  function transformUnit(u){if(u.h>0)return false;if(u.type==='fallenPharaoh'&&Math.random()<.6){u.h=1;u.coffinUntil=S.time+2;battleSound('coffin',u.x);u.invincibleUntil=u.coffinUntil;u.attack=0;return true;}if(u.type==='shieldKnight'&&!u.axeForm){u.axeForm=true;Object.assign(u,{h:200,m:200,d:60*(u.potion==='red'?1.5:1),v:35*(u.potion==='blue'?1.3:1),a:1.75,r:55,def:5,cd:.2,attack:0});return true;}if((u.type==='phil'||u.type==='fallenPhil')&&u.phase!==2){const ally=u.type==='fallenPhil';u.phase=2;Object.assign(u,{h:ally?750:900,m:ally?750:900,v:55*(u.potion==='blue'?1.3:1),d:(ally?80:50)*(u.potion==='red'?1.5:1),a:ally?.3:0.45,r:70,def:0,cd:.3,attack:0,attackCount:0});if(!ally){S.eh=S.em=900;beginBossIntro('phil','필','아직 끝이 아니야..!');}return true;}return false;}
  function spawnPhil(){S.philSpawned=true;S.bossStage=true;S.spawn=Infinity;const u={type:'phil',phase:1,x:690,h:1000,m:1000,v:35,d:50,a:.5,r:50,def:0,cd:.5,anim:0,attack:0};S.enemies.push(u);S.eh=S.em=1000;beginBossIntro('phil','테넨제국의 천재소년 필','따분한 참이었는데 잘됐군..');for(const v of S.units)if(v.h>0&&Math.abs(v.x-u.x)<=200)hurtSkeleton(v,300);}
  function alliedBurst(u,radius,raw){for(const target of S.enemies)if(target.h>0&&Math.abs(target.x-u.x)<=radius){const d=hitEnemy(target,raw*(u.buff?1.2:1),u);S.activity[u.type].damage+=d;if(target.h<=0)S.kills[u.type]++;}if(!S.bossStage&&Math.abs(enemyBaseX()-u.x)<=radius){const d=Math.min(S.eh,raw);S.eh-=d;S.activity[u.type].castle+=d;}S.effects.push({kind:'cannonBlast',x:u.x,radius,life:.45});}
  function alliedStrike(u,range,raw,aoe=false,limit=Infinity){const candidates=S.enemies.filter(e=>e.h>0&&(aoe||canTarget(u,e))&&e.x>=u.x-10&&e.x-u.x<=range).sort((a,b)=>a.x-b.x),targets=candidates.slice(0,aoe?limit:1);for(const target of targets){const before=target.h,damage=hitEnemy(target,raw*(u.buff?1.2:1),u);S.activity[u.type].damage+=damage;if(before>0&&target.h<=0)S.kills[u.type]++;if(u.type==='toyHammer'&&damage>0)target.stunUntil=S.time+1;}if(!S.bossStage&&enemyBaseX()>=u.x&&enemyBaseX()-u.x<=range+8){const damage=Math.min(S.eh,raw*(u.buff?1.2:1));S.eh-=damage;S.activity[u.type].castle+=damage;}}
  function fireAdvanced(u,kind,to,damage,range,radius=0,side='player'){S.effects.push({kind:'advancedProjectile',mode:kind,owner:u,side,from:u.x,x:u.x,to,damage:damage*(u.buff?1.2:1),speed:kind==='orb'?260:340,radius,range,life:2,hitIds:[]});}
  function advancedTick(u,side,dt){const ally=side==='player',source=RARE[u.type]?.source||NEW_UNITS[u.type]?.source;
    if(!(u.type==='phil'||ally&&(source||['greatWarrior','captain','shieldKnight','toyHammer'].includes(u.type))))return false;
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));const opponents=ally?S.enemies:S.units,dir=ally?1:-1,base=ally?enemyBaseX():232;u.stationary=true;
    if(u.type==='toyHammer'&&u.hammerPending&&u.attack<=u.a/7){u.hammerPending=false;S.effects.push({kind:'shock',x:u.x+30,life:.35});shake(.14);alliedStrike(u,u.r,u.d);}if(S.time<(u.wakeAt||0)||S.time<(u.guardUntil||0))return true;
    if(source==='isaac'||source==='apprentice'){if((u.attackCount||0)>=3&&u.cd<=0){u.guardUntil=S.time+1.5;u.attackCount=0;u.attack=0;return true;}}
    if(source==='seline'){const orbit=u.x+Math.cos(S.time*3)*30;for(const e of opponents)if(e.h>0&&Math.abs(e.x-u.x)<=30&&Math.abs(e.x-orbit)<=14&&S.time>=(e.allyOrbitAt||0)){const dealt=hitEnemy(e,50*(u.potion==='red'?1.5:1),u);S.activity[u.type].damage+=dealt;if(e.h<=0)S.kills[u.type]++;e.allyOrbitAt=S.time+1;}}
    if(source==='healer'){const wounded=S.units.filter(e=>e.h>0&&e.h<e.m&&Math.abs(e.x-u.x)<=120).sort((a,b)=>a.h/a.m-b.h/b.m)[0];const [foe,d]=nearest(u,opponents);if(wounded||foe&&d<=120){if(u.cd<=0){const target=wounded||u,amount=target.m*.1;for(const v of S.units)if(v.h>0&&Math.abs(v.x-target.x)<=120)v.h=Math.min(v.m,v.h+amount);for(const v of opponents)if(v.h>0&&Math.abs(v.x-target.x)<=120){const damage=hitEnemy(v,amount,u);S.activity[u.type].damage+=damage;if(v.h<=0)S.kills[u.type]++;}S.effects.push({kind:'holy',x:target.x,radius:120,amount,life:.8});u.cd=u.a;u.attack=.8;}return true;}}
    const earth=source==='seline'&&(u.shots||0)>=6,wave=source==='knight'&&((u.attackCount||0)+1)%9===0;const reach=earth?120:wave?145:u.r;const [target,dist]=nearest(u,opponents);const castle=(!ally||!S.bossStage)&&Math.abs(base-u.x)<=reach+8;
    if(target&&dist<=reach||castle){if(u.type==='shieldKnight'&&!u.axeForm)return true;if(u.cd>0)return true;
      if(source==='grunt'&&stageNo>=17&&Math.random()<.2){u.guardUntil=S.time+1.5;u.attack=0;return true;}
      u.attack=u.a;u.cd=u.a;u.attackCount=(u.attackCount||0)+1;if(u.type==='toyHammer'){u.hammerPending=true;return true;}
      if(u.type==='phil'||source==='phil'){if(ally)alliedStrike(u,u.r,u.d,true);else{for(const v of opponents)if(v.h>0&&v.x<=u.x+10&&u.x-v.x<=u.r)hurtSkeleton(v,u.d);if(castle)S.ph-=u.d;}if(u.phase===2&&u.attackCount%5===0)fireAdvanced(u,'philWave',u.x+dir*200,100*(u.potion==='red'?1.5:1),200,0,side);return true;}
      if(source==='seline'){u.castKind=earth?'earth':'orb';if(earth){alliedStrike(u,120,200*(u.potion==='red'?1.5:1),true);S.effects.push({kind:'earth',x:u.x+60,life:1.2});u.shots=0;}else{u.shots=(u.shots||0)+1;fireAdvanced(u,'orb',target&&dist<=180?target.x:enemyBaseX(),u.d,180);}return true;}
      if(u.type==='captain'||source==='cannon'){fireAdvanced(u,'cannon',target&&dist<=reach?target.x:enemyBaseX(),u.d,reach,u.type==='captain'?110:65);return true;}
      if(source==='knight'){const center=target&&dist<=reach?target.x:enemyBaseX();for(const e of opponents)if(e.h>0&&Math.abs(e.x-center)<=(wave?65:38)&&Math.abs(e.x-u.x)<=reach+38){const d=hitEnemy(e,u.d*(wave?2:1)*(u.buff?1.2:1),u);S.activity[u.type].damage+=d;if(e.h<=0)S.kills[u.type]++;}if(castle){const d=Math.min(S.eh,u.d*(wave?2:1));S.eh-=d;S.activity[u.type].castle+=d;}if(wave)S.effects.push({kind:'friendlySword',x:u.x,life:.5});return true;}
      if(source==='archer'){shootArrow(u,'player',target&&dist<=reach?target:null,base,u.d*(u.buff?1.2:1));return true;}if(source==='rifle'){S.effects.push({kind:'rifleShot',from:u.x,to:target&&dist<=reach?target.x:base,y:GROUND+laneOf(u)-36,life:.15});}
      alliedStrike(u,reach,u.d,u.type==='greatWarrior',u.type==='greatWarrior'?2:Infinity);return true;
    }
    if(u.attack<=0){u.stationary=false;u.x+=dir*u.v*(u.buff?1.2:1)*dt;}return true;
  }
  function updateAdvancedEffects(dt){for(const e of [...S.effects])if(e.kind==='advancedProjectile'&&e.life>0){const direction=e.to>=e.from?1:-1,before=e.x;e.x+=direction*Math.min(Math.abs(e.to-e.x),e.speed*dt);const targets=e.side==='player'?S.enemies:S.units;
    if(e.mode==='philWave'){for(const target of targets){if(target.h<=0||target.x<Math.min(before,e.x)-4||target.x>Math.max(before,e.x)+4||Math.abs(target.x-e.from)>e.range)continue;target.waveId??=S.waveSerial=(S.waveSerial||0)+1;if(e.hitIds.includes(target.waveId))continue;e.hitIds.push(target.waveId);if(e.side==='player'){const d=hitEnemy(target,e.damage,e.owner);S.activity[e.owner.type].damage+=d;if(target.h<=0)S.kills[e.owner.type]++;}else hurtSkeleton(target,e.damage);}const castle=e.side==='player'?enemyBaseX():232;if(!e.castleHit&&castle>=Math.min(before,e.x)&&castle<=Math.max(before,e.x)&&(e.side==='enemy'||!S.bossStage)){e.castleHit=true;if(e.side==='enemy')S.ph-=e.damage;else{const d=Math.min(S.eh,e.damage);S.eh-=d;S.activity[e.owner.type].castle+=d;}}}
    if(Math.abs(e.x-e.to)<.01){e.life=0;if(e.mode==='philWave')continue;const victims=targets.filter(v=>v.h>0&&(e.mode!=='orb'||enemyVisible(v))&&Math.abs(v.x-e.to)<=(e.mode==='orb'?24:e.radius)).sort((a,b)=>Math.abs(a.x-e.to)-Math.abs(b.x-e.to)).slice(0,e.mode==='orb'?1:Infinity);for(const v of victims){const d=hitEnemy(v,e.damage,e.owner);S.activity[e.owner.type].damage+=d;if(v.h<=0)S.kills[e.owner.type]++;}if(!S.bossStage&&Math.abs(enemyBaseX()-e.to)<=(e.mode==='orb'?8:e.radius)){const d=Math.min(S.eh,e.damage);S.eh-=d;S.activity[e.owner.type].castle+=d;}if(e.mode==='cannon'){S.effects.push({kind:'cannonBlast',x:e.to,radius:e.radius,life:.45});shake(.14);}}}
  }
  function bossIntroActive(){return !!S&&((stageNo===40&&S.mercenaryBattle&&S.time<15)||(S.bossIntro&&S.time<S.bossIntro.until));}
  function beginBossIntro(type,name,text){if(type==='isaac'){const u=S.enemies.find(e=>e.type==='isaac'&&e.h>0);if(u)u.wakeAt=S.time+3;S.isaacSpeech={type,name,text,until:S.time+3,speechUntil:S.time+3};return;}S.bossIntroVersion=48;S.bossIntro={type,name,text,start:S.time,speechUntil:S.time+3,until:S.time+(type==='isaac'?3:6)};for(const u of [...S.units,...S.enemies]){u.stationary=true;u.attack=0;delete u._motion;}}
  function cameraReady(){return S?.desert?S.desert.phase==='fight':S.time>=(stageNo===50?4.2:16.2);}
  const SPHINX_QUIZZES=[
    {question:'나의 머릿속에 지금 떠오른 숫자는 무엇이냐?',answers:['1','2','3','4'],reply:'틀렸다. 내 생각을 읽을 수는 없겠지.'},
    {question:'이 네 개의 문 중 살아서 나갈 수 있는 문은 어느 것이냐?',answers:['첫 번째 문','두 번째 문','세 번째 문','네 번째 문'],reply:'어리석군. 네가 고른 문은 방금 함정으로 바뀌었다.'},
    {question:'내가 이 문제를 내기 전에 가장 마지막으로 생각한 것은 무엇이냐?',answers:['피라미드','황금','태양','너의 죽음'],reply:'내 생각조차 읽지 못하면서 이곳을 지나가려 했느냐?'}
  ];
  function desertName(){return stageNo===60?'스핑크스':stageNo===70?'아누비스':'파라오';}
  function makeDesert(type,x){const b=DESERT_STATS[type];return {type,x,y:GROUND,h:b.hp,m:b.hp,d:b.d,a:b.a,r:b.r,v:b.v,def:b.def,cd:0,anim:0,attack:0,stationary:true};}
  function initDesert(n){q('#sphinxQuiz').classList.add('hidden');if(![60,70,80].includes(n))return;
    S.bossStage=true;S.spawn=999999;S.cameraX=800;S.enemies=[];S.desert={phase:n===60?'reveal':n===70?'speech':'procession',start:S.time};
    if(n===60){S.enemies=[makeDesert('sphinx',1380)];S.desert.quiz=Math.floor(Math.random()*3);renderSphinxQuiz();}
    if(n===70){S.enemies=[makeDesert('anubis',1380)];S.desert.text='너희들의 여정은 이곳이 끝이다.';}
    if(n===80){S.enemies=[makeDesert('pyramid',1500),makeDesert('pharaoh',1500)];S.desert.procession='out';}
    S.eh=S.em=S.enemies.reduce((n,u)=>n+u.m,0);
  }
  function renderSphinxQuiz(){const d=S?.desert;if(!d||d.phase!=='quiz')return;const quiz=SPHINX_QUIZZES[d.quiz];q('#sphinxQuiz').classList.remove('hidden');q('#sphinxQuestion').textContent=quiz.question;q('#sphinxDoors').style.display=d.quiz===1?'flex':'none';q('#sphinxQuiz').classList.toggle('noDoors',d.quiz!==1);for(let i=0;i<4;i++)q('#sphinxAnswer'+i).textContent=quiz.answers[i];q('#sphinxTimer').textContent='남은 시간 '+Math.max(0,Math.ceil(8-(S.time-d.start)))+'초';}
  function answerSphinx(){if(S?.desert?.phase!=='quiz')return;S.desert.text=SPHINX_QUIZZES[S.desert.quiz].reply;S.desert.replyUntil=S.time+3;S.desert.phase='speech';S.desert.start=S.time;q('#sphinxQuiz').classList.add('hidden');}
  function desertIntroTick(dt){const d=S.desert;if(!d)return false;
    if(d.phase==='reveal'){if(S.time-d.start>=1){d.phase='quiz';d.start=S.time;renderSphinxQuiz();}return true;}
    if(d.phase==='quiz'){renderSphinxQuiz();if(S.time-d.start>=8)answerSphinx();return true;}
    if(d.phase==='speech'){if(S.time-d.start>=3){d.phase='pan';d.start=S.time;}return true;}
    if(d.phase==='procession'){const p=S.enemies.find(u=>u.type==='pharaoh');if(d.procession==='laugh'){p.stationary=true;if(S.time<d.laughUntil)return true;d.procession='back';delete d.replyUntil;}p.stationary=false;p.facing=d.procession==='out'?-1:1;p.v=50;const to=d.procession==='out'?1100:1500;p.x+=Math.sign(to-p.x)*Math.min(Math.abs(to-p.x),50*dt);
      if(p.x===to){if(d.procession==='out'){const guards=[makeDesert('sphinx',990),makeDesert('anubis',1210)];for(const guard of guards){guard.h=guard.m=Math.round(guard.m*.3);guard.pharaohSummoned=true;}S.enemies.push(...guards);S.em=S.enemies.reduce((n,u)=>n+u.m,0);d.procession='laugh';d.laughUntil=S.time+3;d.replyUntil=d.laughUntil;d.text='크크크';p.stationary=true;}else{S.enemies=S.enemies.filter(u=>u!==p);d.phase='pan';d.start=S.time;for(const u of S.enemies)if(u.type!=='pyramid')u.desertWake=S.time+1.2+20;S.em=S.enemies.reduce((n,u)=>n+u.m,0);}}return true;}
    if(d.phase==='pan'){const t=Math.min(1,(S.time-d.start)/1.2);setCamera(800*(1-t*t*(3-2*t)));if(t>=1)d.phase='fight';return true;}
    if(d.phase==='death'){if(S.time-d.deathAt>=3)clearStage(true);return true;}
    return false;
  }
  function desertSplash(x,radius,damage){for(const u of [...S.units,...S.workers])if(u.h>0&&Math.abs(u.x-x)<=radius)hurtSkeleton(u,damage);if(Math.abs(232-x)<=radius)S.ph=Math.max(0,S.ph-damage);}
  function desertDamage(x,radius,damage,side,ownerType){if(side!=='player'){desertSplash(x,radius,damage);return;}for(const e of S.enemies)if(e.h>0&&Math.abs(e.x-x)<=radius){const dealt=hitEnemy(e,damage);if(S.activity[ownerType])S.activity[ownerType].damage+=dealt;if(e.h<=0&&S.kills[ownerType]!==undefined)S.kills[ownerType]++;}if(!S.bossStage&&Math.abs(enemyBaseX()-x)<=radius)S.eh=Math.max(0,S.eh-damage);}
  function desertGuardWaiting(u){return stageNo===80&&u.type==='anubis'&&S.enemies.includes(u)&&S.enemies.some(e=>e.type==='sphinx'&&e.h>0);}
  function desertCombat(u,dt,side='enemy'){const key=RARE[u.type]?.source||u.type,ally=side==='player';if(!DESERT_STATS[key])return false;u.stationary=true;if(u.h<=0||desertGuardWaiting(u)||(!ally&&S.desert?.phase!=='fight')||S.time<(u.desertWake||0)||S.time<(u.stunUntil||0)||S.time<(u.invincibleUntil||0)||u.coffinUntil||key==='pyramid')return true;
    u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,u.cd-dt*(u.buff?1.2:1));u.anim=(u.anim||0)+dt;
    const foes=ally?S.enemies:S.units,[target,dist]=nearest(u,foes),base=ally?enemyBaseX():232,dir=ally?1:-1,castle=(!ally||!S.bossStage)&&Math.abs(u.x-base)<=u.r,reach=key==='pharaoh'?200:u.r,damage=u.d*(u.buff?1.2:1);
    if((target&&dist<=reach)||castle){if(u.cd>0)return true;u.cd=u.a;u.attack=u.a;
      if(key==='sphinx'){S.effects.push({kind:'shock',x:target?target.x:base,life:.35});shake(.2);}if(key==='sphinx')desertDamage(target?target.x:base,100,damage,side,u.type);
      if(key==='anubis'){const to=target?target.x:base;S.effects.push({kind:'desertSoul',side,ownerType:u.type,x:u.x+dir*20,from:u.x+dir*20,to,life:8,damage});}
      if(key==='pharaoh'){const roll=Math.random();u.attack2=false;if(roll<.2){S.effects.push({kind:'raSun',side,ownerType:u.type,damage,x:target?target.x:base,life:3.05,age:0,ticks:0});}else if(roll<.5){u.attack2=true;for(const v of foes)if(v.h>0&&Math.abs(v.x-u.x)<=80){v.curseBase??={d:v.d,v:v.v};v.curseUntil=S.time+3;v.curseNext=S.time+1;v.curseTicks=0;}S.effects.push({kind:'pharaohCurse',x:u.x+dir*40,life:.65});}else u.attack=0;}
    }else if(u.attack<=0){u.stationary=false;u.x+=dir*u.v*(u.buff?1.2:1)*dt;clampUnit(u);}return true;
  }
  function updateDesertEffects(dt){updatePyramidReinforcements(dt);for(const u of S.units)if(u.coffinUntil&&S.time>=u.coffinUntil){u.h=u.m;delete u.coffinUntil;u.invincibleUntil=S.time+1;}
    for(const u of [...S.units,...S.enemies]){if(u.curseUntil){const ally=S.units.includes(u),b=ally?unitStats(u):(u.curseBase||{d:u.d,v:u.v});u.d=b.d*(u.potion==='red'?1.5:1);u.v=b.v*(u.potion==='blue'?1.3:1);while((u.curseTicks||0)<3&&S.time>=u.curseNext){if(ally)hurtSkeleton(u,u.m*.1+(u.def||0));else hitEnemy(u,u.m*.1+(u.def||0));u.curseTicks=(u.curseTicks||0)+1;u.curseNext+=1;}if(S.time<u.curseUntil){u.d*=.5;u.v*=.5;}else{delete u.curseUntil;delete u.curseNext;delete u.curseTicks;delete u.curseBase;}}}
    for(const e of S.effects){if(e.kind==='desertSoul'&&e.life>0){e.x+=Math.sign(e.to-e.x)*Math.min(Math.abs(e.x-e.to),260*dt);if(Math.abs(e.x-e.to)<.01){desertDamage(e.to,100,e.damage,e.side,e.ownerType);e.life=0;S.effects.push({kind:'pharaohCurse',x:e.to,life:.5});}}if(e.kind==='raSun'){e.age+=dt;const ticks=Math.min(15,Math.floor((e.age+1e-8)/.2));while(e.ticks<ticks){e.ticks++;desertDamage(e.x,100,e.damage??20,e.side,e.ownerType);}}}
    const d=S.desert;if(d?.coffinAt&&S.time>=d.coffinAt){const p=S.enemies.find(u=>u.type==='pharaoh');d.coffinAt=0;if(p){p.h=p.m;delete p.coffinUntil;p.invincibleUntil=S.time+1;}}
  }
  function updatePyramidReinforcements(dt){if(stageNo!==80||S.desert?.phase!=='fight')return;const pyramid=S.enemies.find(e=>e.type==='pyramid'&&e.h>0);if(!pyramid||S.enemies.some(e=>['sphinx','anubis'].includes(e.type)&&e.h>0)){delete S.desert.reinforcementClock;return;}S.desert.reinforcementClock??=4;S.desert.reinforcementClock-=dt;while(S.desert.reinforcementClock<=0){S.desert.reinforcementClock+=4;const b=enemyStats('egyptian');S.enemies.push({type:'egyptian',x:pyramid.x-30,y:GROUND,h:b.hp,m:b.hp,...b,cd:0,attack:0,anim:0});}}
  function desertDeaths(){const d=S.desert;if(!d)return;
    for(const u of [...S.enemies]){if(u.h>0||u.desertDeathHandled)continue;u.desertDeathHandled=true;
      if(u.type==='pyramid'){desertSplash(u.x,1000,888);const p=makeDesert('pharaoh',u.x);p.invincibleUntil=S.time+1;p.desertWake=S.time+1;S.enemies.push(p);S.em+=p.m;}
      if(u.type==='pharaoh'&&Math.random()<.7){u.h=1;u.coffinUntil=S.time+2;battleSound('coffin',u.x);d.coffinAt=u.coffinUntil;u.invincibleUntil=u.coffinUntil;u.desertDeathHandled=false;}
      if((stageNo===60&&u.type==='sphinx')||(stageNo===70&&u.type==='anubis')){d.phase='death';d.deathAt=S.time;d.text=u.type==='sphinx'?'파라오님..':'내가 경고했거늘..';d.speakerX=u.x;setCamera(u.x-400);}
    }
  }
  for(let i=0;i<4;i++)q('#sphinxAnswer'+i).addEventListener('click',answerSphinx);
  function worldWidth(){return [40,50,60,70,80].includes(stageNo)?1600:800;}
  function enemyBaseX(){return worldWidth()-100;}
  function worldRight(){return worldWidth()-22;}
  function setCamera(x){if(S)S.cameraX=Math.max(0,Math.min(worldWidth()-800,x));}
  function mercenaryCamera(){if(S.desert||worldWidth()===800)return;const start=stageNo===50?3:15;if(S.time<start)setCamera(800);else if(S.time<start+1.2){const p=(S.time-start)/1.2;setCamera(800*(1-p*p*(3-2*p)));}else if(!S.introCameraDone){setCamera(0);S.introCameraDone=true;}}
  function mercenaryTick(u,side,dt){const key=RARE[u.type]?.source||u.type;if(!MERCENARIES[key])return false;
    if(side==='enemy'&&stageNo===40&&S.time<15){u.stationary=true;u.attack=0;return true;}
    u.anim=(u.anim||0)+dt;u.attack=Math.max(0,(u.attack||0)-dt);u.cd=Math.max(0,(u.cd||0)-dt*(u.buff?1.2:1));
    if(u.mercShot){u.mercShot.delay-=dt;if(u.mercShot.delay<=0){const shot=u.mercShot;u.mercShot=null;S.effects.push({kind:'mercProjectile',orb:key==='rifren',from:u.x,to:shot.to,x:u.x,age:0,flight:Math.max(.12,Math.abs(shot.to-u.x)/(key==='kon'?400:240)),life:3,damage:u.d*(u.buff?1.2:1),target:shot.target,owner:u,side});}}
    const ally=side==='player',[target,dist]=nearest(u,ally?S.enemies:S.units),base=ally?enemyBaseX():232,castle=(!ally||!S.bossStage)&&Math.abs(base-u.x)<=u.r+8;
    if(target&&dist<=u.r||castle){u.stationary=true;if(u.cd<=0){u.cd=u.a;u.attack=u.a;const victim=target&&dist<=u.r?target:null;
      if(key==='kon'||key==='rifren')u.mercShot={delay:u.a*.45,target:victim,to:victim?victim.x:base};
      else if(victim){if(ally){const damage=hitEnemy(victim,u.d*(u.buff?1.2:1),u);S.activity[u.type].damage+=damage;if(victim.h<=0)S.kills[u.type]++;}else hurtSkeleton(victim,u.d);}
      else if(ally){S.eh-=u.d;S.activity[u.type].castle+=u.d;}else S.ph-=u.d;
    }return true;}
    if(u.attack>0){u.stationary=true;return true;}u.stationary=false;u.x+=(ally?1:-1)*u.v*(u.buff?1.2:1)*dt;return true;
  }
  function updateMercenaryShots(dt){for(const e of S.effects){if(e.kind!=='mercProjectile'||e.hit)continue;e.age+=dt;e.x=e.from+(e.to-e.from)*Math.min(1,e.age/e.flight);if(e.age<e.flight)continue;e.hit=true;e.life=0;
    const targets=e.side==='player'?S.enemies:S.units, victims=e.orb?targets.filter(t=>t.h>0&&Math.abs(t.x-e.to)<=50):e.target&&e.target.h>0?[e.target]:[];
    for(const target of victims){if(e.side==='player'){const d=hitEnemy(target,e.damage,e.owner);S.activity[e.owner.type].damage+=d;if(target.h<=0)S.kills[e.owner.type]++;}else hurtSkeleton(target,e.damage);}
    const base=e.side==='player'?enemyBaseX():232;if((!e.target||e.orb&&Math.abs(base-e.to)<=50)&&(e.side!=='player'||!S.bossStage)){if(e.side==='player')S.eh-=e.damage;else S.ph-=e.damage;}
    if(e.orb)S.effects.push({kind:'mercBurst',x:e.to,life:.35});
  }}
  function installBattleViewport(){let drag=null;canvas.style.touchAction='none';
    canvas.addEventListener('pointerdown',e=>{if(!S||(worldWidth()===800)||!cameraReady()||S.over)return;drag={id:e.pointerId,x:e.clientX,camera:S.cameraX||0};canvas.setPointerCapture?.(e.pointerId);e.preventDefault();});
    canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;setCamera(drag.camera-(e.clientX-drag.x)*800/canvas.getBoundingClientRect().width);e.preventDefault();});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;});
    q('#cameraLeft').addEventListener('click',()=>{if(S&&cameraReady())setCamera((S.cameraX||0)-400);});q('#cameraRight').addEventListener('click',()=>{if(S&&cameraReady())setCamera((S.cameraX||0)+400);});
    q('#fullscreenBtn').addEventListener('click',async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else{const f=root.requestFullscreen||root.webkitRequestFullscreen;if(f){await f.call(root);await screen.orientation?.lock?.('landscape').catch(()=>{});}else msg('이 브라우저는 전체 화면을 지원하지 않습니다.');}}catch{}});
  }
  // 800×450 화면을 창 크기에 맞춰 비율 그대로 확대합니다.
  function fitStage(){
    const vv=window.visualViewport,W=root.clientWidth||innerWidth,H=vv&&vv.scale===1?Math.min(root.clientHeight||innerHeight,vv.height):root.clientHeight||innerHeight;if(!W||!H)return;
    const k=Math.min(W/800,H/450),stage=q('#stage');stage.style.transform='translate('+Math.round((W-800*k)/2)+'px,'+Math.round((H-450*k)/2)+'px) scale('+k+')';
    const R=Math.max(1,Math.min(3,Math.ceil(k*(window.devicePixelRatio||1)-.15)));if(canvas.width!==800*R){canvas.width=800*R;canvas.height=350*R;if(S&&!onMain)draw();}
  }
  for(const [t,e] of [[window,'resize'],[window,'orientationchange'],[document,'fullscreenchange'],[document,'webkitfullscreenchange']])t.addEventListener(e,()=>{fitStage();setTimeout(fitStage,250);});
  window.visualViewport?.addEventListener('resize',fitStage);fitStage();
  // 두 번 누르기·두 손가락 확대 막기. 빠른 연속 터치는 그대로 두 번 눌린 것으로 처리합니다.
  let lastTap=0;
  document.addEventListener('touchend',e=>{
    const now=e.timeStamp,quick=now-lastTap<400;lastTap=now;if(!quick||e.touches.length||!e.cancelable||tapMoved)return;
    if(e.target.closest?.('input,label,select,a'))return;e.preventDefault();const b=e.target.closest?.('button,[data-tap],#chapterStory');if(b&&!b.disabled)b.click();
  },{passive:false});
  let tapMoved=false,tapX=0,tapY=0;
  document.addEventListener('touchstart',e=>{tapMoved=e.touches.length>1;tapX=e.touches[0].clientX;tapY=e.touches[0].clientY;},{passive:true});
  document.addEventListener('touchmove',e=>{const t=e.touches[0];if(e.touches.length>1){tapMoved=true;if(e.cancelable)e.preventDefault();}else if(Math.hypot(t.clientX-tapX,t.clientY-tapY)>8)tapMoved=true;},{passive:false});
  document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
  for(const type of ['gesturestart','gesturechange','gestureend'])document.addEventListener(type,e=>e.preventDefault(),{passive:false});
  installBattleViewport();
  ready.then(()=>{last=performance.now();requestAnimationFrame(loop);});
})();