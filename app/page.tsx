"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedText from "../app/components/AnimatedText";

export default function Home() {
  return (
    <section className="min-h-screen px-4 md:px-20 flex flex-col justify-center text-center md:text-left">
      <div className="md:flex gap-4 justify-center items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedText
              text="Hey, I’m Damilola and i am a software developer"
              className="text-3xl md:text-5xl font-bold"
            />
            <p className="mt-4 max-w-lg mx-auto md:mx-0 text-base md:text-lg text-neutral-600">
              I build web experiences that blend logic and design — transforming
              ideas into interactive realities.
            </p>
            <div className="mt-8 md:flex hidden gap-4">
              <Link
                href="/projects"
                className="bg-neutral-900 text-white px-3 py-3 rounded-xl hover:bg-neutral-700 transition"
              >
                See My Work
              </Link>
              <Link
                href="/about"
                className="bg-neutral-900 text-white px-3 py-3 rounded-xl hover:bg-neutral-700 transition"
              >
                About Me
              </Link>
              <a
                href="/Damilola-Yekinni-CV.pdf"
                download
                className="bg-neutral-900 text-white px-3 py-3 rounded-xl hover:bg-neutral-700 transition"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
        <div className="md:mt-0 mt-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <img
              className="rounded-lg w-full max-w-xs mx-auto md:mx-0 md:max-w-md"
              src="/damilola.jpg"
              alt=""
            />
          </motion.div>
          <div className="mt-8 md:hidden grid grid-cols-2 items-center  gap-4">
            <Link
              href="/projects"
              className="bg-neutral-900 text-white px-2 py-3 rounded-xl hover:bg-neutral-700 transition"
            >
              See My Work
            </Link>
            <Link
              href="/about"
              className="bg-neutral-900 text-white px-2 py-3 rounded-xl hover:bg-neutral-700 transition"
            >
              About Me
            </Link>
            <a
              href="/Damilola-Yekinni.pdf"
              download
              className="bg-neutral-900 w-full text-white px-2 py-3 rounded-xl hover:bg-neutral-700 transition"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
