"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Stars } from "@react-three/drei";
import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { Mesh } from "three";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const experiences = [
  {
    company: "Rhiti Global Games",
    role: "Software Development Engineer-1",
    duration: "Nov 2025 - Feb 2026",
    impact:
      "Built end-to-end full stack features and implemented direct APK delivery flow for better mobile conversion.",
  },
  {
    company: "Umety Solutions",
    role: "Software Development Engineer-1",
    duration: "Oct 2024 - Aug 2025",
    impact:
      "Shipped secure lottery ticket and payment flow, then led desktop-to-mobile web migration with reusable React components.",
  },
  {
    company: "Evolphin Software",
    role: "Associate Software Engineer",
    duration: "Feb 2023 - May 2024",
    impact:
      "Delivered MAM features, log management modules, and cross-functional React releases that increased engagement by 20%.",
  },
];

const projects = [
  {
    name: "FootStats",
    stack: "Next.js, Node.js, Express, PostgreSQL, Prisma",
    description:
      "Football analytics platform with tournament management, modular backend architecture, and scalable relational data modeling.",
    metrics: [
      { month: "Jan", value: 62 },
      { month: "Feb", value: 71 },
      { month: "Mar", value: 78 },
      { month: "Apr", value: 88 },
      { month: "May", value: 93 },
    ],
  },
  {
    name: "DevFlow",
    stack: "React, Node.js, Express, PostgreSQL",
    description:
      "Engineering productivity suite with PR workflows, RBAC auth, sprint tasking, and analytics dashboards.",
    metrics: [
      { month: "Jan", value: 45 },
      { month: "Feb", value: 56 },
      { month: "Mar", value: 63 },
      { month: "Apr", value: 69 },
      { month: "May", value: 84 },
    ],
  },
  {
    name: "Library Management System",
    stack: "Next.js, Node.js, MySQL",
    description:
      "BookMyShow-style seat booking system with role-based JWT auth and real-time availability interface.",
    metrics: [
      { month: "Jan", value: 33 },
      { month: "Feb", value: 49 },
      { month: "Mar", value: 55 },
      { month: "Apr", value: 72 },
      { month: "May", value: 79 },
    ],
  },
];

const skillRadar = [
  { skill: "React", level: 95 },
  { skill: "Next.js", level: 91 },
  { skill: "Node", level: 88 },
  { skill: "PostgreSQL", level: 84 },
  { skill: "AWS", level: 80 },
  { skill: "System Design", level: 82 },
];

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "AWS",
  "Tailwind",
  "Prisma",
];

function RotatingCore() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.5;
    meshRef.current.rotation.x += delta * 0.2;
  });

  return (
    <Sphere ref={meshRef} args={[1.6, 64, 64]}>
      <meshStandardMaterial color="#4f46e5" wireframe emissive="#6366f1" />
    </Sphere>
  );
}

function TechSphere() {
  return (
    <div className="h-[340px] w-full rounded-2xl border border-white/10 bg-slate-950/70">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[2, 2, 5]} intensity={2} />
        <RotatingCore />
        <Stars radius={40} depth={25} count={2500} factor={3} saturation={0} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.3} />
      </Canvas>
    </div>
  );
}

function TerminalIntro() {
  const lines = [
    "$ whoami",
    "abhishek-pandey",
    "$ role --current",
    "Software Development Engineer-1",
    "$ mission",
    "Build scalable, beautiful, and intelligent products.",
  ];

  return (
    <div className="terminal-panel rounded-2xl p-4 md:p-6">
      <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <span className="ml-3 flex items-center gap-2">
          <Terminal className="h-4 w-4" /> abhishek@portfolio:~/
        </span>
      </div>
      <div className="space-y-2 font-mono text-xs text-emerald-300 md:text-sm">
        {lines.map((line, index) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeProject, setActiveProject] = useState(projects[0]);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I am Abhishek's AI assistant. Ask me about projects, experience, skills, or achievements.",
    },
  ]);

  const showcaseStats = useMemo(
    () => [
      { label: "Experience", value: "3+ Years" },
      { label: "Projects", value: "10+" },
      { label: "Global Rank", value: "5265 (CodeVita)" },
      { label: "Highest SGPA", value: "9.3" },
    ],
    [],
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ?? "I could not fetch a response right now. Please try again.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I am temporarily offline, but Abhishek specializes in React, Next.js, Node.js, and scalable full-stack systems.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="portfolio-bg min-h-screen text-slate-100">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:px-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="glass-panel rounded-3xl p-6 md:p-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-1 text-xs tracking-[0.2em] text-indigo-200 uppercase">
              <Sparkles className="h-4 w-4" /> Full Stack Engineer
            </p>
            <h1 className="text-3xl leading-tight font-bold md:text-5xl">
              Abhishek Pandey
              <span className="mt-2 block bg-gradient-to-r from-indigo-400 via-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                Engineering immersive digital experiences.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-slate-300 md:text-base">
              SDE-1 with strong product engineering mindset and proven track record
              across React, Next.js, Node.js, AWS, and scalable backend systems.
              I focus on blending design, performance, and business impact.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {showcaseStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center"
                >
                  <p className="text-lg font-semibold text-cyan-300">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href="mailto:abhi.pandey.work@gmail.com"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Mail className="h-4 w-4" /> Hire Me
              </a>
              <a
                href="https://linkedin.com/in/abhishekPandey"
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex items-center gap-2"
              >
                <FaLinkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href="https://github.com/abhishekPandey"
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex items-center gap-2"
              >
                <FaGithub className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
          <TechSphere />
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <TerminalIntro />
          <div className="glass-panel rounded-2xl p-5 md:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Code2 className="h-5 w-5 text-indigo-300" />
              3D Rotating Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-cyan-500/40 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Stack selection is based on production experience in modern frontend,
              backend services, and cloud-ready architecture.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 pb-8 md:px-8 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <BriefcaseBusiness className="h-5 w-5 text-fuchsia-300" />
            Experience Timeline
          </h2>
          <div className="space-y-4">
            {experiences.map((item) => (
              <article
                key={item.company}
                className="rounded-xl border border-white/10 bg-slate-950/50 p-4"
              >
                <p className="text-xs text-cyan-300">{item.duration}</p>
                <h3 className="mt-1 font-semibold">{item.role}</h3>
                <p className="text-sm text-indigo-200">{item.company}</p>
                <p className="mt-2 text-sm text-slate-300">{item.impact}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <BrainCircuit className="h-5 w-5 text-cyan-300" />
            Skill Strength Visualization
          </h2>
          <div className="h-[280px] w-full">
            {isClient ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillRadar}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="skill" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="level" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full animate-pulse rounded-xl bg-slate-900/60" />
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8">
        <div className="glass-panel rounded-2xl p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <Rocket className="h-5 w-5 text-indigo-300" />
            Interactive Project Demos
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <button
                key={project.name}
                onClick={() => setActiveProject(project)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                  activeProject.name === project.name
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-white/10 bg-slate-950/40 hover:border-indigo-300/50"
                }`}
              >
                <h3 className="font-semibold">{project.name}</h3>
                <p className="mt-1 text-xs text-cyan-200">{project.stack}</p>
                <p className="mt-2 text-sm text-slate-300">{project.description}</p>
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-white/10 bg-slate-950/50 p-4">
            <p className="text-sm text-indigo-200">
              Live engagement trend for <strong>{activeProject.name}</strong>
            </p>
            <div className="mt-3 h-[220px] w-full">
              {isClient ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activeProject.metrics}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.9} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#22d3ee"
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full animate-pulse rounded-xl bg-slate-900/60" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-14 md:px-8">
        <div className="glass-panel rounded-2xl p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaGithub className="h-5 w-5 text-slate-100" />
            Live GitHub Activity
          </h2>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/45 p-4">
            <GitHubCalendar
              username="abhishekPandey"
              colorScheme="dark"
              fontSize={13}
              blockSize={14}
              blockMargin={4}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mb-16 grid w-full max-w-6xl gap-4 px-5 md:px-8 lg:grid-cols-3">
        <article className="glass-panel rounded-xl p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold">
            <GraduationCap className="h-4 w-4 text-indigo-300" />
            Education
          </h3>
          <p className="text-sm text-slate-300">
            B.Tech in Information Technology, Dronacharya College of Engineering
            (2019-2023), SGPA 9.3.
          </p>
        </article>
        <article className="glass-panel rounded-xl p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold">
            <Phone className="h-4 w-4 text-indigo-300" />
            Contact
          </h3>
          <p className="text-sm text-slate-300">+91 9818789835</p>
          <p className="text-sm text-slate-300">abhi.pandey.work@gmail.com</p>
        </article>
        <article className="glass-panel rounded-xl p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 text-indigo-300" />
            Achievements
          </h3>
          <p className="text-sm text-slate-300">
            Star of the Month, TCS CodeVita Global Rank 5265, and top performer
            in 5th semester with 9.37 CGPA.
          </p>
        </article>
      </section>

      <button
        onClick={() => setChatOpen((prev) => !prev)}
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40 hover:bg-indigo-400"
      >
        <MessageCircle className="h-4 w-4" />
        AI Chatbot
      </button>

      {chatOpen ? (
        <aside className="fixed right-5 bottom-20 z-50 h-[420px] w-[min(360px,90vw)] rounded-2xl border border-indigo-400/40 bg-slate-950/95 p-3 shadow-2xl shadow-indigo-900/60">
          <div className="mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
            <Bot className="h-5 w-5 text-cyan-300" />
            <p className="text-sm font-semibold">Abhishek AI Assistant</p>
          </div>
          <div className="mb-2 h-[305px] space-y-2 overflow-y-auto rounded-xl bg-slate-900/70 p-3">
            {messages.map((message, idx) => (
              <div
                key={`${message.role}-${idx}`}
                className={`max-w-[90%] rounded-lg px-3 py-2 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-indigo-500/30 text-indigo-100"
                    : "bg-slate-700/70 text-slate-200"
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              className="flex-1 rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-cyan-500 px-3 py-2 text-slate-950 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      ) : null}
    </main>
  );
}
