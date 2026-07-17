document.getElementById('begin').onclick=()=>{
document.querySelector('.intro').textContent='The story begins...';
document.querySelector('h1').style.opacity='0';
setTimeout(()=>{
alert('Next chapter coming in Version 1.1 📖');
},800);
};
