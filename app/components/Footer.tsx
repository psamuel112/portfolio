import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-20 py-10 border-t border-neutral-200 text-center text-sm text-neutral-500">
      <div className="flex justify-center gap-6 mb-4">
        <Link href="github.com/psamuel112" target="_blank" aria-label="GitHub">
          <FaGithub className="text-xl hover:text-neutral-900 transition" />
        </Link>
        <Link href="https://www.linkedin.com/in/damilola-yekinni-57071922b/" target="_blank" aria-label="LinkedIn">
          <FaLinkedin className="text-xl hover:text-neutral-900 transition" />
        </Link>
        {/* <Link href="https://twitter.com/" target="_blank" aria-label="Twitter">
          <FaTwitter className="text-xl hover:text-neutral-900 transition" />
        </Link> */}
      </div>
    </footer>
  )
}
