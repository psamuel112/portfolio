'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function About() {
  return (
    <section className="py-20 flex flex-col md:flex-row items-center justify-center gap-10">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-shrink-0"
      >
        <Image
          src="/damilola.jpg"
          alt="Damilola Yekinni"
          width={280}
          height={280}
          className="rounded-2xl shadow-md object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl"
      >
        <h1 className="text-4xl font-bold mb-6">About Me</h1>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Hey, I’m <span className="font-semibold">Damilola</span> — a creative web developer who loves
          turning ideas into interactive experiences. I enjoy building things that make life easier,
          from smart savings apps to personalized fashion platforms.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          My background blends product thinking and frontend engineering. I’m currently working with
          modern frameworks like <strong>Vue (Nuxt)</strong> and <strong>React (Next.js)</strong>,
          focusing on UI/UX, performance, and seamless interactions.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-6">
          When I’m not coding, I’m usually watching a good adventure series, analyzing scenes, or
          brainstorming ways to make tech more fun for people.
        </p>

        <Link
          href="/projects"
          className="inline-block mt-4 bg-neutral-900 text-white px-6 py-3 rounded-xl hover:bg-neutral-700 transition"
        >
          See My Work →
        </Link>
      </motion.div>
    </section>
  )
}
