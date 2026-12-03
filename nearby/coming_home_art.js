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
// Album prints use a deliberate focal object, a foreground and the town's actual
// winter sky. These are independent of the app's interactive canvas and state.
function illustration(g,app,s){
 var W=window.FBWorld, h=new Date().getHours(), dark=h<7||h>=18;
 var p=dark
   ? {wall:'#53423e',edge:'#493735',trim:'#715443',shade:'#34282c',wood:'#7e573e',light:'#a97850',ink:'#33252a',paper:'#e2c394',glass:'#393c57',cloth:'#536b67',red:'#b36758',gold:'#efbb70'}
   : {wall:'#dec6a2',edge:'#c8a885',trim:'#ad8058',shade:'#825e49',wood:'#9c704d',light:'#bd8f61',ink:'#48362f',paper:'#f6e6c3',glass:'#8fa9b9',cloth:'#617e73',red:'#a34f46',gold:'#edbf76'};
 function q(x,y,w,h,c){r(g,x,y,w,h,c);}
 function grain(x,y,w,n){
   for(var i=0;i<n;i++){var xx=(i*23+7)%(w-9);q(x+xx,y+(i*7)%10,4+i%6,1,i%3===0?p.shade:p.light);}
 }
 function base(){
   q(0,0,160,80,p.wall);q(0,0,160,3,p.edge);q(0,51,160,2,p.edge);
   q(0,53,160,27,p.edge);q(0,54,160,1,p.trim);
   for(var i=0;i<10;i++)q(8+i*16,55,1,25,p.trim);
 }
 function view(x,y,w,ht){
   q(x+2,y+2,w+12,ht+12,p.edge);q(x,y,w+10,ht+10,p.ink);
   q(x+2,y+2,w+6,ht+6,p.light);q(x+5,y+5,w,ht,p.glass);
   if(W&&W.view){
     g.save();g.beginPath();g.rect(x+5,y+5,w,ht);g.clip();
     W.view(g,x+5,y+5,w,ht,{season:'winter',h:h,branch:false});
     g.restore();
   }
   q(x+4+Math.floor(w/2),y+4,2,ht+2,p.ink);
   q(x+4,y+5+Math.floor(ht*.55),w+2,2,p.ink);
   q(x-2,y+ht+8,w+14,3,p.light);q(x,y+ht+11,w+10,2,p.shade);
 }
 function counter(y){
   q(0,y,160,80-y,p.wood);q(0,y,160,1,p.light);q(0,y+5,160,1,p.shade);
   grain(0,y+8,160,20);
 }
 function coaster(x,y,w){q(x+2,y+2,w,3,p.shade);q(x,y,w,4,p.cloth);q(x+2,y+3,w-4,1,p.paper);}
 function cup(x,y,body){
   q(x+1,y+8,15,2,p.shade);q(x+10,y+2,5,5,body);q(x+11,y+3,2,2,p.wood);
   q(x,y,11,7,body);q(x+2,y+7,7,2,body);q(x+1,y,9,2,p.paper);q(x+2,y+1,7,1,p.ink);
   q(x+2,y+3,1,3,p.paper);
 }
 function letter(x,y){
   q(x+2,y+2,26,13,p.shade);q(x,y,26,13,p.paper);
   for(var i=0;i<6;i++){q(x+i*2,y+1+i,2,1,p.trim);q(x+24-i*2,y+1+i,2,1,p.trim);}
   q(x+11,y+5,4,4,p.red);q(x+12,y+6,1,1,p.gold);
 }
 function book(x,y,w,c){
   q(x+1,y+1,w,14,p.ink);q(x,y,w,13,c);q(x+3,y+2,w-6,6,p.paper);
   q(x+5,y+4,w-10,1,p.trim);q(x+5,y+6,w-13,1,p.trim);q(x+2,y+11,w-3,1,p.light);
 }
 function radio(){
   q(79,59,69,5,p.shade);q(74,32,68,29,p.ink);q(77,30,62,2,p.ink);
   q(76,33,64,24,p.wood);q(77,33,61,1,p.light);q(78,36,33,18,p.shade);
   q(80,38,29,14,p.ink);
   for(var i=0;i<13;i++)for(var j=0;j<6;j++)q(82+i*2,39+j*2,1,1,(i+j)%3?p.trim:p.light);
   q(114,37,22,9,p.ink);q(115,38,20,7,p.gold);q(117,40,16,1,p.trim);q(128,39,1,5,p.red);
   for(var k=0;k<5;k++)q(116+k*4,41,1,2,p.ink);
   q(117,49,5,5,p.ink);q(118,50,2,1,p.paper);q(128,49,5,5,p.ink);q(129,50,2,1,p.paper);
   q(79,58,5,3,p.ink);q(132,58,5,3,p.ink);
 }
 g.save();
 try{
   base();
   if(app==='walk-with'||app==='station'){
     q(0,0,160,80,p.glass);
     if(W&&W.view)W.view(g,0,0,160,60,{season:'winter',h:h,branch:false,roofs:app==='walk-with'});
     q(0,54,160,26,dark?'#58594d':'#b0a287');q(0,68,160,12,dark?'#444843':'#918770');
     for(var i=0;i<19;i++)q((i*13)%160,56+i%15,3+i%5,1,dark?'#77766c':'#d6c7ad');
     if(app==='walk-with'){
       for(var j=0;j<3;j++){var tx=6+j*60,ty=13+(j%2)*7;q(tx+10,ty+15,3,32,p.ink);for(var z=0;z<5;z++)q(tx+8-z*2,ty+z*5,7+z*4,5,z%2?p.cloth:p.shade);}
       q(58,32,2,32,p.ink);q(54,32,10,2,p.ink);q(56,34,6,4,p.gold);
       walk(g,s,'walk');
     }else{
       q(0,68,160,2,p.ink);q(0,75,160,2,p.ink);luggage(g,121,54);
       if(W&&W.drawMei&&s.present)W.drawMei(g,85,27,1,{});
     }
     return;
   }
   if(app==='borrowed-pages'){
     q(9,8,64,48,p.ink);q(12,10,58,43,p.shade);
     for(var i=0;i<11;i++){var bx=15+i*5, bh=10+(i*7)%9;q(bx,31-bh,4,bh,[p.red,p.cloth,p.gold,p.trim][i%4]);q(bx,27,3,1,p.paper);q(bx,49-bh,4,bh,[p.cloth,p.trim,p.red][i%3]);}
     q(10,31,62,3,p.light);q(10,50,62,3,p.light);view(106,9,29,32);counter(58);
     book(80,49,37,p.cloth);q(84,48,14,11,p.paper);q(99,48,15,11,p.paper);q(98,49,1,11,p.ink);
     for(var j=0;j<3;j++){q(87,51+j*2,8,1,p.trim);q(102,51+j*2,8,1,p.trim);}
     book(120,62,24,p.red);return;
   }
   view(14,9,49,35);counter(57);
   if(app==='window-radio'){radio();coaster(24,63,19);cup(28,55,p.cloth);}
   else if(app==='counting-sleeps'||app==='cook-for-someone'||app==='little-things'){
     // The paper chain is real within the story: its length still comes from canon.
     if(s.sleeps!=null)chain(g,91,15,s.sleeps,6,8);
     if(app==='cook-for-someone'){q(91,47,27,14,p.ink);q(93,49,23,9,p.red);q(89,48,31,2,p.ink);q(97,44,15,2,p.gold);q(103,42,4,3,p.ink);plate(g,124,66,p.gold);}
     else if(app==='little-things'){
       q(102,52,22,16,p.shade);q(104,51,18,15,p.cloth);q(103,49,20,3,p.light);q(106,55,2,8,p.paper);
       q(110,58,8,5,p.paper);q(112,56,7,5,p.red);q(114,60,5,4,p.gold);
     }else{
       q(104,49,18,18,p.ink);q(106,51,14,14,p.paper);q(108,55,10,1,p.trim);
       q(109,58,3,2,p.red);q(114,58,3,2,p.trim);q(109,62,3,1,p.trim);q(114,62,3,1,p.gold);
     }
     if(s.day>='2026-12-03'&&s.day<='2026-12-19'||s.day>='2027-01-11')letter(70,63);
     if(s.day>='2026-12-25')scarf(g,129,61);
     if(s.present&&(s.day<='2026-12-23'||s.day>='2027-01-07'))luggage(g,133,49);
   }
   else if(app==='say-hello'||app==='ask-popo'){
     letter(102,53);coaster(83,65,15);cup(85,57,p.cloth);
     if(app==='say-hello'&&s.present)luggage(g,132,49);else scarf(g,128,63);
     if(app==='ask-popo'&&W&&W.drawPopo)W.drawPopo(g,50,33,.8,{});
   }
   else if(app==='a-few-stems'){
     for(var i=0;i<5;i++){
       var fx=85+i*11,fy=20+(i*13)%18,foot=104+i*3;
       for(var y=fy+4;y<57;y++)q(fx+(foot-fx)*(y-fy)/(57-fy),y,1,1,p.cloth);
       q(fx-4,fy+1,9,4,i%2?p.paper:p.red);q(fx-2,fy-1,5,8,i%2?p.paper:p.red);q(fx-1,fy+2,3,2,p.gold);
     }
     q(104,49,17,6,p.ink);q(101,54,23,10,p.cloth);q(103,64,19,4,p.cloth);q(105,55,2,10,p.paper);q(101,68,23,2,p.shade);
   }
   else if(app==='pour-for-someone'){
     q(104,33,20,21,p.ink);q(106,35,16,17,p.red);q(103,32,22,3,p.ink);q(112,29,4,3,p.ink);
     q(124,36,6,11,p.ink);q(125,38,3,7,p.wall);q(99,37,6,4,p.ink);q(107,39,2,9,p.gold);
     coaster(80,65,21);coaster(125,65,21);cup(84,56,p.paper);cup(129,56,p.cloth);
   }
   else if(app==='mended'){
     q(88,47,55,5,p.paper);q(91,52,49,8,p.cloth);q(96,60,39,5,p.cloth);q(101,65,29,3,p.ink);
     q(112,48,1,9,p.gold);q(113,56,5,1,p.gold);q(117,57,1,7,p.gold);
   }
   else{
     coaster(72,63,23);coaster(122,63,23);cup(77,56,p.cloth);cup(127,56,p.paper);
     if(app==='twelve-grapes'){plate(g,102,68,p.cloth);q(106,66,2,2,p.cloth);q(112,67,2,2,p.cloth);}
     else if(app==='two-candles'||app==='come-over'){
       q(103,48,3,13,p.paper);q(104,44,1,3,p.gold);q(101,61,7,2,p.shade);
       if(app==='two-candles'){q(113,52,3,11,p.paper);q(114,48,1,3,p.gold);}else letter(105,65);
     }
   }
 }finally{g.restore();}
}
window.FBWinterArt={status:status,kitchen:function(g,app){var s=status();if(s)kitchen(g,s,app);},table:function(g){var s=status();if(s)table(g,s);},walk:function(g,mode){var s=status();if(s)walk(g,s,mode);},grapes:grapes,cafe:cafe,postcard:postcard,illustration:illustration};
})();
