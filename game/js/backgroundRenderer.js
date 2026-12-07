// Five cached painted layers, then only moving clouds, clockwork and light.
class BackgroundRenderer {
  constructor(seed = 1) {
    this.seed = seed >>> 0;
    this.layers = {lamp: this.makeScene('lamp'), loft: this.makeScene('loft')};
  }
  random() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  canvas(painter) {
    const canvas = document.createElement('canvas'); canvas.width=1280; canvas.height=720;
    painter(canvas.getContext('2d')); return canvas;
  }
  windowPath(ctx, loft = false) {
    ctx.beginPath();
    if(loft) {ctx.moveTo(426,558);ctx.lineTo(426,116);ctx.quadraticCurveTo(650,50,874,116);ctx.lineTo(874,558);}
    else {ctx.moveTo(300,412);ctx.lineTo(300,219);ctx.bezierCurveTo(300,27,1000,27,1000,219);ctx.lineTo(1000,412);}
    ctx.closePath();
  }
  gear(ctx,x,y,r,teeth,angle=0,color=PALETTE.brass) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=color;ctx.lineWidth=2;
    ctx.beginPath();
    for(let i=0;i<teeth*4;i++) {const a=i*Math.PI*2/(teeth*4);const rr=(i%4===1||i%4===2)?r:r-7;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r-13,0,7);ctx.arc(0,0,r-20,0,7);ctx.stroke();
    for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3);ctx.fillStyle=color;ctx.globalAlpha=.6;ctx.fillRect(9,-3,r-31,6);ctx.restore();}
    // Short uneven marks catch light on old, scratched brass.
    ctx.save();ctx.globalAlpha=.22;ctx.strokeStyle=color;ctx.lineWidth=.65;
    for(let i=0;i<teeth;i++){const a=i*2.39996;const rr=r-15+(i%3)*2;ctx.beginPath();ctx.arc(0,0,rr,a,a+.02+(i%4)*.012);ctx.stroke();}
    ctx.restore();
    ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fillStyle=PALETTE.ink;ctx.fill();ctx.stroke();
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,3,0,7);ctx.fill();ctx.restore();
  }
  makeScene(scene) {
    const loft=scene==='loft';
    return [
      this.canvas(ctx=>this.paintSky(ctx,loft)),
      this.canvas(ctx=>this.paintWalls(ctx,loft)),
      this.canvas(ctx=>this.paintFurniture(ctx,loft)),
      this.canvas(ctx=>this.paintMechanism(ctx,loft)),
      this.canvas(ctx=>this.paintFrame(ctx,loft))
    ];
  }
  paintSky(ctx,loft) {
    const sky=ctx.createLinearGradient(0,80,0,430);sky.addColorStop(0,PALETTE.dusk);sky.addColorStop(.65,PALETTE.steel);sky.addColorStop(1,PALETTE.cloud);
    ctx.fillStyle=sky;ctx.fillRect(0,70,1280,510);
    // Far cloud banks are broken, dry-brush silhouettes rather than flat bands.
    for(let j=0;j<8;j++) {
      const y=120+j*26;ctx.fillStyle=j%2?'rgba(27,35,57,.27)':'rgba(47,59,87,.36)';ctx.beginPath();ctx.moveTo(200,y);
      for(let x=200;x<=1100;x+=45)ctx.lineTo(x,y+Math.sin(x*.018+j)*11+this.random()*11);
      ctx.lineTo(1100,y+35);ctx.lineTo(200,y+35);ctx.closePath();ctx.fill();
    }
    ctx.fillStyle=PALETTE.dusk;ctx.fillRect(0,345,1280,215);
    ctx.strokeStyle=PALETTE.steel;
    for(let i=0;i<65;i++){const x=250+this.random()*790,y=348+this.random()*90;ctx.globalAlpha=.12+this.random()*.18;ctx.lineWidth=.7+this.random();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+10+this.random()*70,y-this.random()*3);ctx.stroke();}
    ctx.globalAlpha=1;
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(270,416);ctx.lineTo(320,378);ctx.lineTo(362,385);ctx.lineTo(398,355);ctx.lineTo(432,376);ctx.lineTo(485,405);ctx.closePath();ctx.fill();
    ctx.strokeStyle=PALETTE.steel;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(315,380);ctx.lineTo(359,387);ctx.lineTo(398,358);ctx.stroke();
    ctx.strokeStyle='rgba(232,226,213,.13)';
    for(let i=0;i<90;i++){const x=280+this.random()*750,y=94+this.random()*340;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+20+this.random()*25);ctx.stroke();}
    // A single distant fishing boat gives the sea its human scale.
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(795,358);ctx.lineTo(831,358);ctx.lineTo(822,364);ctx.lineTo(801,363);ctx.closePath();ctx.fill();
    ctx.fillRect(812,331,1,28);ctx.beginPath();ctx.moveTo(814,333);ctx.lineTo(828,354);ctx.lineTo(814,354);ctx.fill();
  }
  paintWalls(ctx,loft) {
    const room=ctx.createRadialGradient(650,330,80,650,300,740);room.addColorStop(0,PALETTE.steel);room.addColorStop(.48,PALETTE.cloud);room.addColorStop(1,PALETTE.ink);
    ctx.fillStyle=room;ctx.beginPath();ctx.rect(0,72,1280,510);this.windowPathAppend(ctx,loft);ctx.fill('evenodd');
    // Masonry joints follow the curvature of a tower.
    ctx.save();ctx.beginPath();ctx.rect(0,72,1280,510);this.windowPathAppend(ctx,loft);ctx.clip('evenodd');
    ctx.strokeStyle='rgba(74,91,122,.24)';ctx.lineWidth=1;
    for(let y=96,row=0;y<470;y+=42,row++){ctx.beginPath();ctx.moveTo(20,y);ctx.quadraticCurveTo(640,y+25,1260,y);ctx.stroke();for(let x=20+(row%2)*95;x<1280;x+=190){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y+41);ctx.stroke();}}
    for(let i=0;i<900;i++){const x=this.random()*1280,y=80+this.random()*450;ctx.strokeStyle=this.random()>.5?'rgba(139,115,85,.05)':'rgba(23,26,36,.13)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8+this.random()*25,y-this.random()*4);ctx.stroke();}
    ctx.restore();
    this.windowPath(ctx,loft);ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=23;ctx.stroke();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.8;ctx.stroke();
    this.windowPath(ctx,loft);ctx.save();ctx.clip();
    ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=10;
    const mullions=loft?[482,818]:[442,650,858];
    for(const x of mullions){ctx.beginPath();ctx.moveTo(x,74);ctx.lineTo(x,430+(loft?130:0));ctx.stroke();ctx.strokeStyle='rgba(139,115,85,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+5,74);ctx.lineTo(x+5,550);ctx.stroke();ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=10;}
    ctx.beginPath();ctx.moveTo(290,258);ctx.lineTo(1005,258);ctx.stroke();ctx.strokeStyle='rgba(139,115,85,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(290,263);ctx.lineTo(1005,263);ctx.stroke();ctx.restore();
    const floor=ctx.createLinearGradient(0,448,0,584);floor.addColorStop(0,PALETTE.cloud);floor.addColorStop(1,PALETTE.ink);ctx.fillStyle=floor;ctx.fillRect(0,loft?470:450,1280,134);
    ctx.strokeStyle='rgba(139,115,85,.30)';ctx.lineWidth=1;
    for(let i=-8;i<17;i++){ctx.beginPath();ctx.moveTo(650+(i-5)*31,450);ctx.lineTo(650+(i-5)*178,586);ctx.stroke();}
    for(const y of [460,482,518,570]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1280,y);ctx.stroke();}
    for(let i=0;i<190;i++){const x=this.random()*1280,y=457+this.random()*118;ctx.strokeStyle='rgba(139,115,85,.10)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+6+this.random()*44,y+1);ctx.stroke();}
    if(!loft){
      // Low, reflected amber light leaves the floor's perspective grain visible.
      for(const [x,y,w,h,alpha] of [[640,560,300,60,.10],[210,540,160,40,.08]]){
        ctx.save();ctx.translate(x,y);ctx.scale(w/2,h/2);
        const pool=ctx.createRadialGradient(0,0,0,0,0,1);pool.addColorStop(0,`rgba(217,143,78,${alpha})`);pool.addColorStop(1,'rgba(217,143,78,0)');
        ctx.fillStyle=pool;ctx.fillRect(-1,-1,2,2);ctx.restore();
      }
    }
    ctx.fillStyle='rgba(23,26,36,.35)';ctx.fillRect(0,443,1280,9);
  }
  windowPathAppend(ctx,loft) {
    if(loft){ctx.moveTo(426,558);ctx.lineTo(426,116);ctx.quadraticCurveTo(650,50,874,116);ctx.lineTo(874,558);}
    else {ctx.moveTo(300,412);ctx.lineTo(300,219);ctx.bezierCurveTo(300,27,1000,27,1000,219);ctx.lineTo(1000,412);}
    ctx.closePath();
  }
  paintFurniture(ctx,loft) {
    if(loft){
      // Narrow iron ladder returns to the room above.
      ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=15;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(209,116);ctx.lineTo(222,521);ctx.moveTo(278,111);ctx.lineTo(291,521);ctx.stroke();
      ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(214,116);ctx.lineTo(227,521);ctx.moveTo(283,111);ctx.lineTo(296,521);ctx.stroke();
      for(let y=140;y<520;y+=33){ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(212+(y-140)*.034,y);ctx.lineTo(282+(y-140)*.034,y);ctx.stroke();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1;ctx.stroke();}
      ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(848,478);ctx.lineTo(982,478);ctx.lineTo(1033,527);ctx.lineTo(870,529);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(860,484);ctx.lineTo(976,484);ctx.lineTo(1016,521);ctx.lineTo(879,522);ctx.closePath();ctx.stroke();ctx.strokeStyle=PALETTE.amber;ctx.beginPath();ctx.moveTo(882,522);ctx.lineTo(1014,521);ctx.stroke();
      ctx.fillStyle=PALETTE.brass;ctx.beginPath();ctx.ellipse(938,500,9,3,.15,0,7);ctx.fill();
      // The vertical counterweight casing.
      ctx.fillStyle=PALETTE.ink;ctx.fillRect(1090,104,31,400);ctx.strokeStyle=PALETTE.brass;ctx.strokeRect(1090,104,31,400);
      for(let y=105;y<490;y+=18){ctx.strokeStyle=PALETTE.steel;ctx.beginPath();ctx.moveTo(1096,y);ctx.lineTo(1114,y+10);ctx.stroke();}
      return;
    }
    // Agatha's chair: a high curved back, deep seat and brass-tipped rockers.
    ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(210,455);ctx.lineTo(204,327);ctx.quadraticCurveTo(258,282,316,330);ctx.lineTo(321,455);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(216,449);ctx.lineTo(215,333);ctx.quadraticCurveTo(264,300,305,335);ctx.lineTo(311,449);ctx.strokeStyle=PALETTE.steel;ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.fillRect(198,431,132,18);ctx.strokeStyle=PALETTE.brass;ctx.beginPath();ctx.moveTo(198,431);ctx.lineTo(330,431);ctx.stroke();
    ctx.lineWidth=5;ctx.strokeStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(221,445);ctx.lineTo(214,481);ctx.moveTo(302,445);ctx.lineTo(311,481);ctx.stroke();
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(193,481);ctx.quadraticCurveTo(264,494,332,479);ctx.stroke();
    // The keeper's desk, drawn in planes so its drawer is obvious at a glance.
    ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(891,435);ctx.lineTo(1129,418);ctx.lineTo(1204,443);ctx.lineTo(951,465);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=PALETTE.dusk;ctx.beginPath();ctx.moveTo(951,465);ctx.lineTo(1204,443);ctx.lineTo(1190,503);ctx.lineTo(955,522);ctx.closePath();ctx.fill();ctx.strokeStyle=PALETTE.brass;ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(897,443);ctx.lineTo(951,465);ctx.lineTo(955,522);ctx.lineTo(913,505);ctx.closePath();ctx.fill();
    ctx.lineWidth=13;ctx.strokeStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(956,509);ctx.lineTo(951,552);ctx.moveTo(1182,498);ctx.lineTo(1190,537);ctx.moveTo(919,498);ctx.lineTo(918,532);ctx.stroke();
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(965,472);ctx.lineTo(1187,453);ctx.lineTo(1180,484);ctx.lineTo(966,503);ctx.closePath();ctx.stroke();
    ctx.strokeStyle=PALETTE.amber;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(1060,478);ctx.lineTo(1090,476);ctx.stroke();
    ctx.fillStyle=PALETTE.brass;ctx.beginPath();ctx.arc(1075,487,2,0,7);ctx.fill();
    // A small closed ledger, loose scraps and the cold cup.
    ctx.save();ctx.translate(1008,437);ctx.rotate(-.09);ctx.fillStyle=PALETTE.paper;ctx.globalAlpha=.7;ctx.fillRect(-26,-8,55,20);ctx.globalAlpha=1;ctx.fillStyle=PALETTE.ink;ctx.fillRect(-30,-12,55,20);ctx.strokeStyle=PALETTE.brass;ctx.strokeRect(-30,-12,55,20);ctx.beginPath();ctx.moveTo(-24,-12);ctx.lineTo(-24,8);ctx.stroke();ctx.fillStyle=PALETTE.brass;ctx.font='7px Georgia';ctx.fillText('KEEPER',-16,-1);ctx.fillStyle=PALETTE.light;ctx.globalAlpha=.9;ctx.fillRect(19,-12,6,3);ctx.restore();
    ctx.fillStyle=PALETTE.steel;ctx.beginPath();ctx.ellipse(1118,434,25,5,0,0,7);ctx.fill();ctx.fillStyle=PALETTE.dusk;ctx.strokeStyle=PALETTE.brass;ctx.beginPath();ctx.moveTo(1104,412);ctx.lineTo(1108,430);ctx.quadraticCurveTo(1120,438,1131,429);ctx.lineTo(1134,411);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(1119,412,15,4,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(1136,418,6,-1.5,1.5);ctx.stroke();
    ctx.strokeStyle=PALETTE.amber;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(1119,412,15,4,0,0,7);ctx.stroke();
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(955,420);ctx.lineTo(958,397);ctx.lineTo(969,381);ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.moveTo(941,399);ctx.lineTo(973,398);ctx.lineTo(983,414);ctx.lineTo(933,417);ctx.closePath();ctx.fill();ctx.stroke();
  }
  paintMechanism(ctx,loft) {
    if(loft){
      // Dense machinery climbs beyond the top and bottom edges of the shaft.
      for(const g of [[398,133,96,24],[556,130,59,16],[1010,226,122,28],[413,391,129,32],[593,485,73,20],[874,432,63,18],[934,88,78,18]])this.gear(ctx,...g,0,PALETTE.steel);
      ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(610,80);ctx.lineTo(610,558);ctx.moveTo(665,80);ctx.lineTo(665,558);ctx.stroke();
      for(let y=91;y<556;y+=20){ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(637,y,27,5,0,0,7);ctx.stroke();}
      ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(693,400);ctx.lineTo(750,400);ctx.lineTo(769,536);ctx.lineTo(674,536);ctx.closePath();ctx.fill();ctx.stroke();
      this.gear(ctx,720,300,100,28,0,PALETTE.brass);
      ctx.beginPath();ctx.arc(720,300,71,0,7);ctx.fillStyle=PALETTE.dusk;ctx.fill();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.arc(720,300,28,0,7);ctx.fillStyle=PALETTE.ink;ctx.fill();ctx.strokeStyle=PALETTE.amber;ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(706,291);ctx.lineTo(728,291);ctx.lineTo(736,300);ctx.lineTo(728,309);ctx.lineTo(706,309);ctx.closePath();ctx.fillStyle=PALETTE.brass;ctx.fill();ctx.fillStyle=PALETTE.ink;ctx.fillRect(711,296,17,8);
      return;
    }
    // The heart's architectural supports and off-centre train of smaller gears.
    ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(608,416);ctx.lineTo(692,416);ctx.lineTo(718,506);ctx.lineTo(580,506);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=PALETTE.cloud;ctx.fillRect(596,498,107,13);ctx.fillStyle=PALETTE.ink;ctx.fillRect(574,511,150,15);ctx.strokeRect(574,511,150,15);
    ctx.beginPath();ctx.moveTo(626,435);ctx.lineTo(675,435);ctx.lineTo(687,487);ctx.lineTo(615,487);ctx.closePath();ctx.stroke();
    for(const g of [[484,379,57,16],[526,269,42,14],[778,369,52,16],[752,212,37,12],[551,433,36,12]])this.gear(ctx,...g,0,PALETTE.brass);
    this.gear(ctx,650,330,130,36,0,PALETTE.brass);
    ctx.beginPath();ctx.arc(650,330,106,0,7);ctx.fillStyle=PALETTE.dusk;ctx.fill();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(650,330,116,0,7);ctx.strokeStyle='rgba(244,217,160,.5)';ctx.lineWidth=1;ctx.stroke();
    for(let i=0;i<60;i++){const a=i*Math.PI/30;ctx.strokeStyle=i%5===0?PALETTE.brass:PALETTE.steel;ctx.beginPath();ctx.moveTo(650+Math.cos(a)*108,330+Math.sin(a)*108);ctx.lineTo(650+Math.cos(a)*(i%5===0?99:104),330+Math.sin(a)*(i%5===0?99:104));ctx.stroke();}
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(557,303);ctx.lineTo(744,354);ctx.moveTo(576,392);ctx.lineTo(721,264);ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.arc(650,330,70,0,7);ctx.fill();
    for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){ctx.fillStyle=PALETTE.brass;ctx.beginPath();ctx.arc(650+Math.cos(a)*122,330+Math.sin(a)*122,3,0,7);ctx.fill();}
    // A pressure gauge and pipe make the mainspring a real machine.
    ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(783,425);ctx.lineTo(810,425);ctx.lineTo(810,301);ctx.lineTo(793,301);ctx.stroke();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.3;ctx.stroke();
    ctx.beginPath();ctx.arc(811,279,23,0,7);ctx.fillStyle=PALETTE.ink;ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(811,279,17,0,7);ctx.strokeStyle=PALETTE.steel;ctx.stroke();ctx.strokeStyle=PALETTE.amber;ctx.beginPath();ctx.moveTo(811,279);ctx.lineTo(798,285);ctx.stroke();
  }
  paintFrame(ctx,loft) {
    // Foreground trusses frame the scene, never cover the interaction marks.
    ctx.fillStyle=loft?PALETTE.ink:PALETTE.dusk;ctx.beginPath();ctx.moveTo(0,56);ctx.lineTo(1280,56);ctx.lineTo(1280,108);ctx.lineTo(40,97);ctx.lineTo(0,172);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(0,72);ctx.lineTo(75,72);ctx.lineTo(190,223);ctx.lineTo(164,238);ctx.closePath();ctx.fill();
    if(!loft){ctx.strokeStyle=PALETTE.steel;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,172);ctx.lineTo(40,97);ctx.lineTo(1280,108);ctx.moveTo(0,72);ctx.lineTo(164,238);ctx.lineTo(190,223);ctx.stroke();}
    ctx.strokeStyle=PALETTE.brass;ctx.globalAlpha=.45;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(52,98);ctx.lineTo(167,227);ctx.moveTo(70,100);ctx.lineTo(1230,110);ctx.stroke();ctx.globalAlpha=1;
    ctx.fillStyle=PALETTE.ink;ctx.fillRect(0,565,1280,17);ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,565);ctx.lineTo(1280,565);ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.fillRect(45,489,12,91);ctx.fillRect(1210,474,14,110);ctx.strokeStyle=PALETTE.brass;ctx.globalAlpha=.45;ctx.beginPath();ctx.moveTo(57,491);ctx.lineTo(57,564);ctx.moveTo(1210,475);ctx.lineTo(1210,564);ctx.stroke();ctx.globalAlpha=1;
    // Perimeter vignetting and small flecks give the flat paths a painted surface.
    const shade=ctx.createRadialGradient(650,333,270,650,333,715);shade.addColorStop(0,'rgba(23,26,36,0)');shade.addColorStop(1,loft?'rgba(23,26,36,.8)':'rgba(23,26,36,.56)');ctx.fillStyle=shade;ctx.fillRect(0,75,1280,507);
    for(let i=0;i<2200;i++){ctx.fillStyle=i%2?'rgba(232,226,213,.025)':'rgba(23,26,36,.055)';ctx.fillRect(this.random()*1280,80+this.random()*490,1+this.random()*2,1);}
    ctx.fillStyle=PALETTE.brass;ctx.font='10px Georgia';ctx.letterSpacing='2px';ctx.fillText(loft?'IV · THE GEAR LOFT':'I · THE LAMP ROOM',32,548);ctx.letterSpacing='0px';
  }
  render(ctx, sceneId, time, state = {}, shotMode = false) {
    const loft=sceneId==='loft',endingShot=loft&&state.endingShot,layers=this.layers[loft?'loft':'lamp'];
    ctx.drawImage(layers[0],0,0);
    ctx.save();this.windowPath(ctx,loft);ctx.clip();
    for(let i=0;i<5;i++){const x=320+((i*143+time*5)%700),y=160+i*31;const cloud=ctx.createRadialGradient(x,y,2,x,y,145);cloud.addColorStop(0,'rgba(74,91,122,.15)');cloud.addColorStop(1,'rgba(74,91,122,0)');ctx.fillStyle=cloud;ctx.fillRect(x-145,y-145,290,290);}
    ctx.restore();
    ctx.drawImage(layers[1],0,0);ctx.drawImage(layers[2],0,0);
    if(endingShot)this.drawEndingMechanism(ctx,time);
    else {
      ctx.drawImage(layers[3],0,0);
      if(!loft)this.drawHeart(ctx,time,state,shotMode);
      else if(state.lampLit){this.gear(ctx,556,130,59,16,time*.24,PALETTE.brass);this.gear(ctx,874,432,63,18,-time*.22,PALETTE.brass);}
    }
    if(!loft && state.unsealed)this.drawHatch(ctx);
    if(endingShot&&state.lampLit){this.drawEndingBeam(ctx);this.drawInsertedWatch(ctx,time,true);}
    else {
      if(loft && state.lampLit)this.drawInsertedWatch(ctx,time);
      if(state.lampLit)this.drawLight(ctx,time,loft);
    }
    ctx.drawImage(layers[4],0,0);
  }
  drawHeart(ctx,time,state,shotMode=false) {
    // Photo mode holds the warm spiral at peak; the cold ember is already static.
    const warm=state.oiled||state.lampLit,pulse=shotMode?1:.5+Math.sin(time*1.7)*.5;
    const glow=ctx.createRadialGradient(650,330,warm?12:0,650,330,warm?190:75);glow.addColorStop(0,warm?'rgba(217,143,78,.24)':'rgba(217,143,78,.35)');glow.addColorStop(1,'rgba(217,143,78,0)');ctx.fillStyle=glow;ctx.fillRect(445,125,410,410);
    ctx.save();ctx.translate(650,330);if(state.lampLit)ctx.rotate(time*.35);
    ctx.strokeStyle=warm?PALETTE.amber:PALETTE.brass;ctx.lineWidth=warm?3:2;ctx.shadowColor=PALETTE.amber;ctx.shadowBlur=warm?8+pulse*4:0;
    ctx.beginPath();for(let i=0;i<450;i++){const a=i*.055,r=5+i*.132;const x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
    // One broken strand: the visibly interrupted mechanism.
    if(!warm){ctx.strokeStyle=PALETTE.dusk;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(31,-40);ctx.lineTo(47,-29);ctx.stroke();ctx.strokeStyle=PALETTE.amber;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(31,-39);ctx.lineTo(35,-34);ctx.moveTo(42,-32);ctx.lineTo(47,-30);ctx.stroke();}
    ctx.shadowBlur=0;ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=warm?PALETTE.light:PALETTE.brass;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.stroke();if(!warm){ctx.fillStyle='rgba(244,217,160,.85)';ctx.beginPath();ctx.arc(0,0,5,0,7);ctx.fill();}ctx.restore();
    ctx.fillStyle=state.unsealed?PALETTE.ink:PALETTE.brass;ctx.strokeStyle=state.unsealed?PALETTE.amber:PALETTE.ink;ctx.lineWidth=1;ctx.beginPath();ctx.arc(675,467,8,0,7);ctx.fill();ctx.stroke();
  }
  drawHatch(ctx) {
    ctx.save();ctx.fillStyle=PALETTE.ink;ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(766,497);ctx.lineTo(842,489);ctx.lineTo(878,543);ctx.lineTo(781,551);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(217,143,78,.65)';ctx.beginPath();ctx.moveTo(768,498);ctx.lineTo(783,548);ctx.lineTo(877,541);ctx.stroke();
    ctx.fillStyle=PALETTE.cloud;ctx.beginPath();ctx.moveTo(766,495);ctx.lineTo(842,487);ctx.lineTo(828,449);ctx.lineTo(759,458);ctx.closePath();ctx.fill();ctx.strokeStyle=PALETTE.brass;ctx.stroke();
    ctx.beginPath();ctx.moveTo(804,507);ctx.lineTo(812,544);ctx.moveTo(828,505);ctx.lineTo(838,541);ctx.stroke();
    for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(807+i*2,516+i*10);ctx.lineTo(831+i*2,514+i*10);ctx.stroke();}ctx.restore();
  }
  drawInsertedWatch(ctx,time,endingShot=false) {
    ctx.save();ctx.translate(720,300);
    const radius=endingShot?73:72;
    const halo=ctx.createRadialGradient(0,0,15,0,0,radius);halo.addColorStop(0,endingShot?'rgba(217,143,78,.5)':'rgba(217,143,78,.29)');halo.addColorStop(1,'rgba(217,143,78,0)');ctx.fillStyle=halo;ctx.fillRect(-radius,-radius,radius*2,radius*2);
    if(endingShot){
      ctx.strokeStyle='rgba(217,143,78,.5)';ctx.lineWidth=4;ctx.shadowColor=PALETTE.amber;ctx.shadowBlur=12;
      ctx.beginPath();ctx.arc(0,0,73,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;
      ctx.scale(55/33,55/33);
    }
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(27,-23);ctx.bezierCurveTo(54,-36,51,5,42,14);ctx.bezierCurveTo(34,25,56,28,50,36);ctx.stroke();
    ctx.fillStyle=PALETTE.brass;ctx.fillRect(-5,-39,10,10);ctx.strokeStyle=PALETTE.light;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,-42,7,5,0,0,7);ctx.stroke();
    ctx.beginPath();ctx.arc(0,0,33,0,7);ctx.fillStyle=PALETTE.brass;ctx.fill();ctx.strokeStyle=PALETTE.light;ctx.lineWidth=endingShot?2/(55/33):1.5;ctx.stroke();
    const face=ctx.createRadialGradient(-10,-9,0,0,0,29);face.addColorStop(0,PALETTE.paper);face.addColorStop(1,PALETTE.light);ctx.beginPath();ctx.arc(0,0,28,0,7);ctx.fillStyle=face;ctx.fill();
    ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1;
    for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.beginPath();ctx.moveTo(Math.sin(a)*23,-Math.cos(a)*23);ctx.lineTo(Math.sin(a)*26,-Math.cos(a)*26);ctx.stroke();}
    ctx.strokeStyle=PALETTE.ink;ctx.lineWidth=2;ctx.lineCap='round';
    const minute=47*Math.PI/30-Math.PI/2+Math.sin(time*.45)*.06;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(minute)*20,Math.sin(minute)*20);ctx.moveTo(0,0);ctx.lineTo(-2,-14);ctx.stroke();
    ctx.fillStyle=PALETTE.ink;ctx.beginPath();ctx.arc(0,0,2.5,0,7);ctx.fill();ctx.restore();
  }
  endingBeamPath(ctx,spread=1) {
    ctx.beginPath();ctx.moveTo(720,300);
    ctx.lineTo(1280,120-130*spread);ctx.lineTo(1280,120+130*spread);ctx.closePath();
  }
  drawEndingMechanism(ctx,time) {
    const paint=()=>{
      ctx.drawImage(this.layers.loft[3],0,0);
      this.gear(ctx,556,130,59,16,time*.24,PALETTE.brass);
      this.gear(ctx,874,432,63,18,-time*.22,PALETTE.brass);
    };
    // Split the same machinery at the light boundary, retaining fine teeth and spokes.
    ctx.save();ctx.filter='brightness(85%)';paint();ctx.restore();
    ctx.save();this.endingBeamPath(ctx);ctx.clip();ctx.filter='brightness(135%)';paint();ctx.restore();
  }
  drawEndingBeam(ctx) {
    ctx.save();
    // Nested, non-overlapping wedges soften the edge without washing the whole shaft.
    const bands=32;
    for(let i=0;i<bands;i++){
      const outer=1-i/bands,inner=1-(i+1)/bands;
      const edge=i/(bands-1),alpha=.15+.4*Math.sin(edge*Math.PI/2);
      const mix=Math.sin(edge*Math.PI/2);
      const red=Math.round(217+(244-217)*mix),green=Math.round(143+(217-143)*mix),blue=Math.round(78+(160-78)*mix);
      ctx.fillStyle=`rgba(${red},${green},${blue},${alpha})`;
      this.endingBeamPath(ctx,outer);
      ctx.moveTo(720,300);ctx.lineTo(1280,120-130*inner);ctx.lineTo(1280,120+130*inner);ctx.closePath();
      ctx.fill('evenodd');
    }
    ctx.restore();
  }
  drawLight(ctx,time,loft) {
    ctx.save();const x=loft?720:650,y=loft?242:180;
    const halo=ctx.createRadialGradient(x,y,6,x,y,290);halo.addColorStop(0,'rgba(244,217,160,.40)');halo.addColorStop(.25,'rgba(217,143,78,.14)');halo.addColorStop(1,'rgba(217,143,78,0)');ctx.fillStyle=halo;ctx.fillRect(x-290,y-290,580,580);
    ctx.translate(x,y);ctx.rotate(-.36+Math.sin(time*.28)*.12);const beam=ctx.createLinearGradient(0,0,700,0);beam.addColorStop(0,'rgba(244,217,160,.52)');beam.addColorStop(1,'rgba(244,217,160,0)');ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(-10,-7);ctx.lineTo(780,-170);ctx.lineTo(780,210);ctx.lineTo(-10,7);ctx.closePath();ctx.fill();
    ctx.rotate(Math.PI);ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(600,-140);ctx.lineTo(600,165);ctx.lineTo(0,7);ctx.fill();ctx.restore();
  }
}
