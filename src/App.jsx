import React from 'react'
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import {
  Github, Linkedin, Mail, ArrowRight, Code2, Rocket, Wrench,
  ExternalLink, MapPin, CheckCircle2, Sparkles
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } },
}

const PROJECTS = [
  {
    title: 'StuBro — Student Study Companion',
    desc: 'A modern study app for students with syllabus tracking, text-to-speech reading, interactive diagrams and a clean dashboard.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Web Speech API'],
    link: '#',
    accent: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Landing Page Pro',
    desc: 'High-converting marketing landing page template with animations, responsive layout and SEO-friendly markup. Built for SaaS startups.',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    link: '#',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'TaskFlow — Productivity App',
    desc: 'A clean task manager with drag-and-drop, local persistence and dark mode. Showcases solid component architecture and UX.',
    tech: ['React', 'LocalStorage', 'Tailwind'],
    link: '#',
    accent: 'from-pink-500 to-rose-500',
  },
]

const SKILLS = [
  'React', 'JavaScript (ES6+)', 'TypeScript', 'Node.js', 'Express',
  'Tailwind CSS', 'HTML5', 'CSS3', 'REST APIs', 'Git & GitHub',
  'Vite', 'Responsive Design',
]

const SERVICES = [
  {
    icon: Code2,
    title: 'Custom Web Apps',
    desc: 'Modern React apps tailored to your business — fast, responsive and built to scale.',
  },
  {
    icon: Rocket,
    title: 'Landing Pages',
    desc: 'High-converting landing pages and marketing sites delivered in days, not weeks.',
  },
  {
    icon: Wrench,
    title: 'Bug Fixes & Features',
    desc: 'Have an existing React/JS project? I jump in, fix bugs and ship new features quickly.',
  },
]

function useScrollBlur() {
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { stiffness: 1200, damping: 80, mass: 0.1 })
  const blur = useTransform(smooth, [-3000, 0, 3000], [3, 0, 3])
  return useMotionTemplate`blur(${blur}px)`
}

export default function App() {
  const filter = useScrollBlur()
  return (
    <motion.div style={{ filter }} className="min-h-screen bg-slate-950 text-slate-100 will-change-[filter]">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-bold text-lg tracking-tight">
            Ishan<span className="text-indigo-400">.</span>
          </a>
          <nav className="hidden md:flex gap-8 text-sm text-slate-300">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a
            href="#contact"
            className="text-sm bg-indigo-500 hover:bg-indigo-400 transition px-4 py-2 rounded-lg font-medium"
          >
            Hire me
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative glow overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-indigo-500/20 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute top-20 -right-32 w-[420px] h-[420px] rounded-full bg-pink-500/10 blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative max-w-6xl mx-auto px-6 pt-24 pb-28"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for freelance work
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Hi, I'm <span className="text-indigo-400">Ishan Verma</span>.<br />
            I build fast, modern web apps.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 text-lg text-slate-300 max-w-2xl">
            Full-stack developer specializing in <b>React</b>, <b>JavaScript</b> and <b>Tailwind CSS</b>.
            I help startups and founders ship clean, high-quality products on time.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 transition px-6 py-3 rounded-lg font-semibold shadow-lg shadow-indigo-500/30"
            >
              Start a project <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 transition px-6 py-3 rounded-lg font-semibold"
            >
              See my work
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2"><MapPin size={16} /> India · Remote worldwide</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400" /> Quick turnaround</div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 border-t border-white/5">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-6xl mx-auto px-6"
        >
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-3">What I do</motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 mb-12 max-w-2xl">
            Pick a service or describe your idea — I'll turn it into a working product.
          </motion.p>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 hover:bg-white/[0.05] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-300 flex items-center justify-center mb-5">
                  <s.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Selected projects</h2>
              <p className="text-slate-400 max-w-2xl">A taste of what I've built recently.</p>
            </div>
            <Sparkles className="text-indigo-400" />
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PROJECTS.map((p) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/25 transition flex flex-col"
              >
                <div className={`h-32 bg-gradient-to-br ${p.accent}`} />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-400 mb-4 flex-1">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.link}
                    className="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 text-sm font-medium"
                  >
                    View project <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Skills & tools</h2>
          <p className="text-slate-400 mb-10 max-w-2xl">
            The stack I use to ship products quickly and reliably.
          </p>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-3"
          >
            {SKILLS.map((s) => (
              <motion.span
                key={s}
                variants={fadeUp}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(99,102,241,0.15)' }}
                transition={{ duration: 0.15 }}
                className="px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-sm text-slate-200 cursor-default"
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 border-t border-white/5">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-3xl mx-auto px-6 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4">
            Got a project in mind?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 mb-10 text-lg">
            Drop a message — I usually reply within a few hours.
          </motion.p>

          <motion.a
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:ishanverma2441@gmail.com?subject=Project%20Inquiry"
            className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 transition px-7 py-4 rounded-xl font-semibold text-lg shadow-xl shadow-indigo-500/30"
          >
            <Mail size={20} /> ishanverma2441@gmail.com
          </motion.a>

          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-6 text-slate-400">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-2 transition">
              <Github size={18} /> GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-2 transition">
              <Linkedin size={18} /> LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </section>

      <footer className="py-8 border-t border-white/5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Ishan Verma. Built with React & Tailwind.
      </footer>
    </motion.div>
  )
}
