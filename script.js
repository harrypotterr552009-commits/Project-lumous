const book=document.querySelector(".book");

book.addEventListener("click",()=>{

document.body.style.transition="1.5s";

document.body.style.opacity="0";

setTimeout(()=>{

alert("The book opens...");

},1500);

});
