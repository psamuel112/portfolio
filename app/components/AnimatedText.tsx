'use client'
import { motion } from 'framer-motion'

export default function AnimatedText({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const words = text.split(' ')

  return (
    <h1 className={className}>
      {words.map((word, i) => {
        // Check exactly for "Damilola"
        const isName = word.replace(/[^a-zA-Z]/g, '') === 'Damilola'

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="inline-block mr-2"
          >
            {isName ? (
              <span className="text-[#e79e00] font-semibold">{word}</span>
            ) : (
              word
            )}
          </motion.span>
        )
      })}
    </h1>
  )
}
