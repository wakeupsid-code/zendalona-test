import { Card, CardBody, CardHeader } from "@heroui/card";
import { Code, Shield, Users, GraduationCap, Heart, Globe, Gamepad2, Building, Lightbulb, Wrench, Eye, CodeIcon, Code2Icon, Code2, ShieldAlert, ShieldCheck, ShieldIcon, ShieldPlus, ShieldQuestion, ShieldEllipsis, ShieldUser } from "lucide-react";
import { UsersFour } from "phosphor-react";
import { BiSolidUserVoice } from "react-icons/bi";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
//import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Finding and developing relevant accessible software solutions in an inclusive way.",
    color: "from-[#1EA466] to-teal-600 to-[#32CC73]"
  },
  {
    icon: ShieldCheck,
    title: "Secure Solutions",
    description: "We believe that security is closely tied to the transparency of the source code.",
    color: "from-[#1EA466] to-cyan-600 to-[#32CC73]"
  },
  {
    icon: Users,
    title: "Building Community",
    description: "Creating an inclusive community that is aware of accessibility.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Offering training sessions for our products and accessibility awareness.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: BiSolidUserVoice,
    title: "Free Software Philosophy",
    description: "We promote freedom to run, copy, study, modify, and redistribute software.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: Lightbulb,
    title: "Empowering People",
    description: "We internally empower people who are really in need.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: Globe,
    title: "Accessible Websites",
    description: "We develop accessible websites for individuals or organizations and address accessibility issues.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: Gamepad2,
    title: "Entertainment",
    description: "Developing inclusive online games to ensure geographical barriers don't impede participation.",
    color: "from-[#1EA466] to-blue-400 to-[#32CC73]"
  },
  {
    icon: Building,
    title: "Institute to Industry",
    description: "Facilitating the integration of students from academic institutions into the industry.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: Eye,
    title: "Pioneering Solutions",
    description: "Providing thought leadership for other accessibility-related organizations and government entities.",
    color: "from-[#1EA466] to-[#32CC73]"
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    description: "Developing customized software solutions for people with unique accessibility requirements.",
    color: "from-[#1EA466] to-[#32CC73]"
  }
];

const Services = () => {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-12 md:py-24 bg-linear-to-b from-white to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 id='services-heading' className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            What We <span className="bg-linear-to-r from-[#1EA466] to-[#32CC73] bg-clip-text text-transparent">Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive accessibility solutions designed to create an inclusive digital world for everyone
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const ref = useScrollAnimation("animate-fade-in-up");
return (
            <Card
            ref={ref}
              key={index}
              role="article"
              aria-labelledby={`service-${index}-title`}
              className="group hover:shadow-xl transition-all    duration-300 border-[#E6F1EC]/50 hover:border-emerald-400 shadow-sm rounded-2xl   p-6 sm:p-8    hover:-translate-y-2 relative overflow-hidden bg-white/50 backdrop-blur-sm "
              style={{ animationDelay: `${index * 0.1}s` }}
            tabIndex={0}
            >
            {/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" /> */}
                
            {/* <div
                key={index}
                className="group bg-white "
              > */}
                {/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-emerald-400 " /> */}
                
              <CardHeader className="gap-2">
                <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon araia-hidden="true" className="w-7 h-7 text-white" />
                </div>

                 <h3 className="text-lg sm:text-xl font-semibold group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
              </CardHeader>
              <CardBody>

                 <p className="text-sm sm:text-base leading-relaxed text-gray-800">
                  {service.description}
                </p>
              </CardBody>
            </Card>
)
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
