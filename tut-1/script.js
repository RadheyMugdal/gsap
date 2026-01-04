// gsap.from("#box", {
//     x:200,
//     y:200,
//     duration:4,
//     delay:2,
//     rotate:120,
//     backgroundColor:"green",
//     scale:2,
//     borderRadius:100,
// })


// gsap.from("box",{
//     x:200,
//     y:200,
//     duration:4,
//     delay:2
// })

// gsap.from("h1",{
//     opacity:0,
//     y:30,
//     duration:2,
//     delay:1,
//     stagger:-1
// })

gsap.to("#box",{
    x:1200,
    duration:2,
    delay:1,
    rotate:360,
    repeat:1,
    yoyo:true
})

var tl=gsap.timeline()

tl.from("#home",{
    opacity:0,   
    y:20,
    duration:2,


})
tl.from("#contact",{
    opacity:0,   
    y:20,
    duration:2,


})
tl.from("#about",{
    opacity:0,   
    y:20,
    duration:2,


})