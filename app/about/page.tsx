"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Particles from "../components/particles";
import { 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar,
  MapPin,
  Mail,
  Github,
  ExternalLink,
  Download,
  User,
  Zap,
  Target,
  Coffee
} from "lucide-react";

const skills = [
  { name: "React/Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Language" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Python", level: 80, category: "Language" },
  { name: "AWS/Cloud", level: 75, category: "DevOps" },
  { name: "Docker", level: 70, category: "DevOps" },
];

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    duration: "2022 - Present",
    location: "Remote",
    description: "Led development of scalable web applications using React, Node.js, and AWS. Mentored junior developers and architected microservices solutions.",
    technologies: ["React", "Node.js", "AWS", "TypeScript", "Docker"]
  },
  {
    title: "Frontend Developer",
    company: "Digital Solutions Ltd.",
    duration: "2020 - 2022",
    location: "New York, NY",
    description: "Developed responsive web applications and improved user experience metrics by 40%. Collaborated with design teams on UI/UX implementations.",
    technologies: ["React", "JavaScript", "Sass", "Figma"]
  },
  {
    title: "Junior Developer",
    company: "StartupXYZ",
    duration: "2019 - 2020",
    location: "San Francisco, CA",
    description: "Built features for a growing SaaS platform. Worked on both frontend and backend development in an agile environment.",
    technologies: ["Vue.js", "Python", "PostgreSQL", "Redis"]
  }
];

const education = [
  {
    degree: "Master of Computer Science",
    school: "Stanford University",
    year: "2019",
    description: "Specialized in Machine Learning and Distributed Systems"
  },
  {
    degree: "Bachelor of Software Engineering",
    school: "MIT",
    year: "2017",
    description: "Magna Cum Laude, Focus on Web Technologies"
  }
];

const achievements = [
  {
    title: "Open Source",
    description: "Active contributor to React ecosystem",
    icon: <Github className="w-5 h-5" />,
    metric: "50+ PRs"
  },
  {
    title: "Tech Speaker",
    description: "Speaker at tech conferences",
    icon: <Award className="w-5 h-5" />,
    metric: "20+ Talks"
  },
  {
    title: "Project Impact",
    description: "Applications serving millions",
    icon: <Target className="w-5 h-5" />,
    metric: "5M+ Users"
  },
  {
    title: "Team Lead",
    description: "Led development teams",
    icon: <User className="w-5 h-5" />,
    metric: "15+ Devs"
  }
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: <User className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Code className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0">
      <Navigation />
      <Particles className="absolute inset-0 -z-10" quantity={50} />
      
      <div className="px-6 pt-20 mx-auto max-w-7xl lg:px-8 md:pt-24 lg:pt-32">
        {/* Hero Section */}
        <div className="relative">
          <div className="hidden w-full h-px animate-glow md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 mb-8" />
          
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl md:text-5xl animate-title">
              About Me
            </h1>
            <p className="mt-6 text-xl leading-8 text-zinc-400 animate-fade-in">
              Passionate developer crafting digital experiences that matter
            </p>
            
            <div className="flex items-center justify-center gap-4 mt-8 animate-fade-in">
              <Link 
                href="/contact" 
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-100 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors duration-200 border border-zinc-700 hover:border-zinc-600"
              >
                <Mail className="w-4 h-4" />
                Get in touch
              </Link>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-400 border border-zinc-700 rounded-lg hover:text-zinc-300 hover:border-zinc-600 transition-colors duration-200">
                <Download className="w-4 h-4" />
                Download CV
              </button>
            </div>
          </div>

          <div className="hidden w-full h-px animate-glow md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 mb-16" />
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-1 bg-zinc-900/50 p-1 rounded-lg border border-zinc-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-zinc-800 text-zinc-100 border border-zinc-700"
                    : "text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800/50"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-8 animate-fade-in">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-12">
                {achievements.map((achievement, index) => (
                  <Card key={index}>
                    <div className="p-6 text-center">
                      <div className="flex justify-center mb-3 text-zinc-400">
                        {achievement.icon}
                      </div>
                      <div className="text-2xl font-bold text-zinc-100 mb-1">
                        {achievement.metric}
                      </div>
                      <div className="text-sm text-zinc-400 mb-2">
                        {achievement.title}
                      </div>
                      <div className="text-xs text-zinc-500">
                        {achievement.description}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Bio Section */}
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Coffee className="w-6 h-6 text-zinc-400" />
                      <h3 className="text-3xl font-bold text-zinc-100 font-display">My Story</h3>
                    </div>
                    <div className="space-y-4 text-zinc-400 leading-relaxed">
                      <p>
                        I'm a passionate full-stack developer with over 5 years of experience 
                        building scalable web applications. My journey started with a curiosity 
                        about how websites work, which led me to dive deep into both frontend 
                        and backend technologies.
                      </p>
                      <p>
                        I specialize in React, Next.js, and Node.js, with a strong focus on 
                        creating performant, user-friendly applications. I believe in writing 
                        clean, maintainable code and staying up-to-date with the latest 
                        industry trends.
                      </p>
                      <p>
                        When I'm not coding, you'll find me contributing to open source 
                        projects, writing technical articles, or exploring new technologies 
                        that can solve real-world problems.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Zap className="w-6 h-6 text-zinc-400" />
                      <h3 className="text-3xl font-bold text-zinc-100 font-display">What I Do</h3>
                    </div>
                    <div className="space-y-4">
                      {[
                        { title: "Full-Stack Development", desc: "End-to-end web application development" },
                        { title: "UI/UX Implementation", desc: "Bringing designs to life with precision" },
                        { title: "Performance Optimization", desc: "Making applications fast and efficient" },
                        { title: "API Design", desc: "Building robust and scalable services" },
                        { title: "Code Reviews", desc: "Ensuring quality and best practices" },
                        { title: "Technical Mentoring", desc: "Helping developers grow their skills" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-zinc-400 rounded-full mt-2 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-zinc-300">{item.title}</div>
                            <div className="text-sm text-zinc-500">{item.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="space-y-6 animate-fade-in">
              {experiences.map((exp, index) => (
                <Card key={index}>
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-3xl font-bold text-zinc-100 font-display">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-zinc-400 mb-2">
                          <Briefcase className="w-4 h-4" />
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex flex-col md:items-end gap-1">
                        <div className="flex items-center gap-2 text-zinc-500">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center gap-2 text-zinc-500">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    <p className="text-zinc-400 mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 text-xs font-medium bg-zinc-800 text-zinc-300 rounded-full border border-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="animate-fade-in">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-zinc-100 mb-8 font-display">Technical Skills</h3>
                    <div className="space-y-6">
                      {skills.map((skill, index) => (
                        <div key={index} className="group">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-zinc-300 font-medium group-hover:text-white transition-colors duration-200">
                              {skill.name}
                            </span>
                            <span className="text-zinc-500 text-sm font-mono">
                              {skill.level}%
                            </span>
                          </div>
                          
                          <div className="relative w-full bg-zinc-800/50 rounded-full h-2 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-zinc-400 to-zinc-200 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          
                          <div className="text-xs text-zinc-500 mt-2 group-hover:text-zinc-400 transition-colors duration-200">
                            {skill.category}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-zinc-100 mb-8 font-display">Tools & Technologies</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        "React", "Next.js", "TypeScript", "Node.js",
                        "Python", "PostgreSQL", "MongoDB", "Redis",
                        "AWS", "Docker", "Kubernetes", "Git",
                        "Figma", "Tailwind CSS", "GraphQL", "REST APIs"
                      ].map((tool, index) => (
                        <div 
                          key={index}
                          className="flex items-center gap-3 p-3 bg-zinc-800/30 rounded-lg border border-zinc-700/50 hover:border-zinc-600/50 hover:bg-zinc-800/50 transition-all duration-200 group"
                        >
                          <div className="w-2 h-2 bg-zinc-400 rounded-full group-hover:bg-zinc-300 transition-colors duration-200" />
                          <span className="text-zinc-300 text-sm group-hover:text-white transition-colors duration-200">
                            {tool}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "education" && (
            <div className="space-y-6 animate-fade-in">
              {education.map((edu, index) => (
                <Card key={index}>
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-3xl font-bold text-zinc-100 mb-1 font-display">
                          {edu.degree}
                        </h3>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <GraduationCap className="w-4 h-4" />
                          {edu.school}
                        </div>
                      </div>
                      <div className="text-zinc-500 mt-2 md:mt-0">
                        {edu.year}
                      </div>
                    </div>
                    <p className="text-zinc-400">
                      {edu.description}
                    </p>
                  </div>
                </Card>
              ))}

              {/* Certifications */}
              <Card>
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-zinc-100 mb-6 font-display">Certifications</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { name: "AWS Certified Solutions Architect", org: "Amazon Web Services", year: "2023" },
                      { name: "React Advanced Certification", org: "Meta", year: "2022" },
                      { name: "Node.js Application Developer", org: "OpenJS Foundation", year: "2022" },
                      { name: "TypeScript Professional", org: "Microsoft", year: "2021" }
                    ].map((cert, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
                        <Award className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                        <div>
                          <div className="font-medium text-zinc-300">{cert.name}</div>
                          <div className="text-sm text-zinc-500">{cert.org} • {cert.year}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 mb-16">
          <div className="hidden w-full h-px animate-glow md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 mb-12" />
          
          <Card>
            <div className="p-8 text-center">
              <h3 className="text-3xl font-bold text-zinc-100 mb-4 font-display">
                Let's Build Something Amazing Together
              </h3>
              <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
                I'm always interested in hearing about new opportunities, 
                whether it's a full-time role, contract work, or just a cool project to collaborate on.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link 
                  href="/contact"
                  className="flex items-center gap-2 px-6 py-3 bg-zinc-100 text-zinc-900 rounded-lg hover:bg-zinc-200 transition-colors duration-200 font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Start a conversation
                </Link>
                <Link 
                  href="/projects"
                  className="flex items-center gap-2 px-6 py-3 border border-zinc-700 text-zinc-300 rounded-lg hover:border-zinc-600 hover:text-zinc-200 transition-colors duration-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  View my work
                </Link>
              </div>
            </div>
          </Card>
          
          <div className="hidden w-full h-px animate-glow md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 mt-12" />
        </div>
      </div>
    </div>
  );
}
