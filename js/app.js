<<<<<<< HEAD
const correctPass="2005";
=======
const correctPass="cake2026";
>>>>>>> e621b15280a99ea527c62f3b4c074a90daef80a4

function unlock(){
 const input=document.getElementById("pass").value;

 if(input===correctPass){
  startTerminal();
 } else {
  alert("ACCESS DENIED ❌");
 }
}

function startTerminal(){
 const lines=[
  "> Access Granted...",
  "> Verifying Identity...",
  "> Loading Memories...",
  "> Injecting Happiness...",
  "> Decrypting Surprise..."
 ];

 let i=0;
 const term=document.getElementById("terminal");

 function type(){
  if(i<lines.length){
   term.innerHTML+=lines[i]+"<br>";
   i++;
   setTimeout(type,900);
  }
  else startProgress();
 }
 type();
}

function startProgress(){
 document.querySelector(".progressBox").style.display="block";

 let w=0;
 const bar=document.getElementById("bar");

 let timer=setInterval(()=>{
  w+=2;
  bar.style.width=w+"%";

  if(w>=100){
   clearInterval(timer);
   setTimeout(()=>location="video.html",800);
  }
 },60);
<<<<<<< HEAD
}

const c=document.getElementById("matrix");
const ctx=c.getContext("2d");

c.height=window.innerHeight;
c.width=window.innerWidth;

const letters="01HAPPYBIRTHDAY";
const arr=letters.split("");
const drops=[];

for(let i=0;i<256;i++) drops[i]=1;

function draw(){
 ctx.fillStyle="rgba(0,0,0,.05)";
 ctx.fillRect(0,0,c.width,c.height);

 ctx.fillStyle="#0f0";
 for(let i=0;i<drops.length;i++){
  let text=arr[Math.floor(Math.random()*arr.length)];
  ctx.fillText(text,i*10,drops[i]*10);
  drops[i]++;
  if(drops[i]*10>c.height && Math.random()>0.95)
   drops[i]=0;
 }
}
setInterval(draw,33);
=======
}
>>>>>>> e621b15280a99ea527c62f3b4c074a90daef80a4
