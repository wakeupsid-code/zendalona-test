import { Menu, Search, X } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import {Link, useLocation} from 'react-router-dom'
const Navbar = () => {
   const location = useLocation();
    const[isScrolled,setIsScrolled]=useState(false)
    const[isMobileOpen,setIsMobileOpen]=useState(false)
    const[isSearchOpen,setIsSearchOpen]=useState(false)

     const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
  if (isMobileOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
}, [isMobileOpen]);

useEffect(() => {
  const nav = document.querySelector('nav[role="navigation"]');
  if (nav) {
    nav.setAttribute('tabindex', '-1');
  }
}, []);


    const navLinks = [
    { name: "Home", link: "/" },
    { name: "Projects", link: "/projects" },
    { name: "Services", link: "#" },
    { name: "About", link: "#" },
    { name: "Contact", link: "#" },
    { name: "GSoC 2024", link: "#" },
    { name: "GSoC 2025", link: "#" },
    { name: "AI-Training", link: "#" },
  ];
  return (
    <>

            <nav
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-md"
          : "bg-green-50/90"
      }`}
      role="navigation"
  aria-label="Main navigation"
    >
    <a 
  href="#main-content"
  className="sr-only focus:not-sr-only absolute top-2 left-2 bg-white hidden text-green-700 p-2 rounded-md z-50"
>
  Skip to main content
</a>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      
        <div className="flex items-center justify-between h-20 relative overflow-hidden">
          
          <div className="flex items-center space-x-3 flex-shrink-0">
            <img
              src="zenda_logo_top.png"
              alt="Zendalona Logo"
              className="h-14 w-auto object-contain"
            />
            {/* <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
              Zendalona
            </span> */}
          </div>


          <div
            className={`hidden md:flex items-center space-x-6 transition-all duration-500 ${
              isSearchOpen ? "opacity-0 translate-y-[-20px] pointer-events-none" : "opacity-100 translate-y-0"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.link;
              return(
              <Link
                key={link.name}
                href={link.href}
                to={link.link}
                aria-current={isActive ? "page" : undefined}
                className={`${
                isActive
                  ? "text-green-700 font-semibold"
                  : "text-gray-800 hover:text-green-600"}  font-medium transition-colors relative group focus:ring-2 focus:outline-none focus:ring-[#1EA466] focus:ring-offset-2`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
              </Link>
            )})}


            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-700 hover:text-green-600 transition-colors"
              aria-label="Open search"
            >
              <Search size={20} />
            </button>
          </div>


          <div
            className={`hidden md:flex items-center absolute right-0 top-0 h-full transition-all duration-500 ${
              isSearchOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-[-20px] pointer-events-none"
            }`}
          >
            <div className="flex items-center gap-3 animate-fade-in w-80">
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search..."
  aria-label="Search website"
  className="w-full border border-emerald-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1EA466]"
radius="sm"
                size="sm"
              />
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-2 text-gray-700 hover:text-green-600 transition-colors"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
  aria-expanded={isMobileOpen}
  aria-controls="mobile-menu"
          >
            {isMobileOpen ? (
              <X className="h-6 w-6 text-green-700 transition-all duration-300 ease-in-out" />
            ) : (
              <Menu className="h-6 w-6 text-green-700 transition-all duration-300 ease-in-out" />
            )}
          </button>
        </div>


        {isMobileOpen && (
          <div id='mobile-menu'
           className="md:hidden pb-6  duration-500 ease-in-out scroll-smooth animate-fade-in-up transition-all" 
           >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-gray-800 hover:text-green-600 font-medium transition-colors py-2"
                >
                  {link.name}
                </Link>
              ))}

              <div className="flex items-center gap-2 mt-2">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full"
                  radius="sm"
                  size="sm"
                />
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-2 text-gray-700 hover:text-green-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  
    </>
  )
}

export default Navbar