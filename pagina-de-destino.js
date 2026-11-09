

function voltar(){
window.location.href="index.html";
}

/* Confete */

function criarConfete(){

for(let i=0;i<40;i++){

let confete=document.createElement("div");

confete.classList.add("confetti");

confete.style.left=Math.random()*100+"vw";

confete.style.backgroundColor=
["red","yellow","blue","green","orange","pink"][Math.floor(Math.random()*6)];

confete.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(confete);

setTimeout(()=>{confete.remove()},5000);

}

}

criarConfete();

