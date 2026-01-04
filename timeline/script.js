var tl=gsap.timeline()

tl.to("#full",{
    right:"-30%",
    duration:0.5,

})
tl.from("#full h4",{
    opacity:0,
    x:100,
    duration:1,
    stagger:0.3
})

tl.from("#full i",{
    opacity:0,
    rotate:180,
    y:-100,
    duration:1,
    ease:"bounce.out",
})

tl.pause()

var hamburger=document.querySelector("#nav i")

hamburger.addEventListener("click",()=>{
    hamburger.style=" display:none"
    tl.play()
})
