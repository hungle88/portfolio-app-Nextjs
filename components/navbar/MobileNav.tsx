import Link from 'next/link';

interface MobileNavProps {
  navOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}
function MobileNav({ navOpen, onClose, links }: MobileNavProps) {
  return (
    <>
      <div
        onClick={onClose}
        aria-hidden='true'
        className={`fixed inset-0 z-40 lg:hidden bg-background/70
      backdrop-blur-sm transition-all duration-500 ${navOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      />
      <aside
        id='mobile-navigation'
        aria-label='Mobile navigation'
        aria-hidden={!navOpen}
        inert={!navOpen}
        className={`fixed top-0 right-0 z-50 h-full
        w-[80%] sm:w-[60%]
        lg:hidden
        bg-surface/95 backdrop-blur-md
        border-l border-border
        flex flex-col items-center justify-center
        space-y-2 px-6 transition-all duration-500 ${navOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <nav>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className='block w-full text-center
                        py-4 px-6 rounded-lg
                        text-lg font-medium
                        text-text
                        border border-transparent
                        transition-all duration-300
                        hover:bg-primary/10
                        hover:text-primary
                        hover:border-border'
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default MobileNav;
