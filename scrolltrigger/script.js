// gsap.from("#page1 #box",{
//     scale:0,
//     delay:1,
//     rotate:360,
//     duration:1,
// })



// gsap.from("#page2 #box",{
//     scale:0,
//     delay:1,
//     rotate:360,
//     duration:1,
//     scrollTrigger:{
//         trigger:"#page2 #box",
//         scroller:"body",
//         markers:true,
//         start:"top 90%",
//         scrub:5,
//         pin:true
//     }
// })
// gsap.from("#page3 #box",{
//     scale:0,
//     delay:1,
//     rotate:360,
//     duration:1,
// })


gsap.to("#page2 h1",{
    transform:"translateX(-105%)",
    scrollTrigger:{
        trigger:"#page2",
        scroller:"body",
        start:"top 0%",
        end:"top -100%",
        markers:true,
        scrub:1,
        pin:true
    }

})