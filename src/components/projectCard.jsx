import React, { useEffect, useRef, useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { projects } from '../data/projects';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
const ProjectCard = () => {
    const [activeCategory, setActiveCategory] = useState("All")
    const ref = useScrollAnimation("animate-fade-in-up")
    const [previousFocus, setPreviousFocus] = useState(null);
    const modalRef = useRef(null);
    const categories = ["All", "Software", "Games", "Tools", "Education"];
    const [expandedCard, setExpandedCard] = useState(null)
    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory)
    // useEffect(()=>{
    // filteredProjects()
    // },[activeCategory])
    // useEffect(() => {
    //     const handleEsc = (e) => e.key === "Escape" && setExpandedCard(null);
    //     window.addEventListener("keydown", handleEsc);
    //     return () => window.removeEventListener("keydown", handleEsc);
    //   }, []);



    const openModal = (project, id) => {
        console.log(project,"project \n",id,"id")
        setPreviousFocus(id);
        setExpandedCard(project);
        setTimeout(() => {
            if (modalRef.current) {
                const firstFocusable = modalRef.current.querySelector(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (firstFocusable) firstFocusable.focus();
            }
        }, 100);
    };

    const closeModal = () => {
        // let modalProj = expandedCard
        // setExpandedCard(null);
        // if (previousFocus !== null) {
        //     const button = document.querySelector(`#read-more-${previousFocus}`);
        //     if (button) button.focus(); // restore focus safely
        // }

        const button = document.querySelector(`#${previousFocus}`);
  if (button) button.focus();
  setExpandedCard(null);
    };
    // useEffect(() => {
    //     const liveRegion = document.getElementById("project-announcer");
    //     if (liveRegion) {
    //         liveRegion.textContent = `${filteredProjects.length} projects visible in ${activeCategory} category`;
    //     }
    // }, [filteredProjects, activeCategory]);

    useEffect(() => {
        if (!expandedCard || !modalRef.current) return;

        const focusable = modalRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeModal();

            if (e.key === "Tab") {
                if (e.shiftKey && document.activeElement === firstEl) {
                    e.preventDefault();
                    lastEl.focus();
                } else if (!e.shiftKey && document.activeElement === lastEl) {
                    e.preventDefault();
                    firstEl.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [expandedCard]);

    // useEffect(() => {
    //     // Wait until all buttons are mounted and focusable
    //     const observer = new MutationObserver(() => {
    //         const visibleButtons = document.querySelectorAll("button[id^='read-more']");
    //         visibleButtons.forEach(btn => btn.setAttribute("tabindex", "0"));
    //     });
    //     observer.observe(document.body, { childList: true, subtree: true });
    //     return () => observer.disconnect();
    // }, []);

    


    return (
        <>
            <div id="project-announcer" className="sr-only" aria-live="polite"></div>

            <div id="projects-section" className="sr-only" aria-label="Projects section starts here">
                Projects section starts here
            </div>
            <h2 className="my-6 md:my-4 text-2xl md:text-3xl text-gray-800 font-bold text-center tracking-tight">
                OUR PROJECTS
            </h2>
            <div
                role="toolbar"
                aria-label="Project category filters"
                className="grid md:grid-cols-5 grid-cols-3 gap-3 border-gray-800/10 shadow-2xl p-4 sm:p-6 md:p-8
    mx-auto

    w-[90%] sm:w-[80%] md:w-[60%]   border-[1px] rounded-full md:rounded-2xl mt-4  mb-6 justify-center">

                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        aria-pressed={activeCategory === cat}
                        className={`px-3 sm:px-4 py-1 sm:py-2  text-xs sm:text-sm  rounded-2xl  md:rounded-full cursor-pointer md:text-sm font-medium border transition-all ${activeCategory === cat
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div
                role="list"
                aria-label="List of Zendalona projects"
                className="grid sm:grid-cols-2 lg:grid-cols-3 md:px-12 p-6  gap-6">


                {filteredProjects.map((project, index) =>
                (<motion.div
                    key={index}
                    // ref={ref}
                    initial={{ opacity: 0, y: 40, rotateX: -90 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{
                        rotateY: 8,
                        rotateX: -6,
                        scale: 1.02,
                        transition: { duration: 0.2 }
                        //boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    }}
                    style={{
                        transformStyle: 'preserve-3d',
                        perspective: 1000,
                        visibility: 'visible',
                    }}
                    //tabIndex={0}
                    aria-hidden="false"
                // role='group'
                // aria-label={`Project card for ${project.title}`}
                // aria-live="polite"
                 tabIndex={-1}
            >
              {/* Inner flat layer for interactive controls so SRs/virtual clicks work */}
              <div style={{ position: "relative", zIndex: 2, transform: "translateZ(0)" }}>
                    <Card
                        //ref={ref}
                        key={index}
                        role="listitem"
                        aria-labelledby={`project-${index}-title`}

                        className={`group hover:shadow-xl transition-all ${project.color}   duration-300 border-[#E6F1EC]/50 hover:border-emerald-400 shadow-sm rounded-2xl   p-6 sm:p-8    hover:-translate-y-2 relative overflow-hidden  backdrop-blur-sm `}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        tabIndex={0}
                    >

                        <CardHeader className="flex flex-col items-center text-center">
                            <div className={`w-20 h-20 rounded-2xl ${project.color} flex  bg-white items-center justify-center mb-4 shadow-md`}>
                                <img
                                    src={project.icon}
                                    alt={`${project.title} icon`}
                                    className="w-12 h-12 object-contain "
                                />
                            </div>

                            <h3 id={`project-${index}-title`}
                                className="md:text-base sm:text-xl font-semibold text-gray-900 group-hover:text-primary py-2 transition-colors">
                                {project.title}
                            </h3>
                        </CardHeader>

                        <CardBody>


                            <p className="md:text-sm sm:text-base leading-relaxed text-gray-800">

                                <>
                                    {project.description.substring(0, 100)}...{" "}
                                    <button
                                        id={`read-more-${project.id}`}
                                        type='button'
                                        tabIndex={0}
                                        onClick={() => openModal(project, `read-more-${project.id}`)}
                                        onFocus={() => {
                                            const live = document.getElementById("project-announcer");
                                            if (live) live.textContent = `Read more about ${project.title}`;
                                        }}

                                        onKeyDown={(e) => {
                                            console.log("Key pressed:", e.key);
                                            if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                                                e.preventDefault();
                                                openModal(project,`read-more-${project.id}`);
                                            }
                                        }}

                                        aria-haspopup="dialog"
                                        aria-controls="project-modal"
                                        aria-expanded={expandedCard?.title === project.title}
                                        aria-label={`Read more about ${project.title}`}
                                        aria-labelledby={`project-${index}-title read-more-${index}`}

                                        //onClick={() => openModal(project, buttonRef.current)}
                                        className="text-black hover:underline font-medium text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"

                                    >
                                        Read more
                                    </button>
                                </>


                            </p>

                        </CardBody>
                    </Card>
                    </div>
                </motion.div>
                    //</motion.div >
                ))}
            </div>
            <AnimatePresence>
                {expandedCard && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setExpandedCard(null)}
                            //onClick={closeModal}
                            aria-hidden="true"
                        />


                        <motion.div
                            ref={modalRef}
                            id="project-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="modal-title"
                            aria-describedby="modal-desc"
                            className="fixed inset-0 z-50 flex items-center justify-center p-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}

                        >
                            <Card className={`relative max-w-2xl w-full ${expandedCard.color}  rounded-2xl shadow-2xl p-8`}>

                                <button
                                    //onClick={() => setExpandedCard(null)}
                                    onClick={closeModal}
                                    className="absolute top-4 right-4 text-gray-600 hover:text-black focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-full"
                                    aria-label="Close project details"
                                >
                                    <X className="w-6 h-6 cursor-pointer " />
                                </button>

                                <CardHeader className="flex flex-col items-center text-center">
                                    <div
                                        className={`w-24 h-24 rounded-2xl bg-white flex items-center justify-center mb-4 shadow-md ${expandedCard.color}`}
                                    >
                                        <img
                                            src={expandedCard.icon}
                                            alt={`${expandedCard.title} icon`}
                                            className="w-14 h-14 object-contain"
                                        />
                                    </div>

                                    <h2
                                        id="modal-title"
                                        className="text-2xl font-semibold text-gray-900 mb-2"
                                    >
                                        {expandedCard.title}
                                    </h2>
                                </CardHeader>

                                <CardBody>
                                    <p id='modal-desc' className="text-base leading-relaxed text-gray-800 mb-4">
                                        {expandedCard.description}
                                    </p>

                                    <button
                                        //onClick={() => setExpandedCard(null)}
                                        onClick={closeModal}
                                        className="text-emerald-700 cursor-pointer font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"
                                    >
                                        Show less
                                    </button>
                                </CardBody>
                            </Card>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </>
    )
}

export default ProjectCard


// const toggleExpand = (index) => {
//     setExpandedCard((prev) =>
//         prev.includes(index)
//             ? prev.filter((i) => i !== index)
//             : [...prev, index]
//     );
// };

//const isExpanded = expandedCard?.title === project.title;
//const ref=useScrollAnimation('animate-fade-in-up')
//const buttonRef = useRef(null);
//const isExpanded = expandedCard?.title === project.title;

{/* const shortText =
                        project.description.length > 120
                            ? project.description.substring(0, 120) + "..."
                            : project.description; */}
{/* {isExpanded ? (
                                            <>
                                                {project.description}{" "}
                                                <button
                                                    onClick={() => toggleExpand(index)}
                                                    className="text-black hover:underline font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"
                                                    aria-expanded={isExpanded}
                                                    aria-controls={`project-${index}-desc`}
                                                >
                                                    Show less
                                                </button>
                                            </>
                                        )
                                            : ( */}
{/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" /> */ }

{/* <p className="text-sm sm:text-base leading-relaxed text-gray-800">
                  {project.description}
                </p> */}
{/* <div
                key={index}
                className="group bg-white "
              > */}
{/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-emerald-400 " /> */ }
{/* {project.description.length > 120 && (
                <button
                  onClick={() => toggleExpand(index)}
                  className="mt-2 text-emerald-700 hover:underline font-medium text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? "Show less ▲" : "Read more ▼"}
                </button>
              )} */}

{/* <service.icon araia-hidden="true" className="w-7 h-7 text-white" /> */ }
