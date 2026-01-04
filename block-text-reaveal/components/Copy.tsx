"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(SplitText, ScrollTrigger);
const Copy = ({
   children,
   animateOnScroll = true,
   delay = 0,
   blockColor = "#fe0100",
   stagger = 0.15,
   duration = 0.75,
}: {
   children: React.ReactNode;
   animateOnScroll?: boolean;
   delay?: number;
   blockColor?: string;
   stagger?: number;
   duration?: number;
}) => {
   const containerRef = useRef<HTMLDivElement>(null);
   const splitRefs = useRef<SplitText[]>([]);
   const lines = useRef<Element[]>([]);
   const blocks = useRef<HTMLElement[]>([]);

   useGSAP(
      () => {
         if (!containerRef.current) return;

         splitRefs.current = [];
         lines.current = [];
         blocks.current = [];

         let elements = [];

         if (containerRef.current.hasAttribute("data-copy-wrapper")) {
            elements = Array.from(containerRef.current.children);
         } else {
            elements = [containerRef.current];
         }
         elements.forEach((element) => {
            const split = SplitText.create(element, {
               type: "lines",
               linesClass: "block-line++",
               lineThreshold: 0.1,
            });
            splitRefs.current.push(split);

            split.lines.forEach((line) => {
               const wrapper = document.createElement("div");
               wrapper.className = "block-line-wrapper";
               line.parentNode?.insertBefore(wrapper, line);
               wrapper.appendChild(line);

               const block = document.createElement("div");
               block.className = "block-revealer";
               block.style.backgroundColor = blockColor;
               block.style.zIndex = "2";
               wrapper.appendChild(block);

               lines.current.push(line);
               blocks.current.push(block);
            });
         });
         gsap.set(lines.current, { opacity: 0 });
         gsap.set(blocks.current, {
            scaleX: 0,
            transformOrigin: "left center",
         });
         const createBlockRevealAnimation = (
            block: HTMLElement,
            line: Element,
            index: number,
         ) => {
            const tl = gsap.timeline({
               delay: delay + stagger * index,
            });
            tl.to(block, {
               scaleX: 1,
               duration: duration,
               ease: "power4.inout",
            });
            tl.set(line, { opacity: 1 });
            tl.to(block, {
               scaleX: 0,
               transformOrigin: "right center",
               duration,
               ease: "power4.inOut",
            });
            return tl;
         };
         if (animateOnScroll) {
            blocks.current.forEach((block, index) => {
               const tl = createBlockRevealAnimation(
                  block,
                  lines.current[index],
                  index,
               );
               tl.pause();
               ScrollTrigger.create({
                  trigger: containerRef.current,
                  start: "top 90%",
                  once: true,
                  onEnter: () => tl.play(),
               });
            });
         } else {
            blocks.current.forEach((block, index) => {
               const tl = createBlockRevealAnimation(
                  block,
                  lines.current[index],
                  index,
               );
               tl.play();
            });
         }
         return () => {
            splitRefs.current.forEach((split) => split.revert());
            const wrappers = containerRef.current?.querySelectorAll(
               ".block-line-wrapper",
            );
            wrappers?.forEach((wrapper) => {
               if (wrapper.parentNode && wrapper.firstChild) {
                  wrapper.parentNode.insertBefore(wrapper.firstChild, wrapper);
                  wrapper.remove();
               }
            });
         };
      },
      {
         scope: containerRef,
         dependencies: [animateOnScroll, delay, blockColor, stagger, duration],
      },
   );

   return (
      <div ref={containerRef} data-copy-wrapper="true">
         {children}
      </div>
   );
};

export default Copy;
