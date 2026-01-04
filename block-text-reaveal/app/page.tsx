import ReactLenis from "lenis/react";
import Copy from "@/components/Copy";
export default function Home() {
   return (
      <>
         <ReactLenis root>
            <nav>
               <p>Static House</p>
               <p>Menu</p>
            </nav>
            <section className="intro">
               <div className="section-bg">
                  <img
                     src="/img_1.jpg"
                     alt=""
                     className=" w-full h-full  object-cover"
                  />
               </div>
               <Copy blockColor="#fe0100">
                  <h1>
                     Framed in tungsten and showdows. every shot holds its own
                     delibarate tension.
                  </h1>
               </Copy>
            </section>

            <section className="about">
               <Copy blockColor="#fe0100">
                  <p>
                     This is cinematography in its raw form with practical
                     lamps.soft falloff, and the presense of grain that fills
                     each corner of the frame. Every room functions as a set and
                     every posture becomes a composition. Light moves across
                     furnniture and faces, shoping scenes with a natural sense
                     of depth.{" "}
                  </p>
               </Copy>
            </section>
            <section className="banner-img">
               <div className="section-bg">
                  <img
                     src="/img_2.jpg"
                     alt=""
                     className=" w-full h-full object-cover"
                  />
               </div>
            </section>
            <section className="services">
               <Copy blockColor="#fe0100">
                  <h1>
                     Still frames with bold contrast and lighting choices that
                     embrace imperfection.
                  </h1>
               </Copy>
            </section>
            <section className="banner-img">
               <div className="section-bg">
                  <img
                     src="/img_3.jpg"
                     alt=""
                     className=" w-full h-full  object-cover"
                  />
               </div>
            </section>
            <section className="cta">
               <Copy>
                  <p>
                     the camera settles into long takes and patient movement.
                     Colors stay unrefined and shadows turn into texture. The
                     image waits for action instead of chasing it. Every frame
                     forms a clear visual language built through restraint.
                  </p>
               </Copy>
            </section>
            <section className="outro">
               <div className="section-bg">
                  <img
                     src="/img_4.jpg"
                     alt=""
                     className=" w-full h-full   object-cover"
                  />
               </div>
               <Copy>
                  <h1>
                     Cinemetography thrives in the details form the grain to the
                     falloff to the glow.
                  </h1>
               </Copy>
            </section>
         </ReactLenis>
      </>
   );
}
