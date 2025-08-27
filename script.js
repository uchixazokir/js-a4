
let inp1 = document.querySelector('.inp1')


let inp2 = document.querySelector('.inp2')


let btn = document.querySelector('button')



btn.addEventListener('click',()=>{
if(inp1.value == 1234 && inp2.value == 4321){
   window.location.href = './index2.html'
}else{
    alert('error')
}




})


















