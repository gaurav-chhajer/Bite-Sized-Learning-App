
import { Link, useLocation } from 'react-router-dom';
import clsx from 'classnames';

const links = [
  { href: '/feed', label: 'Feed' },
  { href: '/stack/stack-python', label: 'Stacks' },
  { href: '/ai', label: 'AI Desk' },
  { href: '/creator', label: 'Creator Studio' }
];

const NavBar = () => {
  const { pathname } = useLocation();
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur border-b border-white/5 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="font-black tracking-wide text-neonGreen">Spark</Link>
        <nav className="flex gap-4 text-xs uppercase tracking-wide">
          {links.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className={clsx('transition-colors', {
                'text-neonPurple': pathname.startsWith(link.href),
                'text-white/70 hover:text-white': !pathname.startsWith(link.href)
              })}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
