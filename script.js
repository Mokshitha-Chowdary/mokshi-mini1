const toggleButton=document.getElementById('theme-toggle');
const body=document.body;

if(localStorage.getItem('theme')==='dark'){
body.classList.add('dark');
}

toggleButton.addEventListener('click',()=>{

body.classList.toggle('dark');

if(body.classList.contains('dark')){
localStorage.setItem('theme','dark');
}else{
localStorage.setItem('theme','light');
}

});


const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');

hamburger.addEventListener('click',()=>{

navLinks.classList.toggle('active');

});


const form=document.getElementById('contact-form');

form.addEventListener('submit',(e)=>{

e.preventDefault();

const name=document.getElementById('name').value.trim();
const email=document.getElementById('email').value.trim();
const message=document.getElementById('message').value.trim();

if(name==='' || email==='' || message===''){
alert('Please fill all fields');
return;
}

const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regex.test(email)){
alert('Please enter valid email');
return;
}

alert('Message Sent Successfully');

form.reset();

});