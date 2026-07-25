const firstbutton =document.getElementById('firstbutton');
const secondbutton =document.getElementById('secondbutton');
const input =document.getElementById('register');


firstbutton.addEventListener('click',function(){
    alert('FIRSTBUTTON CLICKED')
});


secondbutton.addEventListener('click',function(){
    alert('SECONDBUTTON CLICKED')
});

input.addEventListener('input',function(){
    console.log(input.value)
});