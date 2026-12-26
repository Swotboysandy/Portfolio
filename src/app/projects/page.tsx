"use client";
import Link from "next/link";
import { Github, ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import FadeContent from "../components/animations/FadeContent";
import TiltedCard from "../components/animations/TiltedCard";
import SectionLabel from "../components/section-label";
import InfiniteMenu from "@/components/ui/infinite-menu";
import { TechPill } from "../components/tech-icons";

const ProjectsPage = () => {
    const projects = [
        {
            title: "Instalaz",
            description: "A social scheduling SaaS. Posts, Reels, carousels and Stories queue from one media library and publish themselves. A scheduler tick replays missed slots and recovers stale jobs, so nothing is silently dropped, and an AI layer drafts captions, ideas and replies with fallback across four model providers.",
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
            caseUrl: "/projects/instalaz",
            liveUrl: "https://instalaz.pracandy.com/"
        },
        {
            title: "Fresta",
            description: "Turns long recordings and stream VODs into vertical Shorts on autopilot: clip selection, narration, word-by-word captions, music beds and a 1080x1920 render, then scheduled straight to your channel. Six voice engines behind one interface.",
            tech: ["Next.js", "TypeScript", "Python", "Astro"],
            caseUrl: "/projects/fresta",
            liveUrl: "https://fresta.pracandy.com/"
        },
        {
            title: "PracandyWalls",
            description: "An HD and 4K wallpaper app for Android, built end to end. Custom Kotlin native modules set the home and lock screen instantly with no crop step, with account-synced favourites, a masonry feed and discovery that learns what you like.",
            tech: ["React Native", "Kotlin", "Android", "Firebase"],
            repoUrl: "https://github.com/Swotboysandy/pracandywalls",
            liveUrl: "https://walls.pracandy.com/"
        },
        {
            title: "Pracandy Platform",
            description: "One Next.js codebase serving the company site and every product subdomain, plus the internal admin behind it: traffic dashboards, blog publishing, subscribers, waitlists, payments, broadcast email and per-product content automation.",
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Vercel"],
            liveUrl: "https://pracandy.com/"
        },
        {
            title: "GamingCap",
            description: "A desktop montage maker for Windows and Mac. Point it at a raw gameplay recording and it finds your kills in BGMI, Valorant, Free Fire and COD Mobile, cuts them, and exports one montage. Electron shell, Next.js interface, Python detection backend.",
            tech: ["Electron", "Next.js", "Python", "TypeScript"],
            liveUrl: "https://gamingcap.pracandy.com/"
        },
        {
            title: "Anyway",
            description: "An Android app for goals you keep putting off. Set a deadline, stake money on it, then prove you did it. Free unless you miss, which is the entire point.",
            tech: ["React Native", "Android", "Firebase"],
            liveUrl: "https://anyway.pracandy.com/"
        },
        {
            title: "OliverFlix",
            description: "A streaming and live TV app for Android with a catalogue browser and a custom player. Sole developer of the app and two serverless backends. Halved episode load times by cutting duplicate requests and reduced image data by around half.",
            tech: ["React Native", "TypeScript", "Kotlin"],
            caseUrl: "/projects/oliverflix"
        },
        {
            title: "Groovix",
            description: "A music player with a real-time Jam Room: a shared queue, live voting on what plays next, and state synced across everyone in the room. Offline downloads and in-app updates on top.",
            tech: ["React Native", "Supabase", "Kotlin"],
            repoUrl: "https://github.com/Swotboysandy/groovix"
        },
        {
            title: "YoYoMusic",
            description: "A community music room where people queue songs and vote to play or skip, synced live across every listener.",
            tech: ["Node.js", "WebSockets", "JavaScript"],
            repoUrl: "https://github.com/Swotboysandy/yoyomusic",
            liveUrl: "https://yoyomusic.onrender.com/"
        },
        {
            title: "Cinemates",
            description: "Watch videos together in real time. Syncs YouTube and MP4 playback between friends while they video chat.",
            tech: ["React", "WebSockets", "Node.js"],
            repoUrl: "https://github.com/Swotboysandy/cinemates"
        },
        {
            title: "Portfolio",
            description: "This site. Built on Next.js with a hand-rolled motion layer, smooth scrolling and a WebGL gallery for the 3D work.",
            tech: ["Next.js", "TypeScript", "Tailwind"],
            repoUrl: "https://github.com/Swotboysandy/Portfolio"
        },
    ];

    return (
        <main className="min-h-screen pt-24 pb-32">
            <div className="max-w-2xl mx-auto px-5 sm:px-7">
                {/* Header */}
                <FadeContent>
                    <div className="mb-10">
                        <Link
                            href="/"
                            className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-zinc-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to home
                        </Link>
                        <SectionLabel>Projects</SectionLabel>
                        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
                            Things I&rsquo;ve built
                        </h1>
                        <p className="text-balance text-[15px] leading-relaxed text-neutral-600 dark:text-zinc-400">
                            A mix of shipped products, late-night experiments, and open-source side quests — from
                            streaming apps to real-time collaboration tools.
                        </p>
                    </div>
                </FadeContent>

                {/* Projects List */}
                <div className="space-y-3">
                    {projects.map((project, index) => (
                        <FadeContent key={index} delay={Math.min(index, 1) * 100}>
                            <TiltedCard tiltAmount={3}>
                                <div className="group rounded-xl border border-neutral-300/70 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/30 px-5 py-4 transition-colors hover:border-neutral-400 dark:hover:border-zinc-700">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                        <div className="flex-1">
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <h3 className="text-neutral-900 dark:text-white text-base font-medium group-hover:text-[#a78bfa] transition-colors">
                                                    {project.title}
                                                </h3>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {project.tech.map((t, i) => (
                                                        <TechPill key={i} label={t} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-neutral-600 dark:text-zinc-400 text-sm leading-relaxed mb-3">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* Links */}
                                        <div className="flex items-center gap-4 shrink-0 mt-1 sm:mt-0">
                                            {project.caseUrl && (
                                                <Link
                                                    href={project.caseUrl}
                                                    className="flex items-center gap-1.5 text-xs text-[#a78bfa] hover:brightness-125 transition-all p-1"
                                                >
                                                    <ArrowRight className="w-4 h-4" />
                                                    <span>Case Study</span>
                                                </Link>
                                            )}
                                            {project.repoUrl && (
                                                <Link
                                                    href={project.repoUrl}
                                                    target="_blank"
                                                    className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-zinc-500 hover:text-neutral-900 dark:hover:text-white transition-colors p-1"
                                                >
                                                    <Github className="w-4 h-4" />
                                                    <span>Source</span>
                                                </Link>
                                            )}
                                            {project.liveUrl && (
                                                <Link
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    className="flex items-center gap-1.5 text-xs text-[#a78bfa] hover:brightness-125 transition-all p-1"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                    <span>Live Demo</span>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </TiltedCard>
                        </FadeContent>
                    ))}
                </div>

                {/* 3D & Creative Works */}
                <FadeContent>
                    <div className="mt-14">
                        <SectionLabel>3D &amp; Creative</SectionLabel>
                        <div className="relative h-[600px] w-full overflow-hidden rounded-xl border border-neutral-300/70 dark:border-zinc-800">
                            <InfiniteMenu
                                items={[
                                    { image: '/3d-projects/previews/House Ad.png.webp', link: '/3d-projects/House Ad.png', title: 'Modern Villa', description: 'Real estate visualization' },
                                    { image: '/3d-projects/previews/Mars.jpg.webp', link: '/3d-projects/Mars.jpg', title: 'The Red Planet', description: 'Mars terrain study' },
                                    { image: '/3d-projects/previews/MountainForest.png.webp', link: '/3d-projects/MountainForest.png', title: 'Alpine Wilderness', description: 'Environmental design' },
                                    { image: '/3d-projects/previews/New project.jpg.webp', link: '/3d-projects/New project.jpg', title: 'Architectural Concept', description: 'Lighting & composition' },
                                    { image: '/3d-projects/previews/Project mclaren.jpg.webp', link: '/3d-projects/Project mclaren.jpg', title: 'McLaren 720S', description: 'Automotive rendering' },
                                    { image: '/3d-projects/previews/SAndymclarenn.png.webp', link: '/3d-projects/SAndymclarenn.png', title: 'Neon Racer', description: 'Custom vehicle shader' },
                                    { image: '/3d-projects/previews/SandyMClaren.png.webp', link: '/3d-projects/SandyMClaren.png', title: 'Automotive Studio', description: 'Studio lighting setup' },
                                    { image: '/3d-projects/previews/Untitled.jpg.webp', link: '/3d-projects/Untitled.jpg', title: 'Grassland Cabin', description: 'Nature scene composition' },
                                    { image: '/3d-projects/previews/moonnight.png.webp', link: '/3d-projects/moonnight.png', title: 'Moonlight Vista', description: 'Atmospheric night scene' },
                                    { image: '/3d-projects/previews/moonnight2.png.webp', link: '/3d-projects/moonnight2.png', title: 'Nightscape', description: 'Nocturnal lighting study' },
                                    { image: '/3d-projects/previews/room project.png.webp', link: '/3d-projects/room project.png', title: 'Isometric Bedroom', description: 'Stylized interior design' },
                                    { image: '/3d-projects/previews/shinchansany.png.webp', link: '/3d-projects/shinchansany.png', title: 'Shinchan Reimagined', description: '3D Character modeling' },
                                    { image: '/3d-projects/previews/untitled.png.webp', link: '/3d-projects/untitled.png', title: 'Geometric Study', description: 'Abstract form exploration' },
                                ]}
                            />
                        </div>
                    </div>
                </FadeContent>

                {/* GitHub CTA */}
                <FadeContent>
                    <div className="mt-14 border-t border-neutral-300/70 dark:border-zinc-800/80 pt-8 text-center">
                        <p className="mb-4 text-sm text-neutral-500 dark:text-zinc-500">
                            More experiments and code snippets live on my GitHub.
                        </p>
                        <Link
                            href="https://github.com/Swotboysandy?tab=repositories"
                            target="_blank"
                            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300/70 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 px-4 py-2.5 text-sm text-neutral-700 dark:text-zinc-300 transition-colors hover:border-neutral-400 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900 hover:text-neutral-900 dark:hover:text-white"
                        >
                            <Github className="h-4 w-4" />
                            View GitHub profile
                        </Link>
                    </div>
                </FadeContent>
            </div>
        </main>
    );
};

export default ProjectsPage;
