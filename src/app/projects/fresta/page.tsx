"use client";
import Link from "next/link";
import {
    ArrowLeft,
    Scissors,
    AudioLines,
    Captions,
    Layers,
    MonitorPlay,
    ShieldCheck,
    Upload,
    Sparkles,
    ExternalLink,
} from "lucide-react";
import FadeContent from "../../components/animations/FadeContent";

/* ── brand mark ──────────────────────────────────────────────────────── */

const FrestaMark = ({ size = 64 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="84" height="84" rx="18" fill="#0B0B0E" />
        {/* the landscape frame that gets cropped to vertical */}
        <rect x="20" y="34" width="60" height="32" rx="4" stroke="#F59E0B" strokeOpacity="0.35" strokeWidth="2" />
        {/* the vertical Short that comes out of it */}
        <rect x="38" y="22" width="24" height="56" rx="5" fill="#F59E0B" />
        <path d="M46 42l12 8-12 8V42z" fill="#0B0B0E" />
    </svg>
);

/* ── content ─────────────────────────────────────────────────────────── */

const stats = [
    { value: "Long to vertical", label: "A recording or stream VOD becomes a 1080x1920 Short" },
    { value: "One cloned voice", label: "The same narrator across every clip, not a stock voice" },
    { value: "Word by word", label: "Captions timed to the syllable, not the sentence" },
    { value: "Straight to YouTube", label: "Multi-channel OAuth, upload and scheduling" },
];

const stack = [
    "Next.js 16 (App Router)",
    "React 19 + Compiler",
    "TypeScript",
    "Tailwind v4",
    "Radix UI",
    "Motion",
    "Remotion (Player + Renderer)",
    "Python workers",
    "FFmpeg",
    "Whisper",
    "PostgreSQL",
    "Prisma",
    "BullMQ + Redis",
    "NextAuth",
    "YouTube Data API",
];

/* ── building blocks ─────────────────────────────────────────────────── */

const SectionLabel = ({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) => (
    <div className="flex items-center gap-2 mb-3">
        <span
            className="flex items-center justify-center w-7 h-7 rounded-md"
            style={{ backgroundColor: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}
        >
            <Icon className="w-3.5 h-3.5 text-[#b45309] dark:text-[#fbbf24]" />
        </span>
        <span className="text-neutral-500 dark:text-zinc-500 text-xs uppercase tracking-wider">{children}</span>
    </div>
);

const Story = ({
    icon,
    label,
    title,
    children,
}: {
    icon: React.ElementType;
    label: string;
    title: string;
    children: React.ReactNode;
}) => (
    <FadeContent>
        <section className="border-t border-neutral-300/70 dark:border-zinc-800 pt-8">
            <SectionLabel icon={icon}>{label}</SectionLabel>
            <h2 className="text-neutral-900 dark:text-white text-xl sm:text-2xl font-semibold mb-3 tracking-tight">{title}</h2>
            <div className="space-y-3 text-neutral-600 dark:text-zinc-400 text-sm sm:text-[15px] leading-relaxed">{children}</div>
        </section>
    </FadeContent>
);

const Em = ({ children }: { children: React.ReactNode }) => (
    <span className="text-neutral-900 dark:text-zinc-200">{children}</span>
);

/* ── page ────────────────────────────────────────────────────────────── */

const FrestaPage = () => {
    return (
        <main className="relative z-10 min-h-screen pt-24 pb-32">
            <div className="max-w-2xl mx-auto px-5 sm:px-7">
                {/* Back */}
                <FadeContent>
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-neutral-500 dark:text-zinc-500 hover:text-neutral-900 dark:hover:text-white transition-colors mb-6 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Projects
                    </Link>
                </FadeContent>

                {/* Hero */}
                <FadeContent delay={60}>
                    <div
                        className="relative overflow-hidden rounded-2xl border px-7 py-10 sm:px-9 sm:py-12"
                        style={{ backgroundColor: "#0B0B0E", borderColor: "rgba(245,158,11,0.2)" }}
                    >
                        <div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: "radial-gradient(120% 120% at 50% 0%, rgba(245,158,11,0.14), transparent 60%)" }}
                        />
                        <div className="relative flex items-center gap-4">
                            <FrestaMark size={60} />
                            <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">Fresta</span>
                        </div>
                    </div>
                </FadeContent>

                {/* Title block */}
                <FadeContent delay={120}>
                    <div className="mt-7">
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span
                                className="text-[11px] px-2.5 py-1 rounded-full text-[#b45309] dark:text-[#fde68a]"
                                style={{ backgroundColor: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}
                            >
                                Media pipeline
                            </span>
                            <span className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-200/60 dark:bg-zinc-800/50 text-neutral-600 dark:text-zinc-400 border border-neutral-300/70 dark:border-zinc-800">
                                Solo build
                            </span>
                            <a
                                href="https://fresta.pracandy.com/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full text-[#b45309] dark:text-[#fde68a] transition-colors hover:brightness-110"
                                style={{ backgroundColor: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}
                            >
                                <ExternalLink className="w-3 h-3" />
                                fresta.pracandy.com
                            </a>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 dark:text-white tracking-tight leading-snug">
                            Your next Short is already sitting in footage you&rsquo;ve recorded.
                        </h1>
                        <p className="text-neutral-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mt-4">
                            Fresta takes a long recording or a stream VOD and returns finished vertical Shorts: the clip
                            chosen, the script written, the narration spoken in a voice I cloned, captions timed
                            word by word, music underneath, and the whole thing scheduled to a channel. One upload in,
                            a week of posts out.
                        </p>
                    </div>
                </FadeContent>

                {/* Stats */}
                <FadeContent delay={180}>
                    <div className="grid grid-cols-2 gap-3 mt-8">
                        {stats.map((s, i) => (
                            <div key={i} className="rounded-xl border border-neutral-300/70 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/30 px-4 py-3.5">
                                <div className="text-lg sm:text-xl font-semibold tracking-tight text-[#b45309] dark:text-[#fbbf24]">
                                    {s.value}
                                </div>
                                <div className="text-neutral-500 dark:text-zinc-500 text-xs leading-snug mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </FadeContent>

                {/* Story sections */}
                <div className="mt-12 space-y-10">
                    <Story icon={Scissors} label="The idea" title="Hours of footage, and nothing posted">
                        <p>
                            Anyone who records long form is sitting on a backlog. A two hour stream has a dozen good
                            thirty second moments in it, and every one of them stays buried because cutting, captioning
                            and uploading each one is an evening&rsquo;s work.
                        </p>
                        <p>
                            Fresta exists to close that gap. Not an editor that makes the work faster, but a{" "}
                            <Em>pipeline that does the work</Em> and hands back something postable.
                        </p>
                    </Story>

                    <Story icon={Layers} label="Architecture" title="A TypeScript front end sitting on Python workers">
                        <p>
                            The app is Next.js 16 on the App Router with React 19, TypeScript, Tailwind and Radix for the
                            interface, and Motion for the transitions. That half owns projects, settings, previews and
                            everything the user touches.
                        </p>
                        <p>
                            The heavy half is Python. Source ingest, clipping, scene generation, transcription and
                            assembly run as workers so a render never blocks a request. Jobs move through{" "}
                            <Em>BullMQ on Redis</Em>, state lives in PostgreSQL through Prisma, and the front end polls
                            progress rather than holding a connection open for the length of a render.
                        </p>
                        <p>
                            Splitting it that way meant I could keep the parts that are genuinely good in each language:
                            typed product code on one side, the mature media and ML tooling on the other.
                        </p>
                    </Story>

                    <Story icon={AudioLines} label="Voice" title="One cloned voice, instead of a different stock narrator every time">
                        <p>
                            Stock text to speech is the fastest way to make a video sound like every other faceless
                            channel. So the narration runs on a <Em>voice cloned from a single reference sample</Em>, which gives the
                            output one consistent identity across every clip instead of a different rented voice each time.
                        </p>
                        <p>
                            Around it sits an engine layer: six text to speech backends behind one interface, so a
                            project can fall back to another engine when one is unavailable, and so I can compare output
                            without rewriting the pipeline. Voices preview before a render, and any single scene can be
                            re-voiced without regenerating the whole video.
                        </p>
                    </Story>

                    <Story icon={Captions} label="Captions" title="Timed to the word, because sentences read badly">
                        <p>
                            Captions are the difference between a Short people watch and a Short people scroll past, and
                            sentence level subtitles always feel a beat behind. Fresta transcribes the narration with{" "}
                            <Em>Whisper</Em> and keeps the word level timings, then groups them into the short bursts
                            that actually read well on a phone.
                        </p>
                        <p>
                            Those groups are rendered as animated captions rather than burnt-in text from a template, so
                            the styling is a property of the composition and not something I have to redo per video.
                        </p>
                    </Story>

                    <Story icon={MonitorPlay} label="Rendering" title="The video is a React component">
                        <p>
                            The final frame is composed in <Em>Remotion</Em>, which means every element on screen is a
                            React component driven by the current frame: captions, the moving watermark, the background
                            treatment, the 1080x1920 crop.
                        </p>
                        <p>
                            The practical win is the preview. The same composition that renders on the server runs in the
                            browser through Remotion&rsquo;s player, so what you scrub through is the real thing rather than
                            an approximation. FFmpeg handles the muxing underneath, audio ducking included, so narration
                            sits above the music bed instead of fighting it.
                        </p>
                    </Story>

                    <Story icon={ShieldCheck} label="Reliability" title="The dedup guard, and other unglamorous necessities">
                        <p>
                            The failure mode that actually hurts an automated channel is not a crash, it is quietly
                            posting the same moment twice. A <Em>dedup guard</Em> tracks what has already been cut and
                            published, so a source cannot be reused and a clip cannot go out a second time.
                        </p>
                        <p>
                            Renders fail for boring reasons too, a missing font, a codec, a model that will not load, so
                            there is a preflight check that validates the environment before a job starts rather than
                            discovering it twenty minutes into a render.
                        </p>
                    </Story>

                    <Story icon={Upload} label="Publishing" title="Finished is when it is on the channel">
                        <p>
                            A rendered file on a disk is not a published Short. Fresta holds{" "}
                            <Em>OAuth for multiple YouTube channels</Em>, uploads with the title, description and privacy
                            setting attached, and schedules the post so a week of clips goes out on a cadence instead of
                            all at once.
                        </p>
                        <p>
                            Performance comes back the other way, so the channel&rsquo;s own numbers inform what gets cut
                            next.
                        </p>
                    </Story>
                </div>

                {/* Where it is now */}
                <FadeContent>
                    <section
                        className="mt-12 rounded-2xl border px-6 py-7"
                        style={{
                            borderColor: "rgba(245,158,11,0.2)",
                            background: "linear-gradient(to bottom, rgba(245,158,11,0.06), transparent)",
                        }}
                    >
                        <SectionLabel icon={Sparkles}>Where it is now</SectionLabel>
                        <p className="text-neutral-700 dark:text-zinc-300 text-sm sm:text-[15px] leading-relaxed">
                            Fresta runs end to end: drop in footage, and it clips, writes, narrates in a cloned voice,
                            captions word by word, scores it, renders at 1080x1920 and schedules the result to a
                            channel. It is the project where I learned that the interesting engineering in a media tool
                            is almost never the rendering, it is everything that keeps a long job honest while nobody is
                            watching it.
                        </p>
                    </section>
                </FadeContent>

                {/* Tech stack */}
                <FadeContent>
                    <section className="mt-10">
                        <h2 className="text-neutral-500 dark:text-zinc-500 text-xs uppercase tracking-wider mb-4">Under the hood</h2>
                        <div className="flex flex-wrap gap-2">
                            {stack.map((t, i) => (
                                <span
                                    key={i}
                                    className="text-xs px-3 py-1.5 rounded-full bg-neutral-100/60 dark:bg-zinc-900/40 text-neutral-600 dark:text-zinc-400 border border-neutral-300/70 dark:border-zinc-800 hover:border-neutral-400 dark:hover:border-zinc-700 hover:text-neutral-900 dark:hover:text-zinc-200 transition-colors"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </section>
                </FadeContent>

                {/* Back footer */}
                <FadeContent>
                    <div className="mt-12 border-t border-neutral-300/70 dark:border-zinc-800 pt-8">
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-2 text-neutral-500 dark:text-zinc-500 hover:text-neutral-900 dark:hover:text-white transition-colors text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to all projects
                        </Link>
                    </div>
                </FadeContent>
            </div>
        </main>
    );
};

export default FrestaPage;
