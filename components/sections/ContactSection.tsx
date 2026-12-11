'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { LuMail, LuMapPin, LuSend } from 'react-icons/lu';
import SectionHeader from '../ui/SectionHeader';

const contactInfo = [
  {
    icon: LuMail,
    label: 'Email',
    value: 'hungsg555@gmail.com',
    href: 'mailto:hungsg555@gmail.com',
  },
  {
    icon: LuMapPin,
    label: 'Location',
    value: 'United States',
  },
];

function ContactSection() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      toast.error('Contact form is not configured yet');
      setLoading(false);
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', accessKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit form');
      }
      toast.success('Your message has been sent');
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to submit form');
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id='contact' className='py-24 relative overflow-hidden'>
      <div
        className='absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 
rounded-full blur-3xl bg-primary/10'
      />
      <div className='w-[90%] max-w-6xl mx-auto relative z-10 space-y-16'>
        <SectionHeader
          title="Let's build"
          highlight='something great'
          badge='Contact'
          description='Have a role, project, or idea in mind? I’d be glad to hear from you.'
        />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          <form
            onSubmit={onSubmit}
            aria-busy={loading}
            className='p-6 rounded-2xl bg-surface border border-border
        space-y-5'
          >
            <h3 className='text-lg font-semibold text-text'>Send a message</h3>
            <div>
              <label htmlFor='contact-name' className='text-sm text-gray-400 block mb-1'>
                Name
              </label>
              <input
                id='contact-name'
                name='name'
                type='text'
                required
                autoComplete='name'
                placeholder='Your name'
                className='w-full px-4 py-2 rounded-lg 
                bg-background border border-border
                text-text outline-none
                focus:border-primary transition'
              />
            </div>

            <div>
              <label htmlFor='contact-email' className='text-sm text-gray-400 block mb-1'>
                Email
              </label>
              <input
                id='contact-email'
                name='email'
                type='email'
                required
                autoComplete='email'
                placeholder='you@example.com'
                className='w-full px-4 py-2 rounded-lg 
                bg-background border border-border
                text-text outline-none
                focus:border-primary transition'
              />
            </div>

            <div>
              <label
                htmlFor='contact-message'
                className='text-sm text-gray-400 block mb-1'
              >
                Message
              </label>

              <textarea
                id='contact-message'
                required
                name='message'
                rows={4}
                placeholder='Tell me a little about what you have in mind...'
                className='w-full px-4 py-2 rounded-lg
           bg-background border border-border
           text-text outline-none
           focus:border-primary transition resize-none'
              />
            </div>
            <button
              disabled={loading}
              type='submit'
              className='w-full py-3 rounded-full
            bg-primary text-gray-200 font-medium
            hover:opacity-90 transition
            flex items-center justify-center gap-2 cursor-pointer'
            >
              {loading ? (
                <>
                  <span
                    className='w-6 h-6 border-3 border-white/30 border-t-white
                rounded-full animate-spin'
                    aria-hidden='true'
                  />
                  Sending message...
                </>
              ) : (
                <>
                  Send Message
                  <LuSend className='w-4 h-4' />
                </>
              )}
            </button>
          </form>

          <div className='p-2'>
            <h3 className='text-3xl font-semibold mb-6'>Contact information</h3>
            <ul className='space-y-4'>
              {contactInfo.map((item) => {
                const details = (
                  <>
                    <span
                      className='w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center
                      justify-center group-hover:bg-primary/20 transition-colors'
                    >
                      <item.icon className='w-5 h-5 text-primary' aria-hidden='true' />
                    </span>
                    <span>
                      <span className='block text-gray-400 text-sm'>{item.label}</span>
                      <span className='font-medium'>{item.value}</span>
                    </span>
                  </>
                );

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className='group flex items-center gap-4 p-4 rounded-xl
                        hover:bg-surface transition-colors'
                      >
                        {details}
                      </a>
                    ) : (
                      <div className='flex items-center gap-4 p-4'>
                        {details}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
