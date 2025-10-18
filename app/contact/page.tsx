"use client";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 md:px-20 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h1>
        <p className="text-neutral-600 mb-10 text-base md:text-lg">
          Want to collaborate, hire me, or just say hi? Here’s how you can reach
          me 👇
        </p>

        <div className="space-y-6 text-neutral-800 text-lg">
          <div className="flex items-center justify-center gap-3">
            <FaEnvelope className="text-neutral-600 text-2xl" />
            <a
              href="mailto:damilola.yekinni@gmail.com"
              className="hover:underline font-medium"
            >
              damiade126@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <FaPhoneAlt className="text-neutral-600 text-2xl" />
            <a
              href="tel:+2348012345678"
              className="hover:underline font-medium"
            >
              +234 912 544 7565
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <FaGithub className="text-neutral-600 text-2xl" />
            <a
              href="https://github.com/psamuel112"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
           github.com/psamuel112
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <FaLinkedin className="text-neutral-600 text-2xl" />
            <a
              href="https://www.linkedin.com/in/damilola-yekinni-57071922b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              linkedin.com/in/damilolayekinni
            </a>
          </div>

          {/* <div className="flex items-center justify-center gap-3">
            <FaTwitter className="text-neutral-600 text-2xl" />
            <a
              href="https://twitter.com/damilolayekinni"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              @damilolayekinni
            </a>
          </div> */}
        </div>
      </motion.div>
    </section>
  );
}
