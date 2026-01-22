"use client";

import * as React from "react";
import Image from "next/image";
import { Menu, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Inicio", href: "#", active: true },
    { label: "Serviços", href: "#" },
    { label: "Sobre", href: "#" },
    { label: "Contato", href: "#" },
    { label: "Politica de Privacidade", href: "#" },
  ];

  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#"
            aria-label="home"
            className="flex gap-2 whitespace-nowrap items-center"
          >
            <img
              src="/logo-marazul.png"
              alt="Marazul Promotora"
              width={180}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-2">
            <Button className="md:flex items-center hidden gap-2">
              <span>Fale Conosco</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:w-[400px] overflow-y-auto"
              >
                <div className="m-6 mt-14">
                  <div className="flex flex-col space-y-4">
                    {navItems.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.href}
                        className={`block px-4 py-3 text-lg font-medium border-b last:border-b-0 hover:text-primary transition-colors ${
                          item.active ? "text-primary" : "text-foreground"
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Desktop Secondary Navigation */}
        <nav className="hidden lg:block border-t border-border/40">
          <ul className="flex justify-center items-center -mx-2">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <a
                  href={item.href}
                  className={`block px-4 py-3 text-sm transition-colors ${
                    item.active
                      ? "border-b-2 border-primary font-semibold"
                      : "hover:bg-primary/20"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
