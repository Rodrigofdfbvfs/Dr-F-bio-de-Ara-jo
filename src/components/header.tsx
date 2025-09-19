"use client";

import Link from "next/link";
import { Menu, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NavLinks = ({ className }: { className?: string }) => (
  <>
    <a href="#about" className={cn("font-sans transition-colors hover:text-primary", className)}>
      Sobre
    </a>
    <a href="#benefits" className={cn("font-sans transition-colors hover:text-primary", className)}>
      Benefícios
    </a>
    <a href="#faq" className={cn("font-sans transition-colors hover:text-primary", className)}>
      FAQ
    </a>
  </>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">MindBalance Neuro</span>
          </Link>
        </div>

        <div className="hidden flex-1 items-center justify-start space-x-6 md:flex">
          <nav className="flex items-center space-x-6 text-sm font-medium">
             <NavLinks />
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <a href="#contact">
            <Button className="hidden sm:inline-flex font-sans font-semibold">Entrar em contato</Button>
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 pt-6">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">MindBalance Neuro</span>
                </Link>
                <nav className="grid gap-4 text-lg">
                    <SheetClose asChild><NavLinks className="font-semibold" /></SheetClose>
                </nav>
                 <a href="#contact">
                    <SheetClose asChild>
                        <Button className="w-full font-sans font-semibold">Entrar em contato</Button>
                    </SheetClose>
                 </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
