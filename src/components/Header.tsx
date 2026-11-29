import { Link } from '@/components/RouterLink';
import { useState, useEffect, useRef, Fragment, type ReactNode } from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import {
  desktopBarAfter,
  desktopBarBefore,
  homeLink,
  navIcons,
  pathwayHub,
  pathwayLinks,
  resourceCategories,
  resourceHub,
  toolHub,
  toolLinks,
  type NavIconName,
  type NavLink,
} from '@/data/navigation';

function MenuIcon({ name }: { name: NavIconName }) {
  const Icon = navIcons[name];
  return <Icon size={16} className="text-muted-foreground" />;
}

function HubMenu({
  menuKey,
  hub,
  openLabel,
  open,
  linkClasses,
  focusRing,
  contentClassName,
  onEnter,
  onLeave,
  onOpenChange,
  children,
}: {
  menuKey: string;
  hub: NavLink;
  openLabel: string;
  open: boolean;
  linkClasses: string;
  focusRing: string;
  contentClassName: string;
  onEnter: (key: string) => void;
  onLeave: () => void;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative ${linkClasses} gap-1.5`}
      onMouseEnter={() => onEnter(menuKey)}
      onMouseLeave={onLeave}
    >
      <DropdownMenu modal={false} open={open} onOpenChange={onOpenChange}>
        <Link to={hub.href} className={`relative z-10 ${focusRing}`}>{hub.name}</Link>
        <span className="inline-block w-3 h-3" aria-hidden="true" />
        <DropdownMenuTrigger
          aria-label={openLabel}
          aria-expanded={open}
          onPointerDown={(event) => {
            if (event.pointerType !== 'touch') return;
            event.preventDefault();
            onOpenChange(true);
          }}
          className={`absolute inset-0 cursor-pointer border-none bg-transparent p-0 outline-none data-[state=open]:bg-transparent ${focusRing}`}
        >
          <ChevronDown size={12} className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 transition-transform duration-200 data-[state=open]:rotate-180" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          sideOffset={12}
          onMouseEnter={() => onEnter(menuKey)}
          onMouseLeave={onLeave}
          className={contentClassName}
        >
          {children}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

// transparent prop is no longer needed - nav automatically uses white text at top, dark when scrolled
interface HeaderProps {
  transparent?: boolean; // kept for backwards compatibility but not used
}

const Header = ({ transparent = false }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleDropdownEnter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(key);
  };
  const handleDropdownLeave = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 220);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if we should use white text (over dark hero backgrounds).
  // The mobile menu's open state is applied in MobileNav.astro so the button works before this island hydrates.
  const useWhiteText = !isScrolled;

  // Elegant navigation link styles - uppercase, letter-spaced, refined sizing
  // Larger tap targets via px-3 py-2, smooth color transitions, clear focus ring
  const baseLinkClasses =
    'inline-flex items-center whitespace-nowrap px-1.5 py-1 rounded-sm text-[15px] uppercase tracking-[0.1em] font-normal transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent';
  const linkClasses = useWhiteText
    ? `${baseLinkClasses} text-white hover:text-white/70 focus-visible:ring-white/60`
    : `${baseLinkClasses} text-foreground hover:text-foreground/60 focus-visible:ring-foreground/40`;
  const focusRing = useWhiteText
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:ring-white/60'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:ring-foreground/40';

  // Logo styles - slightly larger, still elegant
  const logoClasses = useWhiteText
    ? 'text-white hover:text-white/70 transition-colors whitespace-nowrap text-[15px] uppercase tracking-[0.14em] font-medium'
    : 'text-foreground hover:text-foreground/70 transition-colors whitespace-nowrap text-[15px] uppercase tracking-[0.14em] font-medium';

  const dotClasses = `${useWhiteText ? 'text-white/40' : 'text-foreground/25'} text-xs select-none`;

  return (
    <>
      <nav 
        className={`nav-simple fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-sm shadow-sm py-2' 
            : 'bg-transparent py-3'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center gap-x-1 xl:gap-x-3">
            <Link to={homeLink.href} className={`${logoClasses} px-3 py-2`} aria-label="StudentEB5 Home">StudentEB5</Link>
            <span className={dotClasses} aria-hidden="true">•</span>
            {desktopBarBefore.map((link) => (
              <Fragment key={link.href}>
                <Link to={link.href} className={linkClasses}>{link.name}</Link>
                <span className={dotClasses} aria-hidden="true">•</span>
              </Fragment>
            ))}

            <HubMenu
              menuKey="pathways"
              hub={pathwayHub}
              openLabel="Open Pathways menu"
              open={openDropdown === 'pathways'}
              linkClasses={linkClasses}
              focusRing={focusRing}
              contentClassName="bg-background border shadow-lg z-[100] min-w-[240px] p-2"
              onEnter={handleDropdownEnter}
              onLeave={handleDropdownLeave}
              onOpenChange={(next) => setOpenDropdown(next ? 'pathways' : null)}
            >
              {pathwayLinks.map((link) => (
                <DropdownMenuItem key={link.name} asChild className="py-2.5 px-3 cursor-pointer">
                  <Link to={link.href} className="w-full cursor-pointer flex items-center gap-2.5">
                    {link.icon ? <MenuIcon name={link.icon} /> : null}
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </HubMenu>

            <span className={dotClasses} aria-hidden="true">•</span>

            <HubMenu
              menuKey="resources"
              hub={resourceHub}
              openLabel="Open EB-5 Resources menu"
              open={openDropdown === 'resources'}
              linkClasses={linkClasses}
              focusRing={focusRing}
              contentClassName="bg-background border shadow-lg z-[100] min-w-[260px] p-2"
              onEnter={handleDropdownEnter}
              onLeave={handleDropdownLeave}
              onOpenChange={(next) => setOpenDropdown(next ? 'resources' : null)}
            >
              {resourceCategories.map((category) => (
                <div key={category.label} className="mb-1 last:mb-0">
                  <div className="px-3 pt-2 pb-1 text-[13px] font-medium text-muted-foreground uppercase tracking-wider">
                    {category.label}
                  </div>
                  {category.links.map((link) => (
                    <DropdownMenuItem key={link.name} asChild className="py-2.5 px-3 cursor-pointer">
                      <Link to={link.href} className="w-full cursor-pointer">{link.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              ))}
            </HubMenu>

            <span className={dotClasses} aria-hidden="true">•</span>

            <HubMenu
              menuKey="tools"
              hub={toolHub}
              openLabel="Open Tools menu"
              open={openDropdown === 'tools'}
              linkClasses={linkClasses}
              focusRing={focusRing}
              contentClassName="bg-background border shadow-lg z-[100] min-w-[240px] p-2 max-h-[70vh] overflow-y-auto"
              onEnter={handleDropdownEnter}
              onLeave={handleDropdownLeave}
              onOpenChange={(next) => setOpenDropdown(next ? 'tools' : null)}
            >
              {toolLinks.map((link) => (
                <DropdownMenuItem key={link.name} asChild className="py-2.5 px-3 cursor-pointer">
                  <Link to={link.href} className="w-full cursor-pointer flex items-center gap-2.5">
                    {link.icon ? <MenuIcon name={link.icon} /> : null}
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </HubMenu>

            {desktopBarAfter.map((link) => (
              <Fragment key={link.href}>
                <span className={dotClasses} aria-hidden="true">•</span>
                <Link to={link.href} className={linkClasses}>{link.name}</Link>
              </Fragment>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center justify-between">
            <Link to={homeLink.href} className={logoClasses} aria-label="StudentEB5 Home">StudentEB5</Link>
            <button
              type="button"
              className={`p-3 -mr-2 rounded-sm transition-colors ${useWhiteText ? 'text-white hover:text-white/70' : 'text-foreground hover:text-foreground/70'}`}
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>
      <ReadingProgressBar />
    </>
  );
};

export default Header;
