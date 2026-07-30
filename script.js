const book=document.getElementById("magicBook");

book.onclick=()=>{

book.style.transform="scale(1.35)";

book.style.filter="drop-shadow(0 0 60px gold)";

document.body.style.transition="1.5s";

setTimeout(()=>{

document.body.classList.add("opening");

},1200);

}
.opening{

background:#000;

transition:2s;

}
