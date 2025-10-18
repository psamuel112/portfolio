import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'savingsbox',
    description: 'A smart savings platform with dynamic plan customization.',
    image: '/savingsbox.png',
    link: 'https://www.savingsbox.ng',
  },
  {
    title: 'Oneapp',
    description: 'Interactive Real estate web app for land and investment purchase',
    image: '/oneapp.png',
    link: 'https://www.myoneapp.app',
  },
    {
    title: 'Realvest',
    description: 'Interactive House rental and purchase web app',
    image: '/realvest.png',
    link: 'https://realvest.ng/',
  },
]

export default function Projects() {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold mb-10">Selected Work</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  )
}
