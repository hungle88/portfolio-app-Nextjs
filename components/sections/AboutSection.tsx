import Image from 'next/image';
import { LuAccessibility, LuCode, LuGauge } from 'react-icons/lu';

function AboutSection() {
  return (
    <section id='about' className='py-24 overflow-hidden relative'>
      <div
        className='absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 
        rounded-full blur-3xl bg-primary/10'
      />
      <div
        className='w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16
    items-center'
      >
        <div
          data-aos='fade-right'
          data-aos-delay='100'
          data-aos-anchor-placement='top-center'
          className='flex justify-center lg:justify-start'
        >
          <div
            className='relative w-85 h-85 md:w-120 md:h-120 
            rounded-2xl
            bg-surface/80 backdrop-blur-md
        border border-border
        flex items-center justify-center'
          >
            <div
              className='absolute inset-0 rounded-2xl bg-primary/10
blur-2xl'
            />
            <div className='w-[85%] h-[85%] relative'>
              <Image
                fill
                src='/images/photo-crossed-arms.png'
                alt='Hung Le'
                sizes='(max-width: 1024px) 85vw, 40vw'
                className='z-10 object-cover rounded-xl'
              />
            </div>
          </div>
        </div>

        <div
          className='space-y-6'
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-anchor-placement='top-center'
        >
          <span
            className='text-sm text-primary bg-primary/10 px-4 py-1.5
            rounded-full border border-border inline-block'
          >
            About Me
          </span>
          <h2
            className='text-3xl md:text-4xl font-bold text-text 
          leading-tight'
          >
            Engineering that puts people first
          </h2>
          <p className='text-gray-300 max-w-xl'>
            I’m a frontend engineer with 5+ years of experience building
            responsive web and mobile applications for enterprise products.
          </p>
          <p className='text-gray-300 max-w-xl'>
            My work spans healthcare and commerce, including checkout,
            payments, account management, and mobile experiences. I work
            primarily with React, TypeScript, and React Native.
          </p>
          <p className='text-gray-300 max-w-xl'>
            I partner with product, design, QA, and engineering to make
            complex workflows feel simple—with accessibility, performance,
            and maintainability built in.
          </p>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4'>
            <div
              className='p-4 rounded-xl bg-surface border border-border
             text-center'
            >
              <LuCode className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>Clean code</p>
            </div>
            <div
              className='p-4 rounded-xl bg-surface border border-border
             text-center'
            >
              <LuAccessibility className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>Accessibility</p>
            </div>

            <div
              className='p-4 rounded-xl bg-surface border border-border
             text-center'
            >
              <LuGauge className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>Performance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
