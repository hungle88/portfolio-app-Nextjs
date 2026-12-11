import ProjectCard from '../project/ProjectCard';
import SectionHeader from '../ui/SectionHeader';

const projects = [
  {
    title: 'Cigna web experience',
    description:
      'Selected healthcare product work focused on clear, accessible member experiences and dependable account workflows.',
    image: '/images/cigna.png',
    tags: ['React', 'TypeScript', 'Nx'],
  },
  {
    title: 'Evernorth platform',
    description:
      'Responsive digital experiences that help members navigate healthcare services and account tasks.',
    image: '/images/evernorth.png',
    tags: ['React', 'TypeScript', 'Accessibility'],
  },
  {
    title: 'Express Scripts experience',
    description:
      'Healthcare commerce experiences spanning checkout, payments, and prescription order management.',
    image: '/images/express-script.webp',
    tags: ['React', 'JavaScript', 'Responsive UI'],
  },
  {
    title: 'Evernorth mobile',
    description:
      'Mobile product work bringing essential healthcare account and service workflows to iOS and Android.',
    image: '/images/evernorth-mobile.png',
    tags: ['React Native'],
  },
];
function ProjectSection() {
  return (
    <section id='projects' className='py-24 relative'>
      <div
        className='absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 
rounded-full blur-3xl bg-primary/10'
      />
      <div className='w-[90%] max-w-6xl mx-auto space-y-12'>
        <SectionHeader
          title='Selected product'
          highlight='experiences'
          badge='Projects'
          description='A few examples of the customer-facing healthcare and commerce products I’ve helped build. These enterprise projects are presented as high-level work samples.'
        />

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10'>
          {projects.map((project) => (
            <ProjectCard {...project} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;
