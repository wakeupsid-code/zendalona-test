import { Button } from "@heroui/button";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import {Link} from 'react-router-dom'
const Hero = () => {
  return (
    <section
    id="main-content"
    role="banner" 
    aria-label="Introduction to Zendalona accessibility projects"
    className="relative w-full pt-18 md:pt-20 pb-6 overflow-hidden">
      {/* Background gradient */}
      <div aria-hidden='true' className="absolute inset-0 bg-[var(--gradient-hero)] opacity-5" />
      <div  aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/zenda-backgr-logo.png"
          alt="Zendalona Background"
          className="w-[600px] h-[600px] md:w-full md:h-[800px]  object-cover opacity-[0.08]"
        />
      </div>
      {/* <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
          */}
           <div className="relative  mx-2 px-4 sm:px-8  items-start md:items-start text-left ">
        <div className=" space-y-8">
          
          {/* <h1 className="text-4xl md:text-6xl font-bold tracking-tight"> */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
          >
            Building a More{" "}
            <span className="text-emerald-400">Accessible</span> Digital World
          </motion.h1>
          
          {/* <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"> */}
          <div className="flex md:flex-row flex-col  gap-2">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="text-base md:text-xl   leading-relaxed max-w-2xl  text-[#475262]"
          >
           We are developing and maintaining free and open-source accessibility-related software. For almost over a decade, we have provided accessibility fixes to other projects on the way to creating an accessible operating system named Accessible-Coconut. Among the major projects listed below, five of them were completed as part of Google Summer of Code (GSoC).
          
</motion.p>
         <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
            className="mt-10  justify-end w-[500px]"
          >
            {/* <div
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#1EA466] to-[#32CC73]
              rounded-full shadow-xl hover:shadow-emerald-400/40 transition-all duration-300 
              backdrop-blur-sm cursor-pointer"
            > */}
              <button
  onClick={() => window.open("https://www.canva.com/design/DAG11N3K0Ms/Xalu0yEOgeVTrLwiVO1Pqw/edit", "_blank", "noopener,noreferrer")}
  aria-label="View projects demo in Canva"
  className=" w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-5
                text-base sm:text-lg font-semibold text-white uppercase tracking-wide
                rounded-full
                bg-gradient-to-r from-[#1EA466]  to-[#32CC73]
                shadow-[0_4px_20px_rgba(50,204,115,0.5)]
                hover:shadow-[0_6px_25px_rgba(50,204,115,0.6)]
                hover:scale-[1.02]
                transition-all duration-300"
>
<div className="flex w-full items-center justify-center gap-3">
            <span>Projects Demo</span>
  </div>
</button>

              {/* <ExternalLink className="h-4 w-4 text-white opacity-90" /> */}
            {/* </div> */}
          </motion.div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

   {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" variant="secondary" className="group">
              View Projects Demo
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div> */}
{/* <motion.div
  initial={{ opacity: 0, x: -40 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
  className="mt-6 px-6 py-3 bg-gradient-to-r from-[#1EA466] to-[#32CC73]
  rounded-full shadow-lg backdrop-blur-sm"
>
  <span className="text-sm font-semibold text-white uppercase tracking-wide">
    Projects Demo
  </span>
</motion.div> */}

{/* <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>10+ Years of Development</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>5 GSoC Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>100% Open Source</span>
            </div> */}
          {/* </div> */}
          