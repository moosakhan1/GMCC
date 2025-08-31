import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Crown, Star } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-hidden">
      {/* Professional background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.2),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.15),transparent_70%)]"></div>
        <div className="absolute top-10 left-10 w-32 h-32 premium-glass rounded-full animate-float elegant-shadow">
          <div className="w-full h-full bg-gradient-to-br from-emerald-400/30 to-amber-400/20 rounded-full animate-premium-glow"></div>
        </div>
        <div className="absolute bottom-20 right-20 w-24 h-24 premium-glass rotate-45 animate-float delay-1000 elegant-shadow">
          <div className="w-full h-full luxury-gradient opacity-40"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div className="space-y-6 premium-card">
            <div className="flex items-center space-x-3">
              <Crown className="w-8 h-8 text-amber-300 animate-pulse" />
              <h3 className="font-serif font-bold text-2xl luxury-gradient-text calligraphy-text">About GMCC</h3>
            </div>
            <p className="text-base text-white/90 text-pretty leading-relaxed elegant-text">
              Ghousia Muslim Community Center has been established to promote the teachings of Ahle Sunnah under the
              spiritual guidance of Qudwatul Aulia.
            </p>
            <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow">
              <p className="text-sm text-white/80 elegant-text">
                Copyright © 2025 Ghousia Muslim Community Centre (GMCC). All rights reserved.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 premium-card">
            <div className="flex items-center space-x-3">
              <Star className="w-8 h-8 text-emerald-300 animate-pulse" />
              <h3 className="font-serif font-bold text-2xl luxury-gradient-text calligraphy-text">Quick Links</h3>
            </div>
            <nav className="flex flex-col space-y-4">
              {["HOME", "ABOUT", "COURSES", "PROGRAMS", "DONATIONS", "CONTACT"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-base hover:text-emerald-300 transition-all duration-300 hover:translate-x-2 elegant-text font-medium"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 premium-card">
            <div className="flex items-center space-x-3">
              <Phone className="w-8 h-8 text-amber-300 animate-pulse" />
              <h3 className="font-serif font-bold text-2xl luxury-gradient-text calligraphy-text">Contact Info</h3>
            </div>
            <div className="space-y-4">
              <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 text-base">
                  <Phone className="w-5 h-5 text-emerald-300" />
                  <span className="elegant-text font-medium">905-581-8185</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 text-base">
                  <Phone className="w-5 h-5 text-emerald-300" />
                  <span className="elegant-text font-medium">647-780-7743</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 text-base">
                  <Mail className="w-5 h-5 text-amber-300" />
                  <span className="elegant-text font-medium">ghousiamcc@gmail.com</span>
                </div>
              </div>
              <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-3 text-base">
                  <MapPin className="w-5 h-5 text-emerald-300 mt-0.5" />
                  <span className="elegant-text font-medium">
                    569 Kaiser Dr, Mississauga
                    <br />
                    ON, L5W 1V8
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-6 premium-card">
            <div className="flex items-center space-x-3">
              <Star className="w-8 h-8 text-amber-300 animate-pulse" />
              <h3 className="font-serif font-bold text-2xl luxury-gradient-text calligraphy-text">Follow Us</h3>
            </div>
            <div className="flex gap-4">
              {[
                { icon: Facebook, color: "hover:bg-blue-600" },
                { icon: Instagram, color: "hover:bg-pink-600" },
                { icon: Twitter, color: "hover:bg-blue-400" },
                { icon: Youtube, color: "hover:bg-red-600" },
              ].map(({ icon: Icon, color }, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-14 h-14 premium-glass rounded-xl flex items-center justify-center ${color} hover:text-white transition-all duration-300 hover:scale-110 elegant-shadow border border-white/20`}
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
            <div className="premium-glass rounded-xl p-4 border border-white/20 elegant-shadow">
              <p className="text-base text-white/90 elegant-text">
                Stay connected with our community and get updates on our programs and events.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-16 pt-12 text-center">
          <div className="premium-glass rounded-2xl p-8 max-w-4xl mx-auto border border-white/20 elegant-shadow">
            <p className="text-lg text-white/95 elegant-text font-medium">
              Under its banner,{" "}
              <em className="luxury-gradient-text calligraphy-text text-xl">
                Jame Syedna Ali (AS) will Insha'Allah open soon in the heart of Mississauga.
              </em>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
