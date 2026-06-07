// components/Landing.tsx

"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart3, Cloud, LineChart, Menu, TreePine, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Component() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link className="flex items-center justify-center" href="#">
          <TreePine className="h-6 w-6" />
          <span style={{ color: 'green' }}className="ml-2 text-xl font-bold">EcoTrail</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Button className="hidden sm:flex" variant="ghost" asChild>
            <Link href="#features">Features</Link>
          </Button>
          <Button className="hidden sm:flex" variant="ghost" asChild>
            <Link href="#about">About</Link>
          </Button>
          <Button className="hidden sm:flex" variant="ghost" asChild>
            <Link href="#contact">Contact</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button
            className="sm:hidden"
            variant="ghost"
            size="icon"
            aria-label="Toggle Menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </nav>
      </header>
      {isMenuOpen && (
        <div className="sm:hidden">
          <nav className="flex flex-col items-center gap-4 p-4 bg-background">
            <Link href="#features" onClick={() => setIsMenuOpen(false)}>
              Features
            </Link>
            <Link href="#about" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/trucks.jpg')" }}
          ></div>
          <div className="absolute inset-0 bg-black bg-opacity-40"></div> {/* Dark overlay */}
          <div className="relative z-10 container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-gray-100 md:text-xl dark:text-gray-300">
                  Manage Your Coal Mine's Carbon Footprint
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-100 md:text-xl dark:text-gray-300">
                  EcoTrail helps you track, analyze, and reduce your coal mine's environmental impact with our powerful dashboard.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="#contact">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <BarChart3 className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-2">Real-time Monitoring</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Track your carbon emissions in real-time with our advanced sensors and analytics.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <LineChart className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-2">Predictive Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Use AI-powered predictions to optimize your operations and reduce emissions.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Cloud className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-2">Cloud-based Dashboard</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Access your data from anywhere with our secure, cloud-based dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Ready to Reduce Your Carbon Footprint?
                </h2>
                <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                  Get in touch with our team to learn how EcoTrail can help your coal mine become more sustainable.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <form className="flex flex-col gap-2">
                  <Input placeholder="Enter your email" type="email" />
                  <Button type="submit">Contact Sales</Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2023 EcoTrail. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
