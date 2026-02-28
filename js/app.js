const correctPass="cake2026";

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
}