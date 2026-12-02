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
                I’m a <strong className="text-white">full-stack developer</strong> focused on building high-impact, scalable web applications with <strong className="text-white">Next.js, TypeScript</strong>, and <strong className="text-white">AI-powered features</strong>. I enjoy crafting clean, performant systems that balance thoughtful design with solid engineering—whether that means building responsive user interfaces, robust backend APIs, or real-time and intelligent product features.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                I hold a <strong className="text-white">B.Tech in Computer Engineering</strong> from <strong className="text-white">Pillai College of Engineering</strong>, where I built a strong foundation in software development and problem-solving. Since then, I’ve been actively working across modern web technologies, exploring both product-driven development and hands-on engineering through projects, freelancing, and continuous experimentation.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                My work spans the full development lifecycle—from designing intuitive UIs and managing client-side state to building scalable APIs and integrating AI-driven functionalities. I’m particularly comfortable in the modern JavaScript ecosystem, working with <strong className="text-white">React</strong>, <strong className="text-white">Next.js (App Router & Server Actions)</strong>, <strong className="text-white">TypeScript</strong>, <strong className="text-white">Node.js</strong>, and related tooling to deliver fast, reliable applications.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                On the backend and infrastructure side, I enjoy designing clean architectures and exploring technologies like <strong className="text-white">PostgreSQL</strong>, <strong className="text-white">MongoDB</strong>, <strong className="text-white">Prisma</strong>, <strong className="text-white">Docker</strong>, <strong className="text-white">Redis</strong>, and real-time systems to improve performance and scalability.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-6">
                For <strong className="text-white">UI/UX</strong>, I work with <strong className="text-white">Tailwind CSS</strong>, <strong className="text-white">Figma</strong>, and animation libraries to build polished, responsive experiences that feel seamless to users.
              </p>

              <p className="text-lg leading-relaxed text-zinc-300 text-justify mb-8">
                I’m driven by a strong learning mindset and a curiosity for emerging technologies—especially at the intersection of <strong className="text-white">AI</strong> and web development. Whether it’s launching a product from scratch, scaling an existing system, or solving complex technical challenges, I aim to deliver simple, elegant solutions that create real value.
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
                  href="https://drive.google.com/file/d/16kf1hdFhzVKZEk7e6pBShaXwNfDw7QN-/view?usp=sharing"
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
