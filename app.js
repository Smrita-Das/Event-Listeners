let btn1 = document.querySelector('.btn-1')
btn1.addEventListener('click', ()=>{
    btn1.innerText = 'Button 1 clicked'
})

// let btn2 = document.querySelectorAll('button')
// btn2.forEach((e)=>{
//     let btn = e.target;
//     console.log(btn.innerText)

// })

//MOUSE EVENTS

let div1 = document.querySelector('.div-1')
div1.addEventListener('mouseover', ()=>{
    div1.style.backgroundColor = 'lightblue'
})
div1.addEventListener('mouseout', ()=>{
    div1.style.backgroundColor = 'coral'
})

let div2 = document.querySelector('.div-2')
div2.addEventListener('mouseover', ()=>{
    div2.style.backgroundColor = 'red'
})
div2.addEventListener('mouseout', ()=>{
    div2.style.backgroundColor = 'lightblue'
})

//ONCHANGE EVENT

let inputs = document.querySelectorAll('input');
inputs.forEach((input) => {
    input.addEventListener('change', (e) => {
        console.log(input.value)
    })
})

//ONKEYDOWN EVENT and ONKEYUP EVENT

let input = document.querySelector('.newinput');
input.addEventListener('keydown', () => {
    console.log(input.value);
})

input.addEventListener('keyup', () => {
    console.log(input.value);
})