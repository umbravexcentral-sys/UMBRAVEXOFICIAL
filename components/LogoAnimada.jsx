"use client";
// Logo da UMBRAVE X com as animações: partículas, olhos que seguem o mouse e piscam,
// fumaça atrás dos olhos e reflexo de luz nas bordas.
// Para desligar tudo e mostrar só a imagem, use animarLogo: false em content/site.js.
import { useEffect } from "react";
import { site } from "@/content/site";

export default function LogoAnimada() {
  useEffect(() => {
    if (!site.animarLogo) return;
    let vivo = true;
    const off = [];
    const on = (tipo, fn, opc) => { addEventListener(tipo, fn, opc); off.push(() => removeEventListener(tipo, fn, opc)); };
    const $ = (s) => document.querySelector(s);
    /* ====== reflexo especular nas bordas da logo ====== */
    (function(){
      const cv=document.getElementById("spec"); if(!cv) return;
      const W=560, H=456, ctx=cv.getContext("2d"); cv.width=W; cv.height=H;
      const CICLO=5600;                                   /* duração de cada passagem de luz (ms) */
      const FORCA=1.8;                                    /* intensidade do reflexo: aumente para ficar mais forte */
      const img=new Image();
      img.onload=()=>{
        const o=document.createElement("canvas"); o.width=W; o.height=H; const oc=o.getContext("2d"); oc.drawImage(img,0,0);
        let d; try{ d=oc.getImageData(0,0,W,H).data; }catch(e){ return; }
        const ix=[], nx=[], ny=[], om=[], s=[], px=[], py=[];
        for(let i=0;i<W*H;i++){ const b=d[i*4+2]; if(b>6){
          const x=(d[i*4]-128)/127, y=(d[i*4+1]-128)/127, ok=Math.hypot(x,y)>.3;
          ix.push(i*4); nx.push(x); ny.push(y); om.push(ok?0:1); s.push(b/255); px.push(i%W); py.push((i/W)|0); } }
        const n=ix.length, out=ctx.createImageData(W,H), o32=out.data;
        let t0c=0, vistoT0=-1;
        for(let k=0;k<n;k++){ o32[ix[k]]=255; o32[ix[k]+1]=246; o32[ix[k]+2]=255; }
        function frame(now){
          if(!document.hidden ){
            const PD=window.PODER||{n:0,t0:0};
            if(PD.t0!==vistoT0){ vistoT0=PD.t0; t0c=now; }      /* o poder dos olhos acende: a passagem de luz recomeça junto */
            const el=now-t0c, k=Math.floor(el/CICLO), u=(el%CICLO)/CICLO, amp=Math.pow(Math.sin(Math.PI*u),1.1)*FORCA*(.45+.9*PD.n);
            /* a luz passa por cima da logo (esquerda p/ direita) e, na vez seguinte, por baixo (direita p/ esquerda) */
            const th=((k%2===0)?(-165+150*u):(15+150*u))*Math.PI/180;
            const lx=W/2+Math.cos(th)*W*.62, ly=H/2+Math.sin(th)*H*.6, sg=W*.75;
            for(let j=0;j<n;j++){
              const dx=lx-px[j], dy=ly-py[j], dist=Math.hypot(dx,dy)||1;
              let c=1; if(!om[j]){ c=(nx[j]*dx+ny[j]*dy)/dist; c=c>0?c*c:0; }
              const f=dist/sg, a=c*Math.exp(-f*f)*s[j]*amp;
              o32[ix[j]+3]=a>1?255:(a*255)|0;
            }
            ctx.putImageData(out,0,0);
          }
          vivo&&requestAnimationFrame(frame);
        }
        vivo&&requestAnimationFrame(frame);
      };
      img.src="/logo/spec-data.png";
    })();

    /* ====== olhos da águia: seguem o mouse e piscam de vez em quando ====== */
    (function(){
      const cv=document.getElementById("eyes"); if(!cv) return; const ctx=cv.getContext("2d");
      const S=560/627, CX=195, CY=703.5, R=37, AX=701;      /* medidas do olho na imagem original do logo */
      const ABERTO=[4500,8000];                              /* tempo com o olho aberto entre uma piscada e outra (ms): aumente para piscar menos */
      const FECHA=1100, FECHADO=400, ABRE=1200;              /* velocidade de fechar, tempo fechado e velocidade de abrir (ms) */
      const suave=u=>u*u*(3-2*u), rnd=(a,b)=>a+Math.random()*(b-a);
      const PODER=window.PODER=window.PODER||{n:0,t0:0};     /* estado do "poder" dos olhos, compartilhado com o reflexo e a fumaça */
      const topo=x=>680+.57*(x-160);                         /* linha inclinada da pálpebra de cima */
      const EXT=[[220,730.8],[222,731],[226,731.5],[230,729.5],[234,727.2],[235,726.6]];   /* pontinha da íris no canto de baixo, fora do círculo */
      const extra=x=>{ for(let i=1;i<EXT.length;i++){ const [x0,y0]=EXT[i-1],[x1,y1]=EXT[i]; if(x>=x0&&x<=x1) return y0+(y1-y0)*(x-x0)/(x1-x0); } return -1e9; };
      const XS=[]; for(let x=CX-R;x<=235.01;x+=.25){ const h=Math.sqrt(Math.max(0,R*R-(x-CX)**2)), yt=Math.max(CY-h,topo(x)), yb=Math.max(CY+h,extra(x)); if(yt<yb) XS.push([x,yt,yb]); }
      /* fundo do olho sem a pupila (a pupila é desenhada por cima e pode se mover) */
      const BASES={e:"/logo/olho-esq.png", d:"/logo/olho-dir.png"};
      const CAIXA={e:[145,654], d:[456,654]}, TEX={};
      Object.keys(BASES).forEach(k=>{ const im=new Image(); im.onload=()=>{TEX[k]=im;}; im.src=BASES[k]; });
      const PC=[198.5,704], PR=22.2, DOT=[182.3,699];        /* pupila e pontinho de luz (lado esquerdo; o direito é espelhado) */
      let K=1;
      function size(){ const dpr=Math.min(devicePixelRatio||1,2), w=cv.getBoundingClientRect().width; if(!w) return;
        cv.width=Math.round(w*dpr); cv.height=Math.round(w*dpr*456/560); K=S*cv.width/560; }
      const P=(x,y,esp)=>[((esp?AX-x:x)-36)*K,(y-543)*K];
      function caminho(esp){ ctx.beginPath(); XS.forEach(([x,yt],i)=>{const [a,b]=P(x,yt,esp); i?ctx.lineTo(a,b):ctx.moveTo(a,b);});
        for(let i=XS.length-1;i>=0;i--){const [a,b]=P(XS[i][0],XS[i][2],esp); ctx.lineTo(a,b);} ctx.closePath(); }
      function pupila(esp,lx,ly,N,now){
        const [px,py]=P(PC[0]+lx,PC[1]+ly,esp), r=PR*K, g=ctx.createRadialGradient(px,py,0,px,py,r);
        g.addColorStop(0,"rgb(24,3,44)"); g.addColorStop(.85,"rgb(30,5,52)"); g.addColorStop(1,"rgb(40,8,66)");
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(px,py,r,0,6.2832); ctx.fill();
        const [dx,dy]=P(DOT[0]+lx,DOT[1]+ly,esp), q=5.5*K, g2=ctx.createRadialGradient(dx,dy,0,dx,dy,q);
        g2.addColorStop(0,"rgb(255,250,255)"); g2.addColorStop(.75,"rgb(246,222,248)"); g2.addColorStop(1,"rgba(240,200,246,0)");
        ctx.fillStyle=g2; ctx.beginPath(); ctx.arc(dx,dy,q*1.08,0,6.2832); ctx.fill();
      }
      /* brilho da íris: pulso suave, pontinho de luz que cintila e um reflexo que percorre o anel */
      function brilho(esp,t,now,lx,ly){
        const a=1-t; if(a<=.01) return;
        const luz=(x,y,r,stops)=>{ const [px,py]=P(x,y,esp), g=ctx.createRadialGradient(px,py,0,px,py,r*K); stops.forEach(([o,c])=>g.addColorStop(o,c)); ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height); };
        const p=.5+.5*Math.sin(now/2800*6.2832), q=.5+.5*Math.sin(now/1900*6.2832+1.2);
        luz(195,732,30,[[0,`rgba(255,120,255,${(.14+.16*p)*a})`],[1,"rgba(255,120,255,0)"]]);
        luz(DOT[0]+lx,DOT[1]+ly,12,[[0,`rgba(255,255,255,${(.25+.3*q)*a})`],[1,"rgba(255,255,255,0)"]]);
        const u=((now%5200)-1800)/1500;
        if(u>0&&u<1){ const e=u*u*(3-2*u), th=(200-165*e)*Math.PI/180, al=Math.sin(Math.PI*u)*a;
          luz(195+28*Math.cos(th),704+28*Math.sin(th),10,[[0,`rgba(255,238,255,${.8*al})`],[.4,`rgba(255,150,255,${.35*al})`],[1,"rgba(255,120,255,0)"]]); }
      }
      function olho(esp,t,now,ox,oy,N){
        const lx=esp?-ox:ox;
        const g=ctx.createLinearGradient(0,P(0,CY-R,esp)[1],0,P(0,CY+R,esp)[1]);
        g.addColorStop(0,"rgb(152,58,220)"); g.addColorStop(1,"rgb(98,20,170)");
        ctx.save(); caminho(esp); ctx.clip();
        const k=esp?"d":"e", tx=TEX[k];
        if(tx) ctx.drawImage(tx,(CAIXA[k][0]-36)*K,(CAIXA[k][1]-543)*K,100*K,100*K);
        if(tx) pupila(esp,lx,oy,N,now);
        brilho(esp,t,now,lx,oy);
        const borda=XS.map(([x,yt,yb])=>[x,yt+(yb-yt)*t]);
        ctx.beginPath(); XS.forEach(([x,yt],i)=>{const [a,b]=P(x,yt-3,esp); i?ctx.lineTo(a,b):ctx.moveTo(a,b);});
        for(let i=borda.length-1;i>=0;i--){const [a,b]=P(borda[i][0],borda[i][1],esp); ctx.lineTo(a,b);} ctx.closePath(); ctx.fillStyle=g; ctx.fill();
        if(t>.02){ ctx.lineCap="round"; ctx.lineJoin="round"; const al=Math.min(1,t*5);
          const traco=(dy,cor,lw)=>{ctx.beginPath(); borda.forEach(([x,y],i)=>{const [a,b]=P(x,y+dy,esp); i?ctx.lineTo(a,b):ctx.moveTo(a,b);}); ctx.strokeStyle=cor; ctx.lineWidth=lw*K; ctx.stroke();};
          traco(1.6,`rgba(226,150,252,${.55*al})`,1.4); traco(0,`rgba(26,3,46,${al})`,2.6);
        }
        ctx.restore();
      }
      /* olhar: segue o mouse/dedo; sem interação, dá olhadinhas para os lados */
      const alvo={x:0,y:0}, mira={x:0,y:0}; let ptr=null, ptrT=-1e9, idleT=0;
      const mover=e=>{ ptr=[e.clientX,e.clientY]; ptrT=performance.now(); };
      on("pointermove",mover,{passive:true}); on("pointerdown",mover,{passive:true});
      /* piscadas: uma normal, a seguinte acende o neon (fases: 0 aberto, 1 fechando, 2 fechado, 3 abrindo) */
      let fase=0, faseT0=performance.now(), abertoDur=3200, nb=0, neonAlvo=0, N=0, neonT0=0, last=performance.now();
      function frame(now){
        const dt=Math.min((now-last)/1000,.05); last=now;
        if(cv.width && !document.hidden){
          const dur=[abertoDur,FECHA,FECHADO,ABRE]; let e=now-faseT0;
          if(e>=dur[fase]){ fase=(fase+1)%4; faseT0=now; e=0;
            if(fase===1) neonAlvo=0;
            if(fase===0){ nb++; abertoDur=rnd(ABERTO[0],ABERTO[1]); if(nb%2===0){ neonAlvo=1; neonT0=now; PODER.t0=now; } } }
          const t=fase===0?0:fase===1?suave(e/FECHA):fase===2?1:1-suave(e/ABRE);
          N+=((neonAlvo?1:0)-N)*(1-Math.exp(-dt*(neonAlvo?2.6:6)));
          const since=now-neonT0, flick=neonAlvo&&since<700?(Math.sin(since*.045)>-.25?1:.3):1; PODER.n=N*flick;
          const er=cv.getBoundingClientRect();
          if(ptr && now-ptrT<3500){
            let vx=(ptr[0]-(er.left+er.width*.5))/(er.width*.55), vy=(ptr[1]-(er.top+er.height*.31))/(er.width*.55); const L=Math.hypot(vx,vy);
            if(L>1){ vx/=L; vy/=L; } alvo.x=vx*6; alvo.y=vy>0?vy*4.5:vy*2.5;
          } else if(now>idleT){
            idleT=now+rnd(1400,3200); alvo.x=Math.random()<.3?0:rnd(-5.5,5.5); alvo.y=Math.random()<.4?0:rnd(-2,3.5);
          }
          const kk=1-Math.exp(-dt*7); mira.x+=(alvo.x-mira.x)*kk; mira.y+=(alvo.y-mira.y)*kk;
          ctx.clearRect(0,0,cv.width,cv.height);
          olho(false,t,now,mira.x,mira.y,N*flick); olho(true,t,now,mira.x,mira.y,N*flick);
        }
        vivo&&requestAnimationFrame(frame);
      }
      size(); on("resize",size); if(window.ResizeObserver){ const ro=new ResizeObserver(size); ro.observe(cv); off.push(()=>ro.disconnect()); }
      vivo&&requestAnimationFrame(frame);
    })();

    /* ====== fumaça saindo de trás da bolinha do olho ====== */
    (function(){
      const cv=document.getElementById("smoke"), eyes=document.getElementById("eyes"); if(!cv||!eyes) return;
      const ctx=cv.getContext("2d");
      const FORCA=1;                         /* 0.6 = mais discreto, 1.5 = mais intenso */
      const S=560/627;
      /* centro de cada olho dentro da imagem do logo (em fração) e lado para onde a fumaça se inclina */
      const OLHOS=[[(195-36)*S/560,(703.5-543)*S/456,-1],[(701-195-36)*S/560,(703.5-543)*S/456,1]];
      const sprite=([r,g,b])=>{ const c=document.createElement("canvas"); c.width=c.height=64; const x=c.getContext("2d");
        const g2=x.createRadialGradient(32,32,0,32,32,32); g2.addColorStop(0,`rgba(${r},${g},${b},1)`); g2.addColorStop(.35,`rgba(${r},${g},${b},.45)`); g2.addColorStop(1,`rgba(${r},${g},${b},0)`);
        x.fillStyle=g2; x.fillRect(0,0,64,64); return c; };
      const SP=[[255,205,255],[238,120,255],[168,80,240],[96,42,196]].map(sprite);   /* do quente (início) ao frio (fim) */
      const rnd=(a,b)=>a+Math.random()*(b-a);
      let dpr=1,Wc=0,Hc=0;
      function size(){ dpr=Math.min(devicePixelRatio||1,2); const b=cv.getBoundingClientRect(); if(!b.width) return;
        Wc=b.width; Hc=b.height; cv.width=Math.round(Wc*dpr); cv.height=Math.round(Hc*dpr); }
      const ps=[], acc=[0,0]; let last=performance.now();
      function frame(now){
        const dt=Math.min((now-last)/1000,.05); last=now;
        if(Wc && !document.hidden){
          const pw=window.PODER?window.PODER.n:0;      /* com o poder dos olhos ativo, sai muito mais fumaça */
          const sr=cv.getBoundingClientRect(), er=eyes.getBoundingClientRect(), U=er.width, ring=37*S*er.width/560;
          OLHOS.forEach((o,i)=>{ acc[i]+=dt*30*FORCA*(.5+1.2*pw);
            while(acc[i]>=1){ acc[i]--;
              const a=Math.random()<.78?rnd(-3.05,-.1):rnd(-.1,3.1), vr=rnd(.025,.07)*U;   /* nasce na borda da bolinha, mais por cima */
              ps.push({x:er.left-sr.left+o[0]*er.width+Math.cos(a)*ring*.95, y:er.top-sr.top+o[1]*er.height+Math.sin(a)*ring*.95,
                vx:Math.cos(a)*vr+o[2]*rnd(0,.03)*U, vy:Math.sin(a)*vr-rnd(.05,.11)*U, age:0, life:rnd(1.8,3), r0:rnd(.05,.07)*U, r1:rnd(.15,.22)*U, ph:rnd(0,6.28), sw:rnd(.7,1.4)}); } });
          ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,Wc,Hc); ctx.globalCompositeOperation="lighter";
          for(let i=ps.length-1;i>=0;i--){
            const p=ps[i]; p.age+=dt; const u=p.age/p.life; if(u>=1){ ps.splice(i,1); continue; }
            p.vx+=Math.sin(p.age*2.1*p.sw+p.ph)*.5*U*dt; p.vx*=Math.pow(.6,dt); p.vy*=Math.pow(.75,dt);
            p.x+=p.vx*dt; p.y+=p.vy*dt;
            const env=Math.min(1,u/.1)*Math.pow(1-u,1.4)*.4*FORCA*(.8+.7*pw), rad=p.r0+(p.r1-p.r0)*Math.sqrt(u);
            const f=u*3, k=Math.min(2,Math.floor(f)), w=f-k;
            ctx.globalAlpha=env*(1-w); ctx.drawImage(SP[k],p.x-rad,p.y-rad,rad*2,rad*2);
            ctx.globalAlpha=env*w;     ctx.drawImage(SP[k+1],p.x-rad,p.y-rad,rad*2,rad*2);
          }
          ctx.globalAlpha=1; ctx.globalCompositeOperation="source-over";
        }
        vivo&&requestAnimationFrame(frame);
      }
      size(); on("resize",size); if(window.ResizeObserver){ const ro=new ResizeObserver(size); ro.observe(cv); off.push(()=>ro.disconnect()); }
      vivo&&requestAnimationFrame(frame);
    })();

    /* ====== partículas neon ao redor do logo ====== */
    (function(){
      const stage=$(".stage"), cv=$("#fx"), ctx=cv.getContext("2d");
      /* Com "remover animações" ativado no aparelho, as partículas continuam, só um pouco mais lentas. */
      const vel=matchMedia("(prefers-reduced-motion: reduce)").matches?.7:1;
      const INT=1; /* intensidade das partículas: 0.5 = mais discreto, 2 = mais cheio */
      const cores=[[192,132,252],[168,85,247],[232,121,249],[240,171,252],[129,140,248]];
      const sprites=cores.map(([r,g,b])=>{
        const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");
        const gr=x.createRadialGradient(32,32,0,32,32,32);
        gr.addColorStop(0,"rgba(255,255,255,1)");
        gr.addColorStop(.18,`rgba(${r},${g},${b},.95)`);
        gr.addColorStop(.5,`rgba(${r},${g},${b},.28)`);
        gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
        x.fillStyle=gr;x.fillRect(0,0,64,64);return c;
      });
      let W=0,H=0,C=[],S=[],D=[];
      const rnd=(a,b)=>a+Math.random()*(b-a), ci=()=>(Math.random()*sprites.length)|0;

      function spark(tmp,x0,y0){
        const a=rnd(0,6.28), r=rnd(.27,.4), sp=rnd(.03,.08), ang=tmp?rnd(0,6.28):a;
        return {x:tmp?x0:W/2+Math.cos(a)*r*W, y:tmp?y0:H/2+Math.sin(a)*r*H,
          vx:Math.cos(ang)*sp*W, vy:Math.sin(ang)*sp*H-.02*H,
          life:tmp?0:rnd(0,3), max:rnd(1.6,3.6), s:rnd(.8,1.8), c:ci(), tmp:!!tmp};
      }
      function build(){
        const small=W<360;
        C=Array.from({length:Math.round((small?6:9)*INT)},()=>({a:rnd(0,6.28),rx:rnd(.33,.49),ry:rnd(.12,.34),tl:rnd(0,3.14),tv:rnd(-.08,.08),
          v:rnd(.25,.7)*(Math.random()<.5?-1:1),s:rnd(1,1.9),c:ci(),h:[]}));
        S=Array.from({length:Math.round((small?10:15)*INT)},()=>spark(false));
        D=Array.from({length:Math.round((small?8:13)*INT)},()=>({x:rnd(0,1),y:rnd(0,1),s:rnd(.8,2),ph:rnd(0,6.28),sp:rnd(.8,2.2),c:ci()}));
      }
      function size(){
        const dpr=Math.min(devicePixelRatio||1,2), b=cv.getBoundingClientRect();
        if(!b.width||(b.width===W&&b.height===H&&C.length)) return;
        W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);build();
      }
      /* tocar ou passar o dedo no logo solta faíscas */
      function toque(e){
        if(!W) return; const b=cv.getBoundingClientRect();
        for(let i=0;i<1&&S.length<40;i++) S.push(spark(true,e.clientX-b.left,e.clientY-b.top));
      }
      stage.addEventListener("pointermove",toque); stage.addEventListener("pointerdown",toque);

      let last=performance.now(),tm=0;
      function frame(now){
        const dt=Math.min((now-last)/1000,.05)*vel; last=now; tm+=dt;
        if(W){
          ctx.clearRect(0,0,W,H); ctx.globalCompositeOperation="lighter"; ctx.lineCap="round";
          for(const d of D){
            ctx.globalAlpha=.15+.55*Math.abs(Math.sin(tm*d.sp+d.ph)); const z=d.s*5;
            ctx.drawImage(sprites[d.c],d.x*W-z/2,d.y*H-z/2,z,z);
          }
          for(const k of C){
            const t=tm*k.v+k.a, tl=k.tl+tm*k.tv, x=Math.cos(t)*k.rx, y=Math.sin(t)*k.ry;
            const px=W/2+(x*Math.cos(tl)-y*Math.sin(tl))*W, py=H/2+(x*Math.sin(tl)+y*Math.cos(tl))*H;
            k.h.push(px,py); if(k.h.length>40) k.h.splice(0,2);
            const [r,g,b]=cores[k.c], n=k.h.length/2; ctx.strokeStyle=`rgb(${r},${g},${b})`;
            for(let i=1;i<n;i++){
              const f=i/n; ctx.globalAlpha=f*.4; ctx.lineWidth=k.s*f*1.3;
              ctx.beginPath(); ctx.moveTo(k.h[2*i-2],k.h[2*i-1]); ctx.lineTo(k.h[2*i],k.h[2*i+1]); ctx.stroke();
            }
            ctx.globalAlpha=1; const z=k.s*5.5; ctx.drawImage(sprites[k.c],px-z/2,py-z/2,z,z);
          }
          for(let i=0;i<S.length;i++){
            const p=S[i]; p.life+=dt;
            if(p.life>p.max){ if(p.tmp){S.splice(i--,1);} else S[i]=spark(false); continue; }
            const cs=Math.cos(.5*dt), sn=Math.sin(.5*dt), vx=p.vx*cs-p.vy*sn; p.vy=p.vx*sn+p.vy*cs; p.vx=vx;
            p.x+=p.vx*dt; p.y+=p.vy*dt;
            ctx.globalAlpha=.85*Math.sin(Math.PI*p.life/p.max); const z=p.s*5;
            ctx.drawImage(sprites[p.c],p.x-z/2,p.y-z/2,z,z);
          }
          ctx.globalAlpha=1; ctx.globalCompositeOperation="source-over";
        }
        vivo&&requestAnimationFrame(frame);
      }
      size(); on("resize",size);
      if(window.ResizeObserver){ const ro=new ResizeObserver(size); ro.observe(cv); off.push(()=>ro.disconnect()); }
      vivo&&requestAnimationFrame(frame);
    })();

    return () => { vivo = false; off.forEach((f) => f()); };
  }, []);

  return (
    <div className="stage">
      <div className="halo" />
      {site.animarLogo && <canvas id="fx" aria-hidden="true" />}
      <div className="logobox">
        <img id="logo" src="/logo/logo.png" alt="Logo da UMBRAVE X: símbolo roxo neon com olhos e bico de ave" />
        {site.animarLogo && (
          <>
            <canvas className="smoke" id="smoke" aria-hidden="true" />
            <canvas className="spec" id="spec" aria-hidden="true" />
            <canvas className="eyes" id="eyes" aria-hidden="true" />
          </>
        )}
      </div>
    </div>
  );
}
