import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import TerminalOverlay from "../components/TerminalOverlay";
import UserProgram from "../components/UserProgram";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden">
      <section className="relative z-10 py-24 flex-grow">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative">
            {/* Corner decoration */}
            <div className="absolute -top-10 left-0 w-40 h-40 border-l-2 border-t-2 border-primary/30" />

            {/* Left Side */}
            <div className="lg:col-span-7 space-y-8 relative">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <div className="transform transition-transform duration-500 hover:translate-x-2">
                  <span className="text-foreground drop-shadow-[0_2px_8px_rgba(255,215,0,0.1)]">Transform</span>
                </div>
                <div className="transform transition-transform duration-500 hover:translate-x-2" style={{ transitionDelay: '50ms' }}>
                  <span className="text-primary drop-shadow-[0_4px_16px_rgba(255,215,0,0.3)]">Your Body</span>
                </div>
                <div className="pt-2 transform transition-transform duration-500 hover:translate-x-2" style={{ transitionDelay: '100ms' }}>
                  <span className="text-foreground drop-shadow-[0_2px_8px_rgba(255,215,0,0.1)]">With Advanced</span>
                </div>
                <div className="pt-2 transform transition-transform duration-500 hover:translate-x-2" style={{ transitionDelay: '150ms' }}>
                  <span className="text-foreground drop-shadow-[0_2px_8px_rgba(255,215,0,0.1)]">AI</span>
                  <span className="text-primary drop-shadow-[0_4px_16px_rgba(255,215,0,0.3)]"> Technology</span>
                </div>
              </h1>

              {/* Separator Line */}
              <div
                className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary 
              opacity-50"
              ></div>

              <p className="text-xl text-muted-foreground w-2/3">
                Talk to our AI assisstant and get personalized diet plans and
                workout routines designed just for you
              </p>

              {/* 3D Stats Cards */}
              <div className="flex items-center gap-6 sm:gap-10 py-6 font-mono">
                <div className="group flex flex-col items-center px-5 py-4 rounded-xl bg-card/60 backdrop-blur-md border border-border 
                  shadow-[0_8px_30px_rgba(255,215,0,0.08)] 
                  hover:shadow-[0_12px_40px_rgba(255,215,0,0.2)] 
                  hover:-translate-y-1.5 
                  transition-all duration-300 
                  hover:border-primary/40"
                  style={{ perspective: '600px' }}
                >
                  <div className="text-2xl text-primary font-bold group-hover:scale-110 transition-transform duration-300">500+</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    ACTIVE USERS
                  </div>
                </div>
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                <div className="group flex flex-col items-center px-5 py-4 rounded-xl bg-card/60 backdrop-blur-md border border-border 
                  shadow-[0_8px_30px_rgba(255,215,0,0.08)] 
                  hover:shadow-[0_12px_40px_rgba(255,215,0,0.2)] 
                  hover:-translate-y-1.5 
                  transition-all duration-300 
                  hover:border-primary/40"
                  style={{ perspective: '600px' }}
                >
                  <div className="text-2xl text-primary font-bold group-hover:scale-110 transition-transform duration-300">3min</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    GENERATION
                  </div>
                </div>
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                <div className="group flex flex-col items-center px-5 py-4 rounded-xl bg-card/60 backdrop-blur-md border border-border 
                  shadow-[0_8px_30px_rgba(255,215,0,0.08)] 
                  hover:shadow-[0_12px_40px_rgba(255,215,0,0.2)] 
                  hover:-translate-y-1.5 
                  transition-all duration-300 
                  hover:border-primary/40"
                  style={{ perspective: '600px' }}
                >
                  <div className="text-2xl text-primary font-bold group-hover:scale-110 transition-transform duration-300">100%</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    PERSONALIZED
                  </div>
                </div>
              </div>

              {/* 3D CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  size="lg"
                  asChild
                  className="overflow-hidden bg-primary text-primary-foreground px-8 py-6 text-lg font-medium 
                    shadow-[0_6px_20px_rgba(255,215,0,0.3),0_2px_4px_rgba(0,0,0,0.3)] 
                    hover:shadow-[0_10px_30px_rgba(255,215,0,0.5),0_4px_8px_rgba(0,0,0,0.3)] 
                    hover:-translate-y-1 
                    active:translate-y-0.5 active:shadow-[0_2px_8px_rgba(255,215,0,0.2)] 
                    transition-all duration-200"
                >
                  <Link
                    href={"/generate-program"}
                    className="flex items-center font-mono text-black"
                  >
                    Build Your Program
                    <ArrowRightIcon className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Side — 3D Perspective Container */}
            <div className="lg:col-span-5 relative" style={{ perspective: '1200px' }}>
              {/* Corner decorations */}
              <div className="absolute -inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
              </div>

              {/* Floating glow orb behind image */}
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-primary/8 rounded-full blur-2xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

              {/* Image Container with 3D tilt */}
              <div className="relative aspect-square max-w-lg mx-auto group">
                <div className="relative overflow-hidden rounded-lg bg-cyber-black 
                  shadow-[0_20px_60px_rgba(255,215,0,0.1),0_8px_24px_rgba(0,0,0,0.4)] 
                  group-hover:shadow-[0_30px_80px_rgba(255,215,0,0.2),0_12px_32px_rgba(0,0,0,0.5)] 
                  transition-all duration-500 ease-out
                  group-hover:[transform:rotateY(-3deg)_rotateX(2deg)_scale(1.02)]
                  border border-primary/10 group-hover:border-primary/25"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img src="/hero-ai3.png" alt="AI Fitness Coach" className="size-full object-cover object-center" />

                   <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_calc(50%-1px),var(--cyber-glow-primary)_50%,transparent_calc(50%+1px),transparent_100%)] bg-[length:100%_8px] animate-scanline pointer-events-none" />

                  {/* Decorations */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/3 left-1/3 w-1/3 h-1/3 border border-primary/40 rounded-full animate-slow-spin" />
                    
                    <div className="absolute top-1/2 left-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-1/2 right-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-0 left-1/2 h-1/4 w-px bg-primary/50" />
                    <div className="absolute bottom-0 left-1/2 h-1/4 w-px bg-primary/50" />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                  {/* 3D floating terminal overlay */}
                  <div style={{ transform: 'translateZ(40px)' }}>
                    <TerminalOverlay />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <UserProgram />
    </div>
  );
};

export default HomePage;
