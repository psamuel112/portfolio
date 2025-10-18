import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }: { project: any }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition">
      <Image
        src={project.image}
        alt={project.title}
        width={600}
        height={400}
        className="w-full"
      />
      <div className="p-4">
        <h3 className="text-lg text-[#e79e00] font-semibold">{project.title}</h3>
        <p className="text-neutral-600 text-sm mt-2">{project.description}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-900 mt-3 inline-block font-medium hover:underline"
        >
          View Project →
        </a>
      </div>
    </div>
  );
}
