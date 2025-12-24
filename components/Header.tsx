"use client";

import { Button } from "@/components/ui/button";
import { Zap, Wallet, Menu } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-sidebar-border bg-sidebar/80 backdrop-blur-md">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Zap className="h-5 w-5 fill-current" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-foreground">AXIOM PULSE</span>
                </div>

                <nav className="hidden md:flex items-center gap-6">
                    <a href="#" className="text-sm font-medium text-foreground transition-colors hover:text-primary">Discovery</a>
                    <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Trending</a>
                    <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">New Pairs</a>
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="outline" className="hidden sm:flex border-sidebar-border bg-transparent hover:bg-sidebar-accent text-foreground">
                        <Wallet className="mr-2 h-4 w-4" />
                        Connect Wallet
                    </Button>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
}
