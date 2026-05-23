import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm">
      {/* Top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.svg" alt="DietFit Logo" className="w-10 h-10 object-contain scale-200 origin-left" />
              <span className="text-2xl font-bold font-mono px-5.5">
                Diet<span className="text-primary">Fit</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} DietFit - All rights reserved
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-2 text-sm">
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Terms</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Privacy</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Help</Link>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 px-3 py-2 border border-border rounded-md bg-background/50">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-mono">SYSTEM OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>    
  );
};

export default Footer
