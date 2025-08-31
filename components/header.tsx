"use client"

import { useState, useEffect } from "react"
import { Button } from "../components/ui/button"
import { Menu, X, Phone, Mail, MapPin, Clock, Crown, Star } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <div className="relative bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border-b border-emerald-500/30 py-4 hidden md:block overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 left-10 w-16 h-16 premium-glass rounded-full animate-float elegant-shadow">
            <div className="w-full h-full bg-gradient-to-br from-emerald-400/30 to-amber-400/20 rounded-full animate-premium-glow"></div>
          </div>
          <div className="absolute top-1 right-20 w-12 h-12 premium-glass rotate-45 animate-float delay-1000 elegant-shadow">
            <div className="w-full h-full luxury-gradient opacity-40"></div>
          </div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-8">
              <div className="premium-glass rounded-xl px-4 py-2 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-2 text-emerald-300 hover:text-emerald-200 transition-colors">
                  <Phone className="w-4 h-4 animate-pulse" />
                  <span className="font-semibold elegant-text">905-581-8185</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl px-4 py-2 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-2 text-emerald-300 hover:text-emerald-200 transition-colors">
                  <Phone className="w-4 h-4 animate-pulse delay-200" />
                  <span className="font-semibold elegant-text">647-780-7743</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl px-4 py-2 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-2 text-amber-300 hover:text-amber-200 transition-colors">
                  <Mail className="w-4 h-4 animate-pulse delay-400" />
                  <span className="font-semibold elegant-text">ghousiamcc@gmail.com</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl px-4 py-2 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-2 text-white/90">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  <span className="elegant-text font-medium">569 Kaiser Dr, Mississauga, ON. L5W 1V8</span>
                </div>
              </div>
            </div>
            <div className="premium-glass rounded-xl px-6 py-2 border border-amber-400/30 elegant-shadow animate-premium-glow">
              <div className="flex items-center space-x-3 text-amber-300 font-bold">
                <Clock className="w-5 h-5 animate-pulse" />
                <span className="calligraphy-text text-base">Classes Starting August 16, 2025</span>
                <Star className="w-4 h-4 animate-pulse delay-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <header
        className={`relative bg-gradient-to-r from-slate-900/98 via-emerald-950/98 to-slate-900/98 backdrop-blur-xl text-white sticky top-0 z-50 transition-all duration-500 overflow-hidden ${
          isScrolled ? "shadow-2xl border-b border-emerald-500/30 py-3" : "shadow-xl py-4"
        }`}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.15),transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.1),transparent_70%)]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="w-20 h-20 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow-lg transition-all duration-300 group-hover:scale-105 border border-white/20">
                  <img src="/images/gmcc-logo.png" alt="GMCC Logo" className="w-12 h-12 object-contain" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full animate-premium-glow elegant-shadow"></div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-amber-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <h1 className="font-serif font-bold text-4xl luxury-gradient-text tracking-tight calligraphy-text text-shadow">
                  GMCC
                </h1>
                <p className="text-sm text-white/90 font-semibold tracking-wide elegant-text">
                  Ghousia Muslim Community Centre
                </p>
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-10">
              {["Home", "About", "Services", "Programs", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative font-bold text-white hover:text-emerald-300 transition-all duration-300 group py-3 px-4 elegant-text text-lg"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-1 luxury-gradient transition-all duration-300 group-hover:w-full rounded-full elegant-shadow"></span>
                  <span className="absolute inset-0 premium-glass rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 border border-white/10"></span>
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-white transition-all duration-300 bg-transparent font-bold px-8 py-3 elegant-shadow hover:scale-105 rounded-xl calligraphy-text text-lg"
              >
                <Crown className="w-5 h-5 mr-2 animate-pulse" />
                Register Now
              </Button>
              <Button
                size="lg"
                className="luxury-gradient hover:scale-105 elegant-shadow-lg transition-all duration-300 font-bold px-8 py-3 text-white rounded-xl calligraphy-text text-lg border border-white/20"
              >
                <Star className="w-5 h-5 mr-2 animate-pulse" />
                Donate Now
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-emerald-600/20 transition-all duration-300 rounded-xl premium-glass border border-white/20 w-12 h-12"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {isMenuOpen && (
            <nav className="lg:hidden mt-8 pb-8 border-t border-white/20 animate-in slide-in-from-top-4 duration-500">
              <div className="flex flex-col space-y-6 pt-8">
                {["Home", "About", "Services", "Programs", "Contact"].map((item, index) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="font-bold text-white hover:text-emerald-300 transition-all duration-300 py-4 px-6 rounded-xl hover:bg-emerald-600/10 animate-in slide-in-from-left-4 premium-glass border border-white/10 elegant-text text-lg"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <div className="flex flex-col space-y-4 pt-6 border-t border-white/20">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-white bg-transparent font-bold py-4 rounded-xl calligraphy-text"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Register Now
                  </Button>
                  <Button
                    size="lg"
                    className="luxury-gradient font-bold py-4 text-white rounded-xl calligraphy-text border border-white/20"
                  >
                    <Star className="w-5 h-5 mr-2" />
                    Donate Now
                  </Button>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}
