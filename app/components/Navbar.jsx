import { content, design } from "../content";

export default function Navbar() {
  const colors = design.colors || {};
  
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-xl" 
            style={{borderColor: colors.primary + '20', background: colors.background + 'CC'}}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl animate-glow"
               style={{background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`}}>
          </div>
          <span className="text-lg font-bold tracking-tight">
            {content.brand_name}
          </span>
        </div>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a href="#features" className="transition hover:opacity-70">Features</a>
          <a href="#about" className="transition hover:opacity-70">About</a>
          <a href="#pricing" className="transition hover:opacity-70">Pricing</a>
        </nav>
        <a
          href="#cta"
          className="rounded-2xl px-6 py-2 text-sm font-semibold transition hover:scale-105"
          style={{background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, 
                   color: '#fff'}}
        >
          {content.primary_cta}
        </a>
      </div>
    </header>
  );
}
