var h1=document.querySelector("h1")

var h1Text=h1.textContent
let clutter=""
h1Text.split("").forEach((char,index)=>{
    if(index<h1Text.length/2){
        clutter+=`<span id="before"  >${char}</span>`
    }else{
        clutter+=`<span id="after" >${char}</span>`
    }
})

h1.innerHTML=clutter

gsap.from("#after",{
    y:100,
    stagger:0.3,
    duration:1,
    opacity:0,
})

gsap.from("#before",{
    y:100,
    stagger:-0.3,
    duration:1,
    opacity:0,
})
