var initialPath=`M 0 100 Q 500 100 990 100`;
var finalPath=`M 10 100 Q 250 100 490 100`;

var string=document.querySelector("#string")

string.addEventListener("mousemove",function(e){
    gsap.to("svg path",{
        attr:{
            d:`M 10 100 Q ${e.x} ${e.y} 990 100`
        },
        duration:0.3,
        ease:"power3.out"
    })
    

})

string.addEventListener("mouseleave",function(){
    gsap.to("svg path",{
        attr:{
            d:initialPath,
        },
        ease: "elastic.out(1,0.1)",
        duration:1.5
    })
})