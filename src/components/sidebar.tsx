// src/components/sidebar.tsx
"use client";

import { CompassIcon } from "@/components/icons";
import { ThemeToggleButton } from "@/components/theme-toggle-button";
import { cn } from "@/lib/utils";
import { BookText, Bot, Github, LifeBuoy } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="h-screen w-72 bg-card border-r flex-col p-6 justify-between hidden md:flex">
      <div>
        <div className="flex items-center gap-3 mb-10">
          <CompassIcon className="w-10 h-10 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">
            CareerCompass
          </h1>
        </div>
        <p className="text-muted-foreground">
          Discover your future. Let our AI guide you to the perfect career or educational path.
        </p>
      </div>

      <div className="space-y-2">
         <a href="#" className={cn("flex items-center gap-3 p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors")}>
           <Bot /> AI Features
        </a>
         <a href="#" className={cn("flex items-center gap-3 p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors")}>
           <BookText /> Documentation
        </a>
         <a href="https://github.com/FirebaseExtended/studio-next-starter" target="_blank" rel="noopener noreferrer" className={cn("flex items-center gap-3 p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors")}>
           <Github /> View on GitHub
        </a>
        <div className="border-t my-2"></div>
        <ThemeToggleButton />
      </div>
    </aside>
  );
}
