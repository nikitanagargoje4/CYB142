import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Globe, Menu, ChevronRight, Search, MousePointer, Share2, FileText, Mail, BarChart3, Users, Globe2, Palette, Shield, Target, Server, Laptop, MailCheck, Network, Eye, Lock, Cloud, Settings, Package, Briefcase, Code, ClipboardList, CloudCog, HardDrive, Database, ShieldCheck, UserCheck, UsersRound, FolderKanban, Wifi, UserPlus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import MobileNavigation from "./MobileNavigation";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [digitalMarketingHover, setDigitalMarketingHover] = useState(false);
  const [cybersecurityOpen, setCybersecurityOpen] = useState(false);
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [cloudSolutionsOpen, setCloudSolutionsOpen] = useState(false);
  const [itAugmentationOpen, setItAugmentationOpen] = useState(false);
  const location = useLocation();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleResourcesClick = (e: React.MouseEvent) => {
    if (location.pathname === "/resources") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const digitalMarketingServices = [
    { name: "Search Engine Optimization", icon: Search },
    { name: "Pay-Per-Click Advertising", icon: MousePointer },
    { name: "Social Media Marketing", icon: Share2 },
    { name: "Content Marketing", icon: FileText },
    { name: "Email Marketing", icon: Mail },
    { name: "Analytics & Reporting", icon: BarChart3 },
    { name: "Influencer Marketing", icon: Users },
    { name: "Website Audit", icon: Globe2 },
    { name: "Branding and Creative", icon: Palette },
  ];

  const cybersecurityServices = [
    { name: "Vulnerability Assessment (VAPT)", icon: Target },
    { name: "Penetration Testing", icon: Shield },
    { name: "Firewall Setup & Management", icon: Server },
    { name: "Endpoint Security / Antivirus", icon: Laptop },
    { name: "Email Security", icon: MailCheck },
    { name: "Network Security", icon: Network },
    { name: "Cybersecurity Monitoring", icon: Eye },
    { name: "Security Hardening", icon: Lock },
  ];

  const enterpriseServices = [
    { name: "Microsoft 365 Setup & Management", icon: Cloud },
    { name: "Google Workspace Setup", icon: Globe2 },
    { name: "ITSM Solutions", icon: Settings },
    { name: "IT Asset Management", icon: Package },
    { name: "IT Consulting", icon: Briefcase },
    { name: "DevOps Services", icon: Code },
    { name: "IT Documentation & Policy Setup", icon: ClipboardList },
  ];

  const cloudSolutionsServices = [
    { name: "Cloud Migration", icon: CloudCog },
    { name: "AWS / Azure / GCP Management", icon: Cloud },
    { name: "Virtual Servers (VPS)", icon: HardDrive },
    { name: "Domain & Hosting", icon: Globe2 },
    { name: "Backup & Disaster Recovery", icon: Database },
    { name: "Cloud Security", icon: ShieldCheck },
  ];

  const itAugmentationServices = [
    { name: "Contract IT Engineers", icon: UserCheck },
    { name: "Dedicated IT Teams", icon: UsersRound },
    { name: "Project-Based IT Staffing", icon: FolderKanban },
    { name: "Remote IT Workforce", icon: Wifi },
    { name: "Temporary / Permanent Hiring", icon: UserPlus },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 text-black shadow-sm">
      <div className="container flex h-16 md:h-20 items-center justify-between mobile-padding">
        {/* Logo Section */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex items-center space-x-2 touch-target"
        >
          <img
            src="/lovable-uploads/77cb2418-56bd-44ad-8bfd-3651e3cdb2c0.png"
            alt="CybaemTech Logo"
            className="h-12 md:h-16 w-auto"
          />
        </Link>

        {/* Mobile and Tablet Contact Button and Hamburger Menu */}
        <div className="lg:hidden flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            asChild
            className="text-xs md:text-sm font-medium bg-primary hover:bg-primary/90 text-white px-3 py-2"
          >
            <Link to="/contact">Contact</Link>
          </Button>
          <button
            className="p-2 rounded focus:outline-none bg-white shadow"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 md:h-7 md:w-7 text-primary" />
          </button>
        </div>

        {/* Desktop Navigation Menu */}
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList className="gap-6 xl:gap-8">
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-black hover:text-primary bg-transparent">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="bg-white text-black">
                <div 
                  className="relative grid gap-4 p-6 md:w-[700px] lg:w-[900px]"
                  onMouseLeave={() => setDigitalMarketingHover(false)}
                >
                  <div className="grid grid-cols-2 gap-4">
                    {/* Left Column */}
                    <div className="space-y-1">
                      {/* Digital Marketing with Submenu Below - Click to toggle */}
                      <div>
                        <div 
                          onClick={() => setDigitalMarketingHover(!digitalMarketingHover)}
                          className="flex items-center justify-between select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-none flex items-center gap-2">
                            Digital Marketing & Consulting
                            <ChevronRight className={`h-4 w-4 text-primary transition-transform ${digitalMarketingHover ? 'rotate-90' : ''}`} />
                          </div>
                        </div>
                        
                        {/* Digital Marketing Submenu - appears below when hovering */}
                        {digitalMarketingHover && (
                          <div className="pl-4 space-y-0.5 mt-1">
                            {digitalMarketingServices.map((service, index) => (
                              <Link
                                key={index}
                                to="/digital-marketing"
                                onClick={() => setDigitalMarketingHover(false)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors group"
                              >
                                <service.icon className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">
                                  {service.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Cloud Solutions with Submenu Below - Click to toggle */}
                      <div>
                        <div 
                          onClick={() => setCloudSolutionsOpen(!cloudSolutionsOpen)}
                          className="flex items-center justify-between select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-none flex items-center gap-2">
                            Cloud Solutions & Infrastructure
                            <ChevronRight className={`h-4 w-4 text-primary transition-transform ${cloudSolutionsOpen ? 'rotate-90' : ''}`} />
                          </div>
                        </div>
                        
                        {/* Cloud Solutions Submenu - appears below when clicked */}
                        {cloudSolutionsOpen && (
                          <div className="pl-4 space-y-0.5 mt-1">
                            {cloudSolutionsServices.map((service, index) => (
                              <Link
                                key={index}
                                to="/cloud-solutions"
                                onClick={() => setCloudSolutionsOpen(false)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors group"
                              >
                                <service.icon className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">
                                  {service.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      <NavigationMenuLink asChild>
                        <Link
                          to="/ai-data-analytics"
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                        >
                          <div className="text-sm font-medium leading-none">
                            AI & Data Analytics
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          to="/computer-amc-services"
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                        >
                          <div className="text-sm font-medium leading-none">
                            Computer AMC Services
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>

                    {/* Right Column - Always visible */}
                    <div className="space-y-1">
                      {/* Cybersecurity with Submenu Below - Click to toggle */}
                      <div>
                        <div 
                          onClick={() => setCybersecurityOpen(!cybersecurityOpen)}
                          className="flex items-center justify-between select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-none flex items-center gap-2">
                            Cybersecurity Services
                            <ChevronRight className={`h-4 w-4 text-primary transition-transform ${cybersecurityOpen ? 'rotate-90' : ''}`} />
                          </div>
                        </div>
                        
                        {/* Cybersecurity Submenu - appears below when clicked */}
                        {cybersecurityOpen && (
                          <div className="pl-4 space-y-0.5 mt-1">
                            {cybersecurityServices.map((service, index) => (
                              <Link
                                key={index}
                                to="/cybersecurity-services"
                                onClick={() => setCybersecurityOpen(false)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors group"
                              >
                                <service.icon className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">
                                  {service.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Enterprise Solutions with Submenu Below - Click to toggle */}
                      <div>
                        <div 
                          onClick={() => setEnterpriseOpen(!enterpriseOpen)}
                          className="flex items-center justify-between select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-none flex items-center gap-2">
                            Enterprise Solutions
                            <ChevronRight className={`h-4 w-4 text-primary transition-transform ${enterpriseOpen ? 'rotate-90' : ''}`} />
                          </div>
                        </div>
                        
                        {/* Enterprise Submenu - appears below when clicked */}
                        {enterpriseOpen && (
                          <div className="pl-4 space-y-0.5 mt-1">
                            {enterpriseServices.map((service, index) => (
                              <Link
                                key={index}
                                to="/enterprise-solutions"
                                onClick={() => setEnterpriseOpen(false)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors group"
                              >
                                <service.icon className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">
                                  {service.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      <NavigationMenuLink asChild>
                        <Link
                          to="/managed-services"
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                        >
                          <div className="text-sm font-medium leading-none">
                            Managed Services
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      {/* IT Augmentation with Submenu Below - Click to toggle */}
                      <div>
                        <div 
                          onClick={() => setItAugmentationOpen(!itAugmentationOpen)}
                          className="flex items-center justify-between select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-none flex items-center gap-2">
                            IT Augmentation
                            <ChevronRight className={`h-4 w-4 text-primary transition-transform ${itAugmentationOpen ? 'rotate-90' : ''}`} />
                          </div>
                        </div>
                        
                        {/* IT Augmentation Submenu - appears below when clicked */}
                        {itAugmentationOpen && (
                          <div className="pl-4 space-y-0.5 mt-1">
                            {itAugmentationServices.map((service, index) => (
                              <Link
                                key={index}
                                to="/it-augmentation"
                                onClick={() => setItAugmentationOpen(false)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors group"
                              >
                                <service.icon className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">
                                  {service.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      <NavigationMenuLink asChild>
                        <Link
                          to="/onsite-it-engineer"
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                        >
                          <div className="text-sm font-medium leading-none">
                            On-Site IT Engineer Outsourcing
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/industries"
                  className="text-black hover:text-primary transition-colors text-sm font-medium"
                >
                  Industries We Serve
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-black hover:text-primary bg-transparent">
                About Us
              </NavigationMenuTrigger>
              <NavigationMenuContent className="bg-white text-black">
                <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/about"
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                    >
                      <div className="text-sm font-medium leading-none">
                        About CybaemTech
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/leadership"
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                    >
                      <div className="text-sm font-medium leading-none">
                        Leadership and Partnership
                      </div>
                    </Link>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-black hover:text-primary bg-transparent">
                Careers
              </NavigationMenuTrigger>
              <NavigationMenuContent className="bg-white text-black">
                <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/careers"
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                    >
                      <div className="text-sm font-medium leading-none">
                        Job Opportunities
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/life-at-cybaemtech"
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                    >
                      <div className="text-sm font-medium leading-none">
                        Life at CybaemTech
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <a
                      href="https://skilltonitedu.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                    >
                      <div className="text-sm font-medium leading-none">
                        Train with CybaemTech
                      </div>
                    </a>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/resources"
                  onClick={handleResourcesClick}
                  className="text-black hover:text-primary transition-colors text-sm font-medium"
                >
                  Resources
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Navigation Items and CTA */}
        <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
          <Button
            variant="default"
            size="sm"
            asChild
            className="text-sm font-medium touch-target bg-primary hover:bg-primary/90 text-white px-5 py-2 shadow-lg"
          >
            <Link to="/contact">Contact</Link>
          </Button>
          <div className="flex items-center space-x-2 xl:space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-black hover:text-black hover:bg-gray-100 touch-target"
            >
              <Globe className="h-4 w-4 mr-1" />
              <span className="text-sm">India</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <MobileNavigation
          isOpen={mobileMenuOpen}
          onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
      </div>
    </header>
  );
};

export default Header;
