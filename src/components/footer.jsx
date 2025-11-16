import {  Mail, Heart, GitCommitIcon } from "lucide-react";
import { BiLogoFacebook, BiLogoGithub, BiLogoInstagram, BiLogoLinkedin, BiLogoTwitter } from "react-icons/bi";
import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
    <footer role="contentinfo" className="bg-muted/30 border-t border-[#1EA466]/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid  md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-fit h-fit bg-gradient-to-br  rounded-xl flex items-center justify-center">
                <img  src='zenda_logo_top.png' className="text-white w-fit h-40 font-bold text-xl"/>
              </div>
              {/* <span className="text-2xl font-bold bg-gradient-to-r from-[#1EA466] to-[#32CC73] bg-clip-text text-transparent">
                Zendalona
              </span> */}
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              A non-profit charitable organization dedicated to providing free and open-source 
              accessibility solutions for the visually challenged. Vision Beyond Sight.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
               aria-label="Visit Zendalona GitHub page"
              >
                <BiLogoGithub className="w-5 h-5 text-[#1EA466]" />
              </Link>
              <Link
                href="https://x.com/Zendalona"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <BiLogoTwitter className="w-5 h-5 text-[#1EA466]" />
              </Link>
              <Link
                href="https://www.facebook.com/people/Zendalona/61557772024226/"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <BiLogoFacebook className="w-5 h-5 text-[#1EA466]" />
              </Link>
               <Link
                href="https://www.instagram.com/zendalona/"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <BiLogoInstagram className="w-5 h-5 text-[#1EA466]" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/zendalona/"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <BiLogoLinkedin className="w-5 h-5 text-[#1EA466]" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-[#1EA466]/10 hover:bg-[#1EA466]/20 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-[#1EA466]" />
              </Link>
            </div>
          </div>


          <div className="py-12 grid  grid-cols-3  px-8 md:col-span-2">
          <div className="py-2">
            <h3 className="font-semibold text-emerald-700 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Projects
                </Link>
              </li>
             
            </ul>
          </div>
           
           
          
          <div className="py-2">
            <h3 className="font-semibold text-emerald-700 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Documentation
                </Link>
              </li>
              {/* <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Blog
                </Link>
              </li> */}
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-[#1EA466] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
                
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-muted-foreground text-sm flex items-center">
            Made with <Heart className="w-4 h-4 mx-1 text-green-600 fill-current" /> by Zendalona
          </p>
          <p className="text-muted-foreground text-sm">
            © {currentYear} Zendalona. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;