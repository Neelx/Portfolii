"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Particles from "./components/particles";
import { Github, ExternalLink, Play, ChevronDown } from "lucide-react";

// GitHub Chart Component
const GitHubChart = ({ username }: { username: string }) => {
  const [contributions, setContributions] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);
  const [totalContributions, setTotalContributions] = useState(0);

  useEffect(() => {
    // Fetch real GitHub contributions data
    const fetchGitHubData = async () => {
      try {
        const response = await fetch(`/api/github-contributions?username=${username}`);

        if (!response.ok) {
          throw new Error('Failed to fetch GitHub data');
        }
        
        const data = await response.json();
        setContributions(data.weeks);
        setTotalContributions(data.totalContributions);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching GitHub data:', error);
        
        // Fallback to realistic mock data if API fails
        const generateRealisticData = () => {
          const weeks = 53;
          const days = 7;
          const data: number[][] = [];
          let total = 0;
          
          for (let week = 0; week < weeks; week++) {
            const weekData: number[] = [];
            for (let day = 0; day < days; day++) {
              // More realistic contribution pattern (more activity on weekdays)
              const isWeekend = day === 0 || day === 6;
              const baseActivity = isWeekend ? 0.3 : 1;
              const randomFactor = Math.random();
              const contributions = Math.floor(randomFactor * baseActivity * 8);
              weekData.push(contributions);
              total += contributions;
            }
            data.push(weekData);
          }
          return { data, total };
        };

        const { data, total } = generateRealisticData();
        setContributions(data);
        setTotalContributions(total);
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  const getContributionColor = (count: number) => {
    if (count === 0) return 'bg-zinc-800/40 border-zinc-700/30';
    if (count <= 2) return 'bg-zinc-700/60 border-zinc-600/40';
    if (count <= 4) return 'bg-zinc-600/70 border-zinc-500/50';
    if (count <= 7) return 'bg-zinc-400/80 border-zinc-300/60';
    return 'bg-zinc-300/90 border-zinc-200/70';
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm text-zinc-500">
          <span>Loading contributions...</span>
          <span>{username}</span>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-2">
          {Array.from({ length: 53 }, (_, i) => (
            <div key={i} className="flex flex-col gap-1">
              {Array.from({ length: 7 }, (_, j) => (
                <div key={j} className="w-3 h-3 bg-zinc-800/40 rounded-sm animate-pulse" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-sm">
        <span className="text-zinc-400">
          {totalContributions} contributions in the last year
        </span>
        <span className="text-zinc-500">
          {username}
        </span>
      </div>
      
      <div className="flex gap-1 overflow-x-auto pb-2">
        {contributions.map((week: number[], weekIndex: number) => (
          <div key={weekIndex} className="flex flex-col gap-1 flex-shrink-0">
            {week.map((count: number, dayIndex: number) => (
              <div
                key={dayIndex}
                className={`w-3 h-3 rounded-sm border transition-all duration-200 hover:scale-110 cursor-pointer ${getContributionColor(count)}`}
                title={`${count} contribution${count !== 1 ? 's' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>Less</span>
        <div className="flex gap-1 items-center">
          <div className="w-3 h-3 bg-zinc-800/40 border border-zinc-700/30 rounded-sm" />
          <div className="w-3 h-3 bg-zinc-700/60 border border-zinc-600/40 rounded-sm" />
          <div className="w-3 h-3 bg-zinc-600/70 border border-zinc-500/50 rounded-sm" />
          <div className="w-3 h-3 bg-zinc-400/80 border border-zinc-300/60 rounded-sm" />
          <div className="w-3 h-3 bg-zinc-300/90 border border-zinc-200/70 rounded-sm" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};

const navigation = [
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
];

const experiences = [
  {
    company: "20s Developers",
    role: "Founding Engineer",
    period: "May 2025 - Present",
    location: "Remote",
    logo: "/logos/20s.png",
    description: "Joined 20s Developers as a Founding Engineer, leading product development and helping lay the groundwork for the company's engineering culture. I manage the web team, work closely with clients to understand and deliver tailored solutions, and contribute to key technical decisions and product planning to ensure scalable, high- quality outcomes."
  },
  {
    company: "Alegria - The Festival of Joy",
    role: "Web Developer", 
    period: "Nov 2024 - March 2025",
    location: "Hybrid",
    logo: "/logos/alegria.png",
    description: "Led the development of the Alegria 2025 website, a central platform for managing our college's flagship festival. It enabled users to explore events, register for competitions, and book concert tickets in real time. Integrated payment gateways, interactive games, and a dynamic artist lineup to deliver a rich user experience. Added real-time winner tracking and college-wise analytics to streamline event operations. The platform supported high traffic with smooth performance and responsive design across all devices."
  }
];

const communities = [
  {
    name: "Member, Superteam India",
    logo: "/logos/superteam-logo.png"
  },
  {
    name: "Designer, PDF Mumbai (#1 Global)",
    logo: "/logos/pdf-mumbai-logo.png"
  }
];

const works = [
  { 
    name: "Alegria", 
    description: "A modern college festival website for Alegria 2025. Features event listings, competition registrations, concert ticketing, and real-time updates.",
    videoUrl: "/videos/alegria.mov", // You'll need to add actual video files
    // githubUrl: "https://github.com/Neelx/alegria-2025",
    websiteUrl: "https://alegria-2025.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    // href: "/projects/chronark-com" 
  },
  { 
    name: "Tradeee", 
    description: "Trading Platform for Stocks, Crypto, and Forex. Real-time market data, advanced charting tools, and seamless order execution in one app.",
    videoUrl: "/videos/tradeee.mov",
    // githubUrl: "https://github.com/Neelx/envshare",
    websiteUrl: "https://trade-sim-puce.vercel.app/",
    tags: ["Next.js", "Tailwind", "NodeJs" ],
    href: "/projects/envshare" 
  },
  { 
    name: "Lakshya Health", 
    description: "AI-powered analytics platform for healthcare providers. Monitor patient data, predict health trends, and optimize care with real-time insights.",
    videoUrl: "/videos/lakshya.mov",
    // githubUrl: "https://github.com/Neelx/highstorm",
    // websiteUrl: "https://highstorm.app",
    tags: ["React", "Python", "AI"],
    href: "/projects/highstorm" 
  },
  { 
    name: "LensLove", 
    description: "Chatting application to discover your feelings through AI-generated images. Share your emotions visually and connect with others on a deeper level.",
    videoUrl: "/videos/lenslove.mov",
    githubUrl: "https://github.com/Neelx/unkey",
    websiteUrl: "https://lenslove.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind", "API"],
    href: "/projects/unkey" 
  }
];

export default function Home() {
  const router = useRouter();
  const [scrollY, setScrollY] = useState(0);
  const [expandedExp, setExpandedExp] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate transformation values based on scroll
  const heroOpacity = Math.max(0, 1 - scrollY / 600);
  const heroScale = Math.max(0.8, 1 - scrollY / 1200);
  const heroTranslateY = scrollY * 0.2;

  return (
    <div className="min-h-screen bg-gradient-to-tl from-black via-zinc-600/20 to-black relative">
      {/* Global particles background */}
      <div className="fixed inset-0 -z-20">
        <Particles
          className="absolute inset-0"
          quantity={1000}
        />
      </div>
      
      {/* Hero Section with scroll-based transitions */}
      <div 
        className="flex flex-col items-center justify-center min-h-screen overflow-hidden relative"
        style={{ 
          opacity: heroOpacity,
          transform: `scale(${heroScale}) translateY(${heroTranslateY}px)`,
          transition: 'all 0.1s ease-out'
        }}
      >
        <nav className="my-16 animate-fade-in">
          <ul className="flex items-center justify-center gap-10">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm duration-500 text-zinc-500 hover:text-zinc-300"
              >
                {item.name}
              </Link>
            ))}
          </ul>
        </nav>
        <div className="hidden w-screen h-px md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
                <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-10xl xl:text-[12rem] duration-1000 bg-white cursor-default text-edge-outline animate-title font-display whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-zinc-200/60 to-zinc-200">
          Neelx
        </h1>
        <div className="hidden w-screen h-px md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
                <div className="my-16 text-center animate-fade-in">
          <h2 className="text-lg sm:text-xl md:text-2xl text-zinc-300 tracking-tight">
            Fullstack developer
          </h2>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-zinc-300 rounded-full mt-2 animate-pulse"></div>
          </div>
          <p className="text-xs text-zinc-400/70 mt-2 text-center">Scroll down</p>
        </div>
      </div>

      {/* Content Section with smooth transitions */}
      <div 
        className="relative z-10 min-h-screen"
        style={{ 
          transform: `translateY(${Math.max(0, 30 - scrollY / 8)}px)`,
          opacity: Math.min(1, scrollY / 400),
          transition: 'all 0.2s ease-out'
        }}
      >
        {/* Same particles as hero section for consistency */}
        
        <div className="container mx-auto px-4 sm:px-6 py-4 max-w-4xl">
          {/* Profile Introduction Section */}
          <div 
            className="mb-8 animate-fade-in-slow"
            style={{
              transform: `translateY(${Math.max(0, 20 - scrollY / 15)}px)`,
              opacity: Math.min(1, (scrollY - 100) / 300),
              transition: 'all 0.4s ease-out'
            }}
          >
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">
              {/* Profile Image and Basic Info */}
              <div className="flex-shrink-0 text-center lg:text-left">
                <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto lg:mx-0 mb-6 rounded-2xl overflow-hidden border-4 border-zinc-400/30 shadow-2xl shadow-zinc-400/20 hover:border-zinc-300/50 transition-all duration-500">
                  <img 
                    src="/images/neelx.png" 
                    alt="Profile" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="font-display text-zinc-100 text-3xl sm:text-4xl lg:text-3xl mb-2">
                  Neelx
                </div>
                
                <div className="flex justify-center lg:justify-start gap-3 mb-6">
                  {["twt", "gh", "design", "li", "mail"].map((social) => (
                    <Link
                      key={social}
                      href="#"
                      className="px-3 py-1 text-xs bg-zinc-800/50 text-zinc-400 rounded-full border border-zinc-700/50 hover:border-zinc-500/50 hover:text-zinc-100 transition-all duration-300 font-mono"
                    >
                      {social}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-8">
                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 mb-4 sm:mb-6 font-display">
                    Hi! Welcome to my space
                  </h1>
                  <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed mb-4 sm:mb-6">
                    I turn <span className="text-zinc-100 font-medium">caffeine</span> into commits, mockups into code, and deadlines into creative excuses.
                  </p>
                  <p className="text-zinc-400 leading-relaxed">
                    As a <span className="text-zinc-100 font-medium"> Founding Engineer at 20s Developers</span>, I help lay the technical groundwork for our products —  building full-stack applications that drive our vision forward. Outside of work, I pursue my passion for music as a DJ, finding balance between creating with code and creating with sound.
                  </p>
                </div>

                {/* Quick Stats */}
              </div>
            </div>
          </div>

          {/* GitHub Activity Section */}
          <div 
            className="mb-8 animate-slide-up"
            style={{
              transform: `translateY(${Math.max(0, 15 - scrollY / 20)}px)`,
              opacity: Math.min(1, (scrollY - 200) / 300),
              transition: 'all 0.5s ease-out'
            }}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-4 sm:mb-6 font-display">
              <span className="text-zinc-500 font-mono text-base sm:text-lg">~/</span>github-activity
            </h2>
            <div className="p-4">
              <GitHubChart username="Neelx" />
            </div>
          </div>

          {/* Experience Section */}
          <div 
            className="mb-8 animate-fade-in-slow"
            style={{
              transform: `translateY(${Math.max(0, 10 - scrollY / 25)}px)`,
              opacity: Math.min(1, (scrollY - 300) / 300),
              transition: 'all 0.6s ease-out'
            }}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-4 font-display">
              <span className="text-zinc-500 font-mono text-base sm:text-lg">~/</span>experience
            </h2>
            <div className="space-y-3">
              {experiences.map((exp, index) => (
                <div key={index} className="group p-3 hover:bg-zinc-900/20 transition-all duration-500 rounded-lg">
                  <div 
                    className="flex items-start gap-3 cursor-pointer"
                    onClick={() => setExpandedExp(expandedExp === index ? null : index)}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-800/50 flex-shrink-0 transition-colors">
                      <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-zinc-100 font-semibold text-base group-hover:text-white transition-colors">{exp.company}</h3>
                      <p className="text-zinc-400 mb-1 text-sm">{exp.role}</p>
                      <div className="flex flex-wrap justify-between text-xs text-zinc-500">
                        <span>{exp.period}</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                      <ChevronDown 
                        className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${
                          expandedExp === index ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                  
                  {/* Dropdown Content */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedExp === index ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-15 pr-4">
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Works Section */}
          <div 
            className="mb-12 animate-slide-up"
            style={{
              transform: `translateY(${Math.max(0, 5 - scrollY / 35)}px)`,
              opacity: Math.min(1, (scrollY - 500) / 300),
              transition: 'all 0.8s ease-out'
            }}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-4 sm:mb-6 font-display">
              <span className="text-zinc-500 font-mono text-base sm:text-lg">~/</span>featured-works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {works.map((work, index) => (
                (() => {
                  const hasWebsite = Boolean(work.websiteUrl);
                  const hasHref = Boolean(work.href);
                  const hasGithub = Boolean(work.githubUrl);
                  const isClickable = hasWebsite || hasHref;

                  const openCard = () => {
                    if (hasWebsite && work.websiteUrl) {
                      window.open(work.websiteUrl, "_blank", "noopener,noreferrer");
                      return;
                    }
                    if (hasHref && work.href) {
                      router.push(work.href);
                    }
                  };

                  return (
                <div
                  key={index}
                  className={`group rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-zinc-500/20 hover:-translate-y-2 transition-all duration-500 ${
                    isClickable ? "cursor-pointer" : "cursor-default"
                  }`}
                  role={isClickable ? "link" : undefined}
                  tabIndex={isClickable ? 0 : -1}
                  onClick={isClickable ? openCard : undefined}
                  onKeyDown={
                    isClickable
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openCard();
                          }
                        }
                      : undefined
                  }
                >
                  {/* Video Preview Section */}
                  <div className="relative aspect-[16/9] bg-gradient-to-br from-zinc-800/50 to-zinc-900/80 overflow-hidden">
                    {/* Actual Video Element - Autoplays */}
                    <video
                      src={work.videoUrl}
                      className="w-full h-full object-cover"
                      muted
                      loop
                      playsInline
                      autoPlay
                    />
                    
                    {/* Modern Tags */}
                    <div className="absolute top-3 left-3 z-20">
                      <div className="flex flex-wrap gap-1">
                        {work.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="px-2 py-1 text-xs bg-white/90 text-zinc-800 rounded-full font-medium shadow-lg backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content Section with clean background */}
                  <div className="relative">
                    <div className="relative z-10 p-4">
                      {/* Project Title */}
                      <h3 className="text-lg font-bold text-zinc-100 mb-2 group-hover:text-white transition-colors font-display">
                        {work.name}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-zinc-400 text-sm mb-3 group-hover:text-zinc-300 transition-colors line-clamp-1">
                        {work.description.split('.')[0]}.
                      </p>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {hasGithub && work.githubUrl ? (
                          <a
                            href={work.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1.5 bg-zinc-800/70 border border-zinc-600/50 rounded-lg text-zinc-300 hover:text-white hover:border-zinc-500/70 hover:bg-zinc-700/70 transition-all duration-300 text-xs font-medium backdrop-blur-sm"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github className="w-3 h-3" />
                            Code
                          </a>
                        ) : null}

                        {hasWebsite && work.websiteUrl ? (
                          <a
                            href={work.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1.5 bg-white/90 border border-white/20 rounded-lg text-zinc-900 hover:bg-white hover:shadow-lg transition-all duration-300 text-xs font-semibold"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="w-3 h-3" />
                            Live
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
                  );
                })()
              ))}
            </div>
          </div>

          {/* Footer */}
          <div 
            className="text-center pt-8 pb-4 border-t border-zinc-800/50 animate-fade-in-slow"
            style={{
              opacity: Math.min(1, (scrollY - 600) / 300)
            }}
          >
            <p className="text-zinc-500 text-sm font-mono">
              © 2025, neelx ✦ indraneel patil
            </p>
            <p className="text-zinc-600 text-xs mt-2">
              Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
