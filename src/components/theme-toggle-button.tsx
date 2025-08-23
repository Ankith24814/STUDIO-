// src/components/theme-toggle-button.tsx
"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();

  return (
    <div className={cn("p-2 rounded-lg text-muted-foreground")}>
        <div className="flex items-center justify-between">
            <span className="font-semibold">Appearance</span>
            <div className="flex items-center bg-secondary rounded-full p-1">
            <Button
                variant={theme === 'light' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTheme("light")}
                className="rounded-full"
            >
                <Sun className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Set light theme</span>
            </Button>
            <Button
                variant={theme === 'dark' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTheme("dark")}
                className="rounded-full"
            >
                <Moon className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Set dark theme</span>
            </Button>
            </div>
        </div>
    </div>
  );
}
