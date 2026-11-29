/* The chapter's seasonal art belongs to the original canvases, not a visitor's saved data. */
(function(){
"use strict";
var C=window.FBCanon,cache=-1,state=null;
function status(){
  var now=Math.floor(Date.now()/1000);
  if(now===cache)return state;cache=now;
  C=window.FBCanon;
  if(!C||!C.chapterPhase){state=null;return state;}
  var day=C.townDate(),phase=C.chapterPhase(),present=C.meiPresent();
  state=phase?{day:day,present:present,routine:C.meiRoutine(),hour:C.townHour(),sleeps:C.sleepsToArrival()}:null;
  return state;
}
function r(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function chain(g,x,y,n,dx,dy){
  if(n==null)return;
  r(g,x-1,y-2,2,3,'#71523c');
  for(var i=0;i<n;i++){
    var a=x+i%7*dx,b=y+Math.floor(i/7)*dy+(i%2);
    r(g,a,b,4,5,i%2?'#ede0c9':'#ae4e48');r(g,a+1,b+1,2,3,'#bca58a');
  }
}
function card(g,x,y){r(g,x,y,13,9,'#f3e4c8');r(g,x+8,y+1,4,3,'#a94d49');for(var i=0;i<3;i++)r(g,x+2,y+3+i*2,5-i,1,'#87725e');}
function scarf(g,x,y){r(g,x,y,15,5,'#a94d49');r(g,x+2,y+1,11,1,'#d6a078');r(g,x+9,y+4,5,8,'#a94d49');r(g,x+10,y+8,4,1,'#d6a078');}
function luggage(g,x,y){r(g,x+4,y-3,6,3,'#543d35');r(g,x,y,14,10,'#654b40');r(g,x+1,y+1,12,8,'#a37b5e');r(g,x+3,y+1,1,8,'#ddbb91');r(g,x+10,y+1,1,8,'#ddbb91');}
function plate(g,x,y,food){r(g,x,y,14,4,'#d6d1c4');r(g,x+2,y-1,10,4,'#f2e6d0');for(var i=0;i<4;i++)r(g,x+3+i*2,y,2,2,food);}
function kitchen(g,s,app){
 if(s.sleeps!==null)chain(g,app==='little-things'?104:52,app==='little-things'?23:14,s.sleeps,4,6);
 if(s.day>='2026-12-03'&&s.day<='2026-12-19'||s.day>='2027-01-11')card(g,app==='little-things'?8:97,app==='little-things'?30:35);
 if(s.day>='2026-12-25')scarf(g,app==='little-things'?132:106,app==='little-things'?20:42);
 if(s.present&&(s.day<='2026-12-23'||s.day>='2027-01-07'))luggage(g,app==='little-things'?143:132,app==='little-things'?68:99);
}
function table(g,s){
 if(s.day>='2026-12-24'&&s.day<='2027-01-06'){r(g,70,66,20,2,'#a94d49');r(g,72,68,16,2,'#d6a078');}
 if(s.day==='2026-12-31')plate(g,73,60,'#738044');
 if(s.day==='2027-01-06')plate(g,73,60,'#c88a4a');
 // A folded napkin, not a reservation for an absent guest.
 if(s.day>='2027-01-11')card(g,75,67);
}
function remote(g,x,y){
 r(g,x,y,28,22,'#342b35');r(g,x+2,y+2,24,18,'#8495ad');
 var W=window.FBWorld;if(W&&W.drawMei)W.drawMei(g,x+6,y+2,.5,{});
 r(g,x+11,y+22,6,2,'#342b35');r(g,x+7,y+24,14,1,'#342b35');
}
function walk(g,s,mode){
 if(mode==='corner'){scarf(g,40,72);return;}
 if(s.day>='2027-01-01'&&s.day<='2027-01-06'){
   // The walk's family moment is a small illustration in the existing scene,
   // independent of the visitor's actual route or companion.
   var W=window.FBWorld;if(W&&W.drawWei&&W.drawMei){W.drawWei(g,15,36,.65,{});W.drawMei(g,37,36,.65,{look:Object.assign({},W.meiLook(),{top:'puffer',acc:'beanie'})});}
 }
}
function grapes(g,present,day){
 if(present)return;
 // Mei's conversation is remote, not an extra person in the chair.
 remote(g,220,71);
}
function postcard(p){
 p.r(0,0,160,110,'#eee2cc');p.r(0,73,160,37,'#a47c58');p.r(13,8,65,53,'#634a38');p.r(16,11,59,47,'#8fa3b7');
 for(var i=0;i<6;i++)p.r(16+i*10,34+i%3*4,9,24-i%3*4,'#566e72');
 p.r(44,11,2,47,'#634a38');p.r(16,34,59,2,'#634a38');p.r(11,60,69,3,'#634a38');
 p.r(92,8,2,4,'#795743');for(var i=0;i<19;i++){var x=92+i%7*6,y=13+Math.floor(i/7)*9+(i%2)*2;p.r(x,y,6,8,i%2?'#f0e8d7':'#a94d49');p.r(x+2,y+2,2,4,'#b8a086');}
 p.r(20,80,33,22,'#f8edda');p.r(22,83,22,1,'#9b8570');p.r(22,87,18,1,'#9b8570');p.r(43,81,7,6,'#a94d49');
 p.r(95,79,36,17,'#9a4a48');p.r(98,82,30,2,'#d6a078');p.r(118,95,10,9,'#a94d49');
}
function cafe(g){var s=status();if(!s)return;if(s.day>='2026-12-07'&&s.day<='2026-12-19')card(g,12,42);if(s.day>='2026-12-25')scarf(g,118,74);if(s.routine==='next-door'&&window.FBWorld&&FBWorld.drawMei)FBWorld.drawMei(g,8,38,.8,{});}
function illustration(g,app,s){
 var day=s.day;
 r(g,0,0,160,80,'#e9dcc6');r(g,0,62,160,18,'#967253');
 r(g,8,8,48,38,'#644a38');r(g,10,10,44,34,'#8499ac');r(g,31,10,2,34,'#644a38');r(g,10,27,44,2,'#644a38');
 if(app==='counting-sleeps'||app==='little-things'||app==='cook-for-someone'){kitchen(g,s,'little-things');}
 else if(app==='say-hello'){card(g,70,35);if(s.present)luggage(g,100,62);else scarf(g,95,53);}
 else if(app==='borrowed-pages'){r(g,66,14,81,4,'#74533b');r(g,66,39,81,4,'#74533b');for(var i=0;i<10;i++)r(g,68+i*7,20+i%3,5,18-i%3,['#74866d','#a94d49','#b08a55'][i%3]);r(g,78,51,30,18,'#384c6c');r(g,80,53,26,14,'#d9d9c6');r(g,115,52,22,16,'#a94d49');r(g,118,54,16,1,'#ecd8b2');}
 else if(app==='station'){r(g,0,45,160,16,'#74857b');r(g,0,70,160,2,'#4b4038');r(g,0,77,160,2,'#4b4038');luggage(g,121,55);if(window.FBWorld&&s.present)FBWorld.drawMei(g,85,27,1,{});}
 else if(app==='walk-with'){r(g,0,0,160,49,'#93a9b6');r(g,0,49,160,31,'#8b876a');for(var i=0;i<8;i++){var x=i*22;r(g,x+10,19,3,33,'#6d5845');r(g,x+2,12+i%3*4,19,17,'#537260');}walk(g,s,'walk');}
 else if(app==='a-few-stems'){r(g,85,45,26,28,'#688b86');for(var i=0;i<5;i++){r(g,90+i*4,20+i%2*9,1,31,'#58734d');r(g,87+i*4,18+i%2*9,7,5,i%2?'#f0dfbb':'#aa5650');}}else if(app==='window-radio'){r(g,67,43,79,25,'#79553d');r(g,71,46,42,18,'#45372d');r(g,119,47,20,7,'#e7c389');for(var i=0;i<5;i++)r(g,120+i*4,57,2,2,'#eedec0');}else if(app==='mended'){r(g,77,38,55,5,'#e8ddc9');r(g,81,43,47,21,'#a8c0be');r(g,86,48,35,14,'#d0d4be');r(g,100,41,2,21,'#c0a25b');r(g,101,53,12,2,'#c0a25b');}else if(app==='pour-for-someone'){r(g,67,53,78,7,'#78523b');r(g,87,43,13,10,'#f2e6d0');r(g,91,44,8,2,'#513b2d');r(g,112,43,13,10,'#f2e6d0');}else if(app==='ask-popo'){card(g,75,49);scarf(g,105,41);if(window.FBWorld)FBWorld.drawPopo(g,55,26,1,{});}
 else{r(g,48,50,105,5,'#e9ddc7');r(g,53,55,95,12,'#b99770');r(g,57,67,3,13,'#634a38');r(g,141,67,3,13,'#634a38');plate(g,62,47,'#c68a50');plate(g,131,47,'#738044');r(g,95,37,3,13,'#f1e7d1');r(g,96,33,1,4,'#e6ac56');if(app==='twelve-grapes')plate(g,105,46,'#738044');}
}
window.FBWinterArt={status:status,kitchen:function(g,app){var s=status();if(s)kitchen(g,s,app);},table:function(g){var s=status();if(s)table(g,s);},walk:function(g,mode){var s=status();if(s)walk(g,s,mode);},grapes:grapes,cafe:cafe,postcard:postcard,illustration:illustration};
})();
