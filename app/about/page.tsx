"use client";
import React from "react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import Particles from "../components/particles";
import { 
  Mail,
  ExternalLink,
  Download
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0">
      <Navigation />
      <Particles className="absolute inset-0 -z-10" quantity={1000} />
      
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
                About Me
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-zinc-400 to-zinc-200 mx-auto mb-6"></div>
            </div>

            {/* Main Paragraph Content */}
            <div className="max-w-3xl mx-auto">
              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                With <strong className="text-white">5+ years of experience</strong> building performant frontends and scalable backends, I specialize in creating 
                appealing digital experiences using <strong className="text-white">React, Next.js, TypeScript, and Node.js</strong>. Throughout my career, 
                I've worn multiple hats as a developer, product designer, and technical lead, working across diverse projects from startups to enterprise solutions.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                Currently, I enjoy diving deep into the <strong className="text-white">modern web ecosystem</strong>, building products for my side projects 
                and switching between my freelancing work. With my continuous learning and growth mindset, I've shaped my skills in 
                <strong className="text-white"> React, Next.js, TypeScript, Python, and the MERN Stack</strong>, delivering applications that serve millions of users worldwide.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                I'm well versed with <strong className="text-white">modern development tools and practices</strong> - from App Router and server actions in Next.js, 
                to building scalable APIs with Express and Node.js. I'm currently exploring <strong className="text-white">TypeScript, PostgreSQL, MongoDB, Docker, 
                Redis, Kafka, and Prisma</strong> to expand my full-stack capabilities.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                For <strong className="text-white">UI/UX and design</strong>, I work with Figma, Tailwind CSS, and React Motion libraries to create polished, 
                responsive interfaces. On the technical side, I'm comfortable with the entire development lifecycle - from client-side interactions 
                and state management to building robust APIs and database architectures.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-8">
                I hold a <strong className="text-white">Master's degree in Computer Science from Stanford University</strong> and a 
                <strong className="text-white"> Bachelor's in Software Engineering from MIT</strong>. I'm also learning Rust to expand my knowledge 
                and build more efficient systems. When I'm not coding, you'll find me contributing to open source projects, mentoring developers, 
                or exploring cutting-edge technologies that solve real-world problems.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-8">
                <Link 
                  href="/contact" 
                  className="flex items-center gap-2 px-8 py-3 bg-zinc-100 text-zinc-900 rounded-lg hover:bg-zinc-200 transition-colors duration-200 font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Get in touch
                </Link>
                <Link 
                  href="/projects"
                  className="flex items-center gap-2 px-8 py-3 border border-zinc-700 text-zinc-300 rounded-lg hover:border-zinc-600 hover:text-zinc-200 transition-colors duration-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  View my work
                </Link>
                <a 
                  href="#"
                  className="flex items-center gap-2 px-8 py-3 border border-zinc-700 text-zinc-300 rounded-lg hover:border-zinc-600 hover:text-zinc-200 transition-colors duration-200"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap justify-center gap-2 mt-8 pt-8 border-t border-zinc-700/50">
                {[
                  "React", "Next.js", "TypeScript", "Node.js", "Python", "MERN Stack",
                  "PostgreSQL", "MongoDB", "Docker", "AWS", "Figma", "Tailwind CSS"
                ].map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs font-medium bg-zinc-800/50 text-zinc-400 rounded-full border border-zinc-700/50">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
