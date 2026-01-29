'use client'
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Redis } from "@upstash/redis";
import { featuredWorks } from "../data/featured-works";
import Particles from "../components/particles";

// Only create Redis client if environment variables are set
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? Redis.fromEnv()
  : null;

export const revalidate = 60;

// Project card component
const ProjectCard = ({
	work,
	views,
}: {
	work: (typeof featuredWorks)[number];
	views: number;
}) => {
  const hasWebsite = Boolean(work.websiteUrl);
  const hasHref = Boolean(work.href);
  const hasGithub = Boolean(work.githubUrl);
  const isClickable = hasWebsite || hasHref;

  return (
    <div
      className={`group rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-zinc-500/20 hover:-translate-y-2 transition-all duration-500 bg-gradient-to-br from-zinc-900/50 to-zinc-800/30 border border-zinc-700/50 ${
        isClickable ? "cursor-pointer" : "cursor-default"
      }`}
    >
      {/* Video Preview Section */}
      <div className="relative aspect-[16/9] bg-gradient-to-br from-zinc-800/50 to-zinc-900/80 overflow-hidden">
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
        
        {/* View Counter */}
        <div className="absolute top-3 right-3 flex items-center gap-1 text-xs text-zinc-300 bg-zinc-900/80 rounded px-3 py-1">
          <Eye className="w-3 h-3" />
          {Intl.NumberFormat("en-US", { notation: "compact" }).format(views)}
        </div>
      </div>

      {/* Content Section */}
      <div className="relative p-6">
        {/* Project Title */}
        <h3 className="text-xl font-bold text-zinc-100 mb-2 group-hover:text-white transition-colors font-display">
          {work.name}
        </h3>
        
        {/* Description */}
        <p className="text-zinc-400 text-sm mb-4 group-hover:text-zinc-300 transition-colors leading-relaxed">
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
  );
};

export default async function ProjectsPage() {
  let views: Record<string, number> = {};

	const featuredSlugs = featuredWorks
		.map((w) => (w.href?.startsWith("/projects/") ? w.href.slice("/projects/".length) : undefined))
		.filter((slug): slug is string => Boolean(slug));
  
  if (redis) {
    try {
      if (featuredSlugs.length > 0) {
        const viewsArray = await redis.mget<number[]>(
          ...featuredSlugs.map((slug) => ["pageviews", "projects", slug].join(":")),
        );

        views = viewsArray.reduce((acc, v, i) => {
          acc[featuredSlugs[i]] = v ?? 0;
          return acc;
        }, {} as Record<string, number>);
      }
    } catch (error) {
      console.error("Failed to fetch views from Redis:", error);
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-black via-zinc-600/20 to-black">
      {/* Global particles background */}
      <div className="fixed inset-0 -z-20">
        <Particles
          className="absolute inset-0"
          quantity={1000}
        />
      </div>
      
      <Navigation />
      <div className="px-6 pt-20 pb-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-12 md:pt-24 lg:pt-32 md:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4 font-display">
            Projects
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-zinc-400 to-zinc-200 mx-auto mb-6"></div>
          <p className="text-lg text-zinc-300 max-w-2xl mx-auto">
            A collection of projects showcasing my work in development and open source contributions.
          </p>
        </div>
        
        {/* Featured Projects Section */}
        <div className="mb-12">
          {/* <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-6 font-display text-center">
            <span className="text-zinc-500 font-mono text-base sm:text-lg">~/</span>featured-projects
          </h2> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {featuredWorks.map((work) => (
            <ProjectCard
              key={work.href ?? work.name}
					work={work}
					views={
						work.href?.startsWith("/projects/")
							? (views[work.href.slice("/projects/".length)] ?? 0)
							: 0
					}
            />
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
