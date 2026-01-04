import "./style.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
   <section class="hero">
           <h1>The frame is only the beginning</h1>
        </section>
        <section class="banner">
           <div class="banner-img-container">
              <div class="img">
                 <img src="/hero.jpg" alt="" />
              </div>
              <!--mask layers-->
              <div class="img mask">
                 <img src="/hero.jpg" alt="" />
              </div>
              <div class="img mask">
                 <img src="/hero.jpg" alt="" />
              </div>
              <div class="img mask">
                 <img src="/hero.jpg" alt="" />
              </div>
              <div class="img mask">
                 <img src="/hero.jpg" alt="" />
              </div>
              <div class="img mask">
                 <img src="/hero.jpg" alt="" />
              </div>

           </div>
              <div class="banner-header">
                 <h1>The season wears confidence</h1>
              </div>
              <div class="banner-intro-text-container">
                 <div class="banner-intro-text"><h1>Surface</h1></div>
                 <div class="banner-intro-text"><h1>Layered</h1></div>
              </div>
        </section>
        <section class="outro">
           <h1>And that's the silhouette</h1>
        </section>
`;

document.addEventListener("DOMContentLoaded", () => {
   gsap.registerPlugin(ScrollTrigger, SplitText);
   const lenis = new Lenis();
   lenis.on("scroll", ScrollTrigger.update);
   gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
   });
   gsap.ticker.lagSmoothing(0);

   const bannerContainer = document.querySelector(".banner-img-container");
   const bannerIntroTextElements = gsap.utils.toArray(".banner-intro-text");
   const bannerMaskLayers = gsap.utils.toArray(".mask");
   console.log(bannerMaskLayers);
   const bannerHeader = document.querySelector(".banner-header h1");
   const splitText = new SplitText(bannerHeader, { type: "words" });
   const words = splitText.words;
   gsap.set(words, { opacity: 0 });

   bannerMaskLayers.forEach((layer, i) => {
      gsap.set(layer as HTMLElement, { scale: 0.9 - i * 0.1 });
   });

   ScrollTrigger.create({
      trigger: ".banner",
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
         const progress = self.progress;
         gsap.set(bannerContainer, {
            scale: progress,
         });
         bannerMaskLayers.forEach((layer, i) => {
            const initialScale = 0.9 - i * 0.15;
            const layerProgress = Math.min(progress / 0.9, 1);

            const currentScale =
               initialScale + layerProgress * (1 - initialScale);
            gsap.set(layer as HTMLElement, { scale: currentScale });
         });
         if (progress <= 0.9) {
            const textProgress = progress / 0.9;
            const moveDistance = window.innerWidth * 0.5;

            gsap.set(bannerIntroTextElements[0] as HTMLElement, {
               x: -textProgress * moveDistance,
            });
            gsap.set(bannerIntroTextElements[1] as HTMLElement, {
               x: textProgress * moveDistance,
            });

            if (progress >= 0.7 && progress <= 0.9) {
               const headerProgress = (progress - 0.7) / 0.2;
               const totalWords = words.length;
               words.forEach((word, i) => {
                  const wordStartDelay = i / totalWords;
                  const wordEndDelay = (i + 1) / totalWords;

                  let wordOpacity = 0;
                  if (headerProgress >= wordEndDelay) {
                     wordOpacity = 1;
                  } else if (headerProgress >= wordStartDelay) {
                     const wordProgress =
                        (headerProgress - wordStartDelay) /
                        (wordEndDelay - wordStartDelay);
                     wordOpacity = wordProgress;
                  }
                  gsap.set(word, { opacity: wordOpacity });
               });
            } else if (progress < 0.7) {
               gsap.set(bannerIntroTextElements[2] as HTMLElement, {
                  opacity: 0,
               });
            } else if (progress >= 0.9) {
               gsap.set(bannerIntroTextElements[2] as HTMLElement, {
                  opacity: 1,
               });
            }
         }
      },
   });
});
