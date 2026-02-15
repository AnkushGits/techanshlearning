const texts = ["Web Developer","Video Editor","Content Creator","Full Stack Learner"];
let i=0,j=0,current="",isDeleting=false;
const typing=document.getElementById("typing");

function type(){
if(i<texts.length){
if(!isDeleting && j<=texts[i].length){
current=texts[i].substring(0,j++);
typing.textContent=current;
}
else if(isDeleting && j>=0){
current=texts[i].substring(0,j--);
typing.textContent=current;
}
if(j===texts[i].length){isDeleting=true;}
if(j===0 && isDeleting){isDeleting=false;i++;}
}else{i=0;}
setTimeout(type,100);
}
type();

/* ===== SCROLL ANIMATION ===== */
const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
cards.forEach(card=>{
const rect=card.getBoundingClientRect();
if(rect.top < window.innerHeight-100){
card.classList.add("show");
}
});
});
