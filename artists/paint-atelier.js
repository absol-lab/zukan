'use strict';
/* Virtual atelier: production judgement + evaluation loop (2026-12-22 redesign).
 * A painting is not a fixed command list. The builder lays broad planes,
 * renders the actual canvas, measures it against the intended value/colour
 * field at several resolutions, finds the worst pictorial problems, and
 * answers them with material corrections (opaque plane / transparent glaze /
 * scumble / soft sfumato). Every event records intention, material class,
 * hand speed and the evaluation that caused it.
 * Mona Lisa: portrait 53.4x79.4cm ratio, face as turning planes, thin
 * transparent layers for sfumato/glaze. Contemporary: original painting
 * from favourite-artist principles (ground-first dull tone, ecru light,
 * ultramarine scatter, line/plane return, chance kept).
 */
(function (global) {
  const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const hex=c=>'#'+c.map(v=>('0'+Math.round(clamp(v,0,1)*255).toString(16)).slice(-2)).join('');
  const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  const gauss=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));

  const MOTIFS={
    mona:{w:352,h:524,label:'モナ・リザ',sub:'縦長53.4×79.4cm比 ・ 地、下描き、面、明暗、スフマート、グレーズ'},
    contemporary:{w:352,h:440,label:'現代絵画',sub:'お気に入り作家の原理から ・ 地、色面、線と面、偶然を拾う'},
  };
  const STAGES=[
    {id:'ground',label:'1 地を作る'},{id:'shapes',label:'2 大きな色を置く'},
    {id:'value',label:'3 明暗を決める'},{id:'wet',label:'4 見て直す'},
    {id:'finish',label:'5 乾かして仕上げる'}];

  // ---------- intended fields (painter's intention, not a traced image) ----------
  function monaTarget(x,y){
    const W=352,H=524;
    // distant landscape: pale aerial blue-green, darker winding depths
    let c=mix([0.40,0.47,0.43],[0.21,0.31,0.28],smooth(0,300,y));
    c=mix(c,[0.24,0.34,0.30],0.55*smooth(120,300,y)*(0.5+0.5*Math.sin(x*0.045+y*0.02)));
    c=mix(c,[0.20,0.30,0.28],0.65*smooth(150,105,y+38*Math.sin(x*0.021+2))*smooth(40,90,y));
    c=mix(c,[0.16,0.24,0.22],0.6*smooth(235,190,y+30*Math.sin(x*0.03))*smooth(120,180,y));
    // winding path left, river right
    const pathD=Math.abs(x-(58+34*Math.sin(y*0.018)));
    c=mix(c,[0.78,0.72,0.55],0.38*Math.exp(-((pathD/10)**2))*smooth(60,150,y)*(1-smooth(270,320,y)));
    const rivD=Math.abs(x-(300-30*Math.sin(y*0.016+1)));
    c=mix(c,[0.52,0.60,0.56],0.42*Math.exp(-((rivD/11)**2))*smooth(50,140,y)*(1-smooth(260,320,y)));
    // parapet / dark foreground sides
    c=mix(c,[0.16,0.13,0.09],smooth(318,352,y)*0.9);
    // hair mass behind face and shoulders
    const hairM=gauss(x,y,176,205,104,150);
    let hair=mix([0.23,0.15,0.09],[0.10,0.07,0.045],smooth(90,330,y));
    hair=mix(hair,[0.42,0.30,0.16],0.35*Math.max(0,Math.sin(x*0.16+y*0.035))**3);
    c=mix(c,hair,smooth(0.30,0.62,hairM));
    // dress: dark green-brown, folds
    const dressM=smooth(300,345,y)*smooth(150,60,Math.abs(x-176)-(y-300)*0.55);
    let dress=mix([0.20,0.22,0.13],[0.09,0.10,0.06],smooth(320,524,y));
    dress=mix(dress,[0.34,0.32,0.18],0.4*Math.max(0,Math.sin(x*0.09+1))**2);
    c=mix(c,dress,clamp(dressM,0,1));
    // neck and chest V
    const chestM=gauss(x,y,176,322,44,58);
    c=mix(c,[0.66,0.49,0.36],smooth(0.35,0.75,chestM)*smooth(355,300,y));
    // face as turning planes: light from upper left, shadow turning right
    const fx=(x-176)/56, fy=(y-190)/82;
    const faceM=smooth(1.05,0.72,fx*fx+fy*fy);
    if(faceM>0.003){
      let skin=mix([0.76,0.58,0.42],[0.52,0.36,0.25],smooth(-0.75,0.95,fx));
      skin=mix(skin,[0.90,0.74,0.57],0.55*gauss(x,y,158,150,42,34));       // forehead light
      skin=mix(skin,[0.80,0.58,0.42],0.45*gauss(x,y,150,212,30,26));       // left cheek
      skin=mix(skin,[0.55,0.37,0.26],0.55*gauss(x,y,214,205,26,42));       // right cheek turn
      skin=mix(skin,[0.48,0.32,0.22],0.62*gauss(x,y,152,178,17,10));       // eye sockets
      skin=mix(skin,[0.46,0.30,0.21],0.62*gauss(x,y,201,178,17,10));
      skin=mix(skin,[0.84,0.66,0.49],0.45*gauss(x,y,174,196,6,28));        // nose bridge
      skin=mix(skin,[0.52,0.35,0.24],0.55*gauss(x,y,188,205,8,24));        // nose side
      skin=mix(skin,[0.45,0.28,0.20],0.5*gauss(x,y,176,222,13,6));         // under nose
      skin=mix(skin,[0.55,0.31,0.25],0.72*gauss(x,y,176,238,20,5.5));      // lips
      skin=mix(skin,[0.36,0.22,0.17],0.55*gauss(x,y,176,240,21,2.4));      // mouth line shadow
      skin=mix(skin,[0.84,0.65,0.48],0.5*gauss(x,y,172,258,20,11));        // chin
      skin=mix(skin,[0.50,0.35,0.25],0.45*gauss(x,y,176,272,34,10));       // jaw shadow
      // eyes: dark iris inside socket shadow, upper lid line, faint brow
      for(const ex of [152,201]){
        skin=mix(skin,[0.78,0.70,0.60],0.55*gauss(x,y,ex,180,11,4.6));
        skin=mix(skin,[0.14,0.09,0.06],0.95*gauss(x,y,ex+1,180,5.4,4.6));
        skin=mix(skin,[0.92,0.88,0.78],0.7*gauss(x,y,ex-1.5,178,1.6,1.4));
        skin=mix(skin,[0.30,0.20,0.14],0.6*gauss(x,y,ex,174.5,13,2.6));
        skin=mix(skin,[0.42,0.30,0.20],0.45*gauss(x,y,ex,166,15,3.2));
        skin=mix(skin,[0.88,0.72,0.55],0.35*gauss(x,y,ex,186,11,3));
      }
      c=mix(c,skin,faceM);
    }
    // hair over forehead edges + veil
    const foreHair=smooth(0.25,0.75,gauss(x,y,176,112,72,34))*(1-smooth(0.3,0.8,gauss(x,y,176,138,54,30)));
    c=mix(c,[0.20,0.13,0.08],clamp(foreHair,0,1)*0.92);
    c=mix(c,[0.30,0.22,0.15],0.35*gauss(x,y,176,128,58,7));
    // hands crossed low right
    const handM=Math.max(gauss(x,y,218,462,58,25),gauss(x,y,178,486,52,22));
    let hand=mix([0.74,0.55,0.40],[0.50,0.34,0.24],smooth(150,270,x));
    hand=mix(hand,[0.42,0.28,0.20],0.45*Math.max(0,Math.sin(x*0.32))**6*smooth(0.2,0.6,handM));
    c=mix(c,hand,smooth(0.22,0.62,handM));
    // sleeve cuff light band
    c=mix(c,[0.55,0.48,0.34],0.5*gauss(x,y,258,448,30,12));
    return c;
  }

  function contemporaryTarget(x,y){
    let c=mix([0.44,0.34,0.24],[0.29,0.21,0.15],smooth(0,440,y));
    c=mix(c,[0.52,0.42,0.29],0.3*Math.max(0,Math.sin(x*0.018+y*0.011)));
    const ecru=gauss(x,y,138,158,92,118);
    c=mix(c,[0.91,0.86,0.73],smooth(0.22,0.66,ecru)*0.94);
    const blue=gauss(x,y,262,118,58,70);
    c=mix(c,[0.18,0.22,0.46],smooth(0.25,0.7,blue)*0.88);
    c=mix(c,[0.50,0.20,0.15],smooth(318,352,y+26*Math.sin(x*0.02))*0.92*(1-smooth(250,330,x)));
    c=mix(c,[0.36,0.38,0.21],0.75*gauss(x,y,286,318,72,58));
    const dot=Math.sin(x*0.55)*Math.sin(y*0.5+1.3);
    c=mix(c,[0.24,0.30,0.62],smooth(0.94,0.995,dot)*0.85*(1-smooth(0.3,0.7,ecru)));
    c=mix(c,[0.13,0.10,0.08],0.88*Math.exp(-(((x-(196-0.18*(y-220)))/13)**2))*smooth(60,140,y)*(1-smooth(350,425,y)));
    c=mix(c,[0.87,0.81,0.67],0.5*gauss(x,y,170,398,145,17));
    c=mix(c,[0.20,0.15,0.11],0.55*gauss(x,y,86,262,44,30));
    return c;
  }

  const TARGETS={mona:monaTarget,contemporary:contemporaryTarget};

  // material choice by intention: resistant plane = opaque, deepening = transparent glaze
  function materialFor(target,current,stage){
    const lt=0.3*target[0]+0.59*target[1]+0.11*target[2];
    const lc=current?0.3*current[0]+0.59*current[1]+0.11*current[2]:0.5;
    if(stage==='finish'&&lt<lc-0.04) return {cls:'透明色グレーズ',hiding:0.16,opacity:0.42,thin:0.72};
    if(stage==='finish'&&lt>lc+0.10) return {cls:'不透明色スカンブル',hiding:0.92,opacity:0.55,thin:0.25,scumble:true};
    if(lt<0.22) return {cls:'透明色の深い暗部',hiding:0.22,opacity:0.8,thin:0.45};
    return {cls:'不透明色の色面',hiding:0.9,opacity:1,thin:0.12};
  }

  function build(motifId,OilPaint,opts){
    opts=opts||{};
    const M=MOTIFS[motifId], target=TARGETS[motifId];
    const rng=mulberry32(opts.seed||20261222);
    const p=new OilPaint.OilPainting(M.w,M.h,{seed:11,ground:motifId==='mona'?'#c9b18c':'#8a7355',light:[-0.7,-0.25,0.55],impasto:0.35,step:2.1});
    const events=[], evaluations=[];
    const jit=(v,a)=>v+(rng()-0.5)*2*a;
    function emit(stage,spec,intention){
      const e={stage,spec,intention:intention||''};
      events.push(e);
      if(spec.dry)p.dry(); else if(spec.wipe)p.wipe();
      else if(spec.tool)p.applyTool(spec); else p.stroke(spec);
      return e;
    }
    function strokeAt(stage,cx,cy,ang,len,size,brush,speed,mat,load,extra,intention){
      const dx=Math.cos(ang)*len/2,dy=Math.sin(ang)*len/2;
      const bend=(rng()-0.5)*len*0.16;
      const pts=[[cx-dx,cy-dy],[cx-Math.sin(ang)*bend+jit(0,2),cy+Math.cos(ang)*bend+jit(0,2)],[cx+dx,cy+dy]];
      const col=target(clamp(cx,0,M.w-1),clamp(cy,0,M.h-1));
      const spec=Object.assign({points:pts,color:hex(col),brush,size:size*(0.88+rng()*0.3),
        load:load*(0.85+rng()*0.35),speed:speed*(0.8+rng()*0.45),dirty:0.12,stir:0.88,
        opacity:mat.opacity,thin:mat.thin,material:{hiding:mat.hiding,cls:mat.cls}},extra||{});
      if(mat.scumble)spec.scumble=true;
      return emit(stage,spec,intention);
    }
    // ---- 1 ground: thin warm imprimatura, hake, slow ----
    for(let y=14;y<M.h;y+=30){
      emit('ground',{points:[[2,jit(y,4)],[M.w/2,jit(y,7)],[M.w-2,jit(y,4)]],
        color:motifId==='mona'?'#b99a6e':'#7d6242',brush:'fan',size:64,load:0.5,thin:0.7,
        speed:55,dirty:0,material:{hiding:0.35,cls:'薄い地塗り'}},'地を作る。薄く、抵抗を残す');
    }
    if(motifId==='mona'){
      // underdrawing: placement lines only, to be covered by planes
      const line={color:'#4a3421',brush:'round',size:3.2,load:0.65,thin:0.55,speed:120,dirty:0,material:{hiding:0.3,cls:'下描き線'}};
      const oval=(cx,cy,rx,ry,a0,a1)=>{const pts=[];for(let i=0;i<=20;i++){const a=a0+(a1-a0)*i/20;pts.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return pts;};
      emit('ground',Object.assign({points:oval(176,188,63,80,0,Math.PI*2)},line),'頭部の位置と比率');
      emit('ground',Object.assign({points:oval(176,205,104,150,Math.PI*0.9,Math.PI*2.1)},line),'髪の量');
      emit('ground',Object.assign({points:[[92,330],[70,524]]},line),'身体の左の流れ');
      emit('ground',Object.assign({points:[[260,330],[286,524]]},line),'身体の右の流れ');
    }
    // ---- 2 big planes: form-following strokes, opaque where resistant ----
    const planeStep=motifId==='mona'?28:32;
    for(let y=planeStep/2;y<M.h;y+=planeStep){
      for(let x=planeStep/2;x<M.w;x+=planeStep*1.25){
        const cx=jit(x,7),cy=jit(y,6);
        const col=target(cx,cy);
        const mat=materialFor(col,null,'shapes');
        // direction follows local form: gradient tangent
        const gx=target(cx+6,cy)[0]-target(cx-6,cy)[0], gy=target(cx,cy+6)[0]-target(cx,cy-6)[0];
        const ang=Math.atan2(gy,gx)+Math.PI/2+(rng()-0.5)*0.35;
        strokeAt('shapes',cx,cy,ang,planeStep*2.4,planeStep*0.88,rng()<0.7?'flat':'filbert',85,mat,0.95,null,
          mat.cls+'で大きな色面');
      }
    }
    // ---- evaluation loop: render, measure, correct ----
    const out=new Uint8ClampedArray(M.w*M.h*4);
    function evaluate(stage,round){
      p.renderTo(out);
      let err=0,n=0,worst=[];
      const cell=stage==='value'?22:stage==='wet'?15:10;
      for(let cy=cell/2;cy<M.h;cy+=cell)for(let cx=cell/2;cx<M.w;cx+=cell){
        let r=0,g=0,b=0,cnt=0;
        for(let y=Math.max(0,cy-cell/3|0);y<Math.min(M.h,cy+cell/3);y+=3)
          for(let x=Math.max(0,cx-cell/3|0);x<Math.min(M.w,cx+cell/3);x+=3){
            const i=(y*M.w+x)*4;r+=out[i]/255;g+=out[i+1]/255;b+=out[i+2]/255;cnt++;}
        const cur=[r/cnt,g/cnt,b/cnt],tar=target(cx,cy);
        let e=Math.hypot(cur[0]-tar[0],cur[1]-tar[1],cur[2]-tar[2]); if(motifId==='mona'&&cx>105&&cx<250&&cy>100&&cy<290)e*=2.4;
        err+=e;n++;worst.push({cx,cy,e,cur,tar});
      }
      worst.sort((a,b)=>b.e-a.e);
      const mean=err/n;
      evaluations.push({stage,round,meanError:+mean.toFixed(4),worst:worst.slice(0,5).map(w=>({x:Math.round(w.cx),y:Math.round(w.cy),e:+w.e.toFixed(3)}))});
      return {mean,worst,cell};
    }
    function correctionRounds(stage,rounds,batch,size,speed,brush){
      for(let r=0;r<rounds;r++){
        const ev=evaluate(stage,r);
        let placed=0;
        for(const w of ev.worst){
          if(placed>=batch)break;
          if(w.e<0.045)continue;
          // keep corrections separated so one problem is not buried
          const cx=jit(w.cx,4),cy=jit(w.cy,4);
          const gx=target(cx+5,cy)[0]-target(cx-5,cy)[0],gy=target(cx,cy+5)[0]-target(cx,cy-5)[0];
          const ang=Math.atan2(gy,gx)+Math.PI/2+(rng()-0.5)*0.3;
          const mat=materialFor(w.tar,w.cur,stage);
          strokeAt(stage,cx,cy,ang,size*2.4,size,brush,speed,mat,0.8,null,
            '検査で見つけた問題を'+mat.cls+'で直す');
          placed++;
        }
        if(placed===0)break;
      }
    }
    // ---- 3 value: modelling, medium brush, slower ----
    correctionRounds('value',motifId==='mona'?12:8,24,12,70,'filbert');
    // ---- 4 wet: look and change, sfumato softening for Mona ----
    if(motifId==='mona'){
      const soft=(pts,size,op)=>emit('wet',{points:pts,brush:'soft',size,load:0,opacity:op,speed:45},'スフマート。境界を薄層で溶かす');
      soft([[120,150],[112,195],[128,242]],34,0.55);
      soft([[234,150],[242,195],[226,242]],34,0.55);
      soft([[140,238],[176,250],[212,238]],24,0.45);
      soft([[138,172],[176,164],[214,172]],22,0.4);
      soft([[150,120],[176,108],[202,120]],26,0.4);
    }else{
      // chance: mash a passage, then answer it with line (kept, not erased)
      emit('wet',{tool:'mash',at:[238,150],radius:52,strength:0.5,twist:0.9,seedOffset:5},'ぐしゃぐしゃにして偶然を拾う');
      emit('wet',{points:[[120,90],[196,210],[150,360]],color:'#241a12',brush:'round',size:5,load:0.9,speed:420,dirty:0.1,material:{hiding:0.5,cls:'線で答える'}},'偶然に線で答える。さっと引く');
      emit('wet',{points:[[60,300],[180,262],[310,330]],color:'#e9dfc4',brush:'flat',size:16,load:0.85,speed:260,dirty:0.15,material:{hiding:0.92,cls:'不透明色の色面'}},'面で切り返す');
    }
    correctionRounds('wet',motifId==='mona'?10:7,22,9,95,'filbert');
    // dry, then glazes / scumble / detail
    emit('finish',{dry:1},'乾かす。透明色はここから');
    correctionRounds('finish',motifId==='mona'?20:10,26,5.5,55,'round');
    if(motifId==='mona'){
      // final accents only where planes already carry the form
    }
    const finalEv=evaluate('finish',99);
    return {motif:motifId,w:M.w,h:M.h,events,evaluations,finalMeanError:finalEv.mean,painting:p};
  }

  const api={MOTIFS,STAGES,build,target:TARGETS};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  global.PaintAtelier=api;
})(typeof window!=='undefined'?window:globalThis);
