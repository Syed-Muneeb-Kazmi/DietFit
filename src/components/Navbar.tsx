"use client"

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { DumbbellIcon, HomeIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
    const {isSignedIn} = useUser()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-border py-3"> 
        
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 flex items-center justify-between">
            
                <Link href="/" className="flex items-center gap-3 overflow-visible">
                    <img src="/logo.svg" alt="DietFit Logo" className="w-10 h-10 object-contain scale-200 origin-left" />
                    <span className="text-2xl font-bold font-mono px-5.5">
                        Diet<span  className="text-primary">Fit</span> 
                    </span>
                </Link>

                <nav className="flex items-center gap-5">
                    {isSignedIn ? (
                        <>
                            <Link
                                href="/"
                                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
                                >
                                    <HomeIcon size={16} />
                                    <span>Home</span>
                            </Link>

                            <Link
                                href="/generate-program"
                                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
                                >
                                <DumbbellIcon size={16} />
                                <span>Generate</span>
                            </Link>

                            <Link
                                href="/profile"
                                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
                                >
                                <UserIcon size={16} />
                                <span>Profile</span>
                            </Link>

                            <Button
                                asChild
                                variant="outline"
                                className="ml-2 border-primary/50 text-primary hover:text-white hover:bg-primary/10"
                            >
                                <Link href="/generate-program">Get Started</Link>
                            </Button>    
                            <UserButton />
                        </>
                    ) : (
                        <>
                            <SignInButton>
                                <Button variant={"outline"}
                                    className=""
                                >
                                    Sign In
                                </Button>
                            </SignInButton>

                            <SignUpButton>
                                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                                    Sign Up
                                </Button>
                            </SignUpButton>
                        </>
                    )}
                </nav>
            
        </div>
    </header>
  )
}

export default Navbar
