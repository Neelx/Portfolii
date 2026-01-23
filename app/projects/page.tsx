import Link from "next/link";
import React from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { ExternalLink, Github, Play, Eye } from "lucide-react";
import { Redis } from "@upstash/redis";

// Only create Redis client if environment variables are set
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? Redis.fromEnv()
  : null;

export const revalidate = 60;

// Project card component
const ProjectCard = ({ project, views }: { project: any; views: number }) => {
  return (
    <Card>
      <div className="relative w-full h-full p-6">
        {/* Video section - on top */}
        <div className="relative w-full h-48 bg-zinc-800 rounded-lg mb-6 overflow-hidden group">
          <div className="absolute inset-0 flex items-center justify-center">
            <Play className="w-16 h-16 text-zinc-400 group-hover:text-zinc-300 transition-colors" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
          <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-zinc-300 bg-zinc-900/80 rounded px-3 py-1">
            <Eye className="w-3 h-3" />
            {Intl.NumberFormat("en-US", { notation: "compact" }).format(views)}
          </div>
        </div>

        {/* Content section - below video */}
        <div className="flex flex-col">
          {/* Project title */}
          <h3 className="text-2xl font-bold text-zinc-100 mb-3 group-hover:text-white transition-colors">
            {project.title}
          </h3>

          {/* Project description */}
          <p className="text-zinc-400 leading-relaxed mb-4 overflow-hidden" style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
          }}>
            {project.description}
          </p>

          {/* Date */}
          <div className="text-sm text-zinc-500 mb-6">
            {project.date ? (
              <time dateTime={new Date(project.date).toISOString()}>
                {Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                }).format(new Date(project.date))}
              </time>
            ) : (
              <span>Coming Soon</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-lg transition-colors flex-1 justify-center"
              >
                <ExternalLink className="w-4 h-4" />
                Website
              </a>
            )}
            {project.repository && (
              <a
                href={`https://github.com/${project.repository}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-lg transition-colors flex-1 justify-center"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default async function ProjectsPage() {
  let views: Record<string, number> = {};
  
  if (redis) {
    try {
      const viewsArray = await redis.mget<number[]>(
        ...allProjects.map((p) => ["pageviews", "projects", p.slug].join(":")),
      );
      views = viewsArray.reduce((acc, v, i) => {
        acc[allProjects[i].slug] = v ?? 0;
        return acc;
      }, {} as Record<string, number>);
    } catch (error) {
      console.error("Failed to fetch views from Redis:", error);
    }
  }

  const publishedProjects = allProjects
    .filter((p) => p.published)
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
    );

  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 text-zinc-400">
            A collection of projects showcasing my work in development and open source contributions.
          </p>
        </div>
        
        <div className="w-full h-px bg-zinc-800" />

        {/* Projects in single column - showing first 4 projects */}
        <div className="flex flex-col gap-8 max-w-2xl mx-auto">
          {publishedProjects.slice(0, 4).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              views={views[project.slug] ?? 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
