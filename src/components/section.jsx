import { ArrowRight } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { motion } from 'framer-motion';
const Section = () => {
const heroRef=useScrollAnimation('animate-fade-in-up')
   const [currentSlide, setCurrentSlide] = useState(0);
    useEffect(() => {
  if (heroRef.current) {
    heroRef.current.classList.add("animate-fade-in-up");
  }
}, []);

  const projects = [
    {
      title: "Accessible-Coconut",
      description: "GNU/Linux OS fully accessible for visual impairments.",
      image: "https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Laptop running accessible Linux operating system interface"
    },
    {
      title: "Sharada-Braille-Writer",
      description: "Text editor supporting braille input in 40+ languages.",
      image: "https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Close-up of a Braille text editor on a computer screen"
    },
    {
      title: "Advanced-Braille-Keyboard",
      description: "Braille keyboard app with Perkins-style input.",
      image: "https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "User typing on a Braille keyboard device"
    },
    {
      title: "Online Braille Translator",
      description: "Web-based tool for text to Braille conversion.",
      image: "https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Web application interface showing text-to-braille translation"
    },
    {
      title: "Accessible Gaming Suite",
      description: "Educational games with full accessibility support.",
      image: "https://images.pexels.com/photos/159519/back-to-school-paper-colored-paper-stationery-159519.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Colorful educational gaming interface designed for accessibility"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [projects.length]);
  return (
    <>
         <section id="main-content" ref={heroRef} role='banner'  className="pt-4 bg-white relative overflow-hidden animate-fade-in-up" 
           aria-label='Zendalona Introduction Section'> 
      <div  aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/zenda-backgr-logo.png"
          alt="Zendalona Background"
          className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] object-contain opacity-[0.08]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-teal-50/60 to-cyan-50/80"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-24 relative z-10">
     {/* <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8"> */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
          
            {/* <div className="inline-block mb-6 px-4 py-2 bg-[#1EA466]/10 rounded-full ">
              {/* <span className="text-sm font-semibold text-[#1EA466] uppercase tracking-wide">
                Vision Beyond Sight
              </span> */}
            {/* </div> */}
            
            <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
             className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Empowering Through{" "}
              <span className="bg-gradient-to-r from-[#1EA466] via-[#1EA466]-glow to-[#32CC73] bg-clip-text text-transparent">
                Accessibility
              </span>
            </motion.h1>
            
            <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }} className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              We are a non-profitable charitable organization providing free and open-source accessibility solutions for the visually challenged
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4">
             

              <button className="group flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-r from-[#1EA466] to-[#32CC73] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-emerald-300/40 hover:scale-[1.02] transition-all duration-300"
               aria-label="Get started with Zendalona">
                Get Started
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="flex items-center cursor-pointer justify-center gap-2 border border-emerald-300 text-emerald-700 hover:bg-gradient-to-r from-[#1EA466] to-[#32CC73] hover:text-white px-6 py-3 rounded-xl font-semibold shadow-sm hover:shadow-md  hover:scale-[1.02] transition-all duration-300"
               aria-label="Learn more about Zendalona"
>
                Learn More
              </button>
            </div>
          </div>
            <div className="relative flex justify-center lg:justify-end flex-col animate-fade-in-up">
            {/* <img
              src="zenda-backgr-logo.png"
              alt="Zendalona Illustration"
              className="w-[90%] max-w-md lg:max-w-lg h-auto drop-shadow-2xl object-contain"
            /> */}

             {/* <div className="relative flex flex-col items-center lg:items-end"> */}
            <div className="relative w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl">
              <div className="relative h-[500px]" role='region' aria-label='Featured Accessibility Projects Slideshow'>
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      index === currentSlide
                        ? 'opacity-100 translate-x-0'
                        : index < currentSlide
                        ? 'opacity-0 -translate-x-full'
                        : 'opacity-0 translate-x-full'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-emerald-200">{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-2 z-20">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                     aria-current={index === currentSlide ? "true" : "false"}
                  />
                ))}
              </div>
            </div>

            {/* <div className="relative mt-6 mx-6 px-4 py-2 bg-gradient-to-r from-[#1EA466]  to-[#32CC73] rounded-full backdrop-blur-sm shadow-2xl shadow-emerald-200 border border-[#1EA466]/10">
              <span className="text-sm font-semibold text-white uppercase tracking-wide">
                Vision Beyond Sight
              </span>
            </div> */}
         <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
  className="mt-6 px-6 py-3 bg-gradient-to-r  from-[#1EA466] to-[#32CC73] 
  rounded-full shadow-lg text-center backdrop-blur-sm animate-fade-in-right"
  style={{ animationDelay: "0.5s" }}
>
  <span className="text-sm font-semibold text-center text-white uppercase tracking-wide">
    Vision Beyond Sight
  </span>
</motion.div>
{/* <div className="mt-6 px-6 py-3 bg-gradient-to-r from-[#1EA466] to-[#32CC73] rounded-full shadow-lg backdrop-blur-sm">
              <span className="text-sm font-semibold text-white uppercase tracking-wide">
                Vision Beyond Sight
              </span>
            </div> */}


            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-teal-400 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-400 rounded-full opacity-20 blur-2xl"></div>
          </div>

          </div>
          </div>   
           </section> 
    </>
  )
}

export default Section