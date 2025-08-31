"use client";

import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import {
  ArrowDown,
  Users,
  BookOpen,
  Sparkles,
  Award,
  Calendar,
  Phone,
  Star,
  Heart,
  Globe,
  Crown,
  Zap,
  Shield,
} from "lucide-react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 luxury-gradient">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-transparent to-amber-900/20"></div>
        <div className="absolute inset-0 opacity-60">
          <div className="absolute inset-0 islamic-luxury-pattern"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.2),transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.15),transparent_80%)]"></div>
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(16,185,129,0.1),transparent_120deg,rgba(245,158,11,0.08),transparent_240deg,rgba(16,185,129,0.1))]"></div>
        </div>

        <div className="absolute inset-0 opacity-70">
          <img
            src="/images/professional-hero-bg.png"
            alt="Beautiful Islamic Mosque Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 luxury-gradient opacity-85 backdrop-blur-[1px]"></div>
        </div>

        <div className="absolute top-20 left-10 w-40 h-40 premium-glass rounded-full animate-liquid-morph elegant-shadow-lg">
          <div className="w-full h-full bg-gradient-to-br from-emerald-400/40 to-amber-400/30 rounded-full animate-premium-glow"></div>
          <div className="absolute inset-4 bg-gradient-to-br from-white/20 to-transparent rounded-full animate-pulse"></div>
        </div>

        <div className="absolute top-40 right-20 w-36 h-36 premium-glass rotate-45 animate-liquid-morph delay-500 elegant-shadow">
          <div className="w-full h-full luxury-gradient-text animate-shimmer opacity-60"></div>
          <div className="absolute inset-3 bg-gradient-to-br from-teal-400/30 to-emerald-500/30 animate-pulse delay-300"></div>
        </div>

        <div className="absolute bottom-40 left-20 w-32 h-32 premium-glass rounded-full animate-float elegant-shadow delay-1000">
          <div className="w-full h-full bg-gradient-to-br from-emerald-300/40 to-amber-300/30 rounded-full animate-premium-glow delay-700"></div>
          <Crown className="absolute inset-0 m-auto w-12 h-12 text-amber-300 animate-pulse" />
        </div>

        <div className="absolute top-60 left-1/3 w-24 h-24 premium-glass rounded-full animate-particles delay-500 elegant-shadow">
          <div className="w-full h-full bg-gradient-to-br from-teal-300/40 to-emerald-400/30 rounded-full animate-premium-glow"></div>
          <Zap className="absolute inset-0 m-auto w-8 h-8 text-emerald-300 animate-pulse delay-200" />
        </div>

        <div className="absolute bottom-60 right-1/3 w-20 h-20 premium-glass rotate-12 animate-particles delay-700 elegant-shadow">
          <div className="w-full h-full bg-gradient-to-br from-emerald-400/40 to-amber-300/30 animate-shimmer"></div>
          <Shield className="absolute inset-0 m-auto w-6 h-6 text-amber-300 animate-pulse delay-400" />
        </div>

        <div className="absolute top-32 right-32 animate-particles">
          <svg
            className="w-48 h-48 text-white/30 drop-shadow-2xl elegant-shadow-lg"
            viewBox="0 0 100 100"
          >
            <path
              d="M50,5 L65,35 L95,35 L73,55 L85,85 L50,65 L15,85 L27,55 L5,35 L35,35 Z"
              fill="currentColor"
            />
            <circle
              cx="50"
              cy="50"
              r="10"
              fill="rgba(245,158,11,0.5)"
              className="animate-premium-glow"
            />
            <circle
              cx="50"
              cy="50"
              r="6"
              fill="rgba(16,185,129,0.6)"
              className="animate-pulse delay-300"
            />
          </svg>
        </div>

        <div className="absolute bottom-32 left-32 animate-float delay-1200">
          <svg
            className="w-36 h-36 text-white/25 drop-shadow-xl elegant-shadow-lg"
            viewBox="0 0 100 100"
          >
            <path
              d="M50,10 L60,40 L90,40 L68,58 L78,88 L50,70 L22,88 L32,58 L10,40 L40,40 Z"
              fill="currentColor"
            />
            <circle
              cx="50"
              cy="50"
              r="8"
              fill="rgba(245,158,11,0.4)"
              className="animate-premium-glow delay-200"
            />
            <circle
              cx="50"
              cy="50"
              r="4"
              fill="rgba(5,150,105,0.5)"
              className="animate-pulse delay-500"
            />
          </svg>
        </div>

        <div className="absolute top-1/4 right-1/4 w-8 h-8 bg-gradient-to-br from-emerald-400 to-amber-400 rounded-full animate-particles opacity-80 elegant-shadow"></div>
        <div className="absolute bottom-1/4 left-1/4 w-6 h-6 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full animate-particles opacity-70 delay-1000 elegant-shadow"></div>
        <div className="absolute top-1/3 left-1/2 w-4 h-4 bg-gradient-to-br from-emerald-300 to-amber-400 rounded-full animate-particles opacity-60 delay-1500 elegant-shadow"></div>
        <div className="absolute top-2/3 right-1/3 w-5 h-5 bg-gradient-to-br from-amber-300 to-emerald-400 rounded-full animate-particles opacity-75 delay-800 elegant-shadow"></div>
      </div>

      <div
        className={`relative z-10 text-center text-primary-foreground px-4 max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? "animate-text-reveal" : "opacity-0"
        }`}
      >
        <div className="inline-flex mt-5 items-center space-x-6 premium-glass rounded-full px-16 py-8 mb-20 border border-white/50 elegant-shadow-lg hover:scale-105 transition-all duration-500 animate-scale-in delay-200 premium-card">
          <Sparkles className="w-10 h-10 text-amber-300 animate-pulse" />
          <span className="text-2xl font-bold luxury-gradient-text text-shadow-soft calligraphy-text">
            Welcome to Our Sacred Community
          </span>
          <div className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full animate-premium-glow elegant-shadow"></div>
        </div>

        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold luxury-gradient-text text-shadow calligraphy-text mb-6">
            Ghousia Muslim Community Centre
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-white/90 text-shadow-soft calligraphy-text">
            Jame Syedna ALI (A.S)
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-12 mb-24 animate-slide-in-right delay-500">
          <div className="premium-card premium-glass rounded-3xl px-12 py-10 border border-white/50 elegant-shadow-lg">
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow luxury-button">
                <Users className="w-12 h-12 text-white" />
              </div>
              <div className="text-left">
                <div className="text-5xl font-bold text-white text-shadow calligraphy-text">
                  500+
                </div>
                <div className="text-2xl text-white/90 font-medium elegant-text">
                  Students
                </div>
              </div>
            </div>
          </div>
          <div className="premium-card premium-glass rounded-3xl px-12 py-10 border border-white/50 elegant-shadow-lg delay-100">
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow luxury-button">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
              <div className="text-left">
                <div className="text-5xl font-bold text-white text-shadow calligraphy-text">
                  15+
                </div>
                <div className="text-2xl text-white/90 font-medium elegant-text">
                  Courses
                </div>
              </div>
            </div>
          </div>
          <div className="premium-card premium-glass rounded-3xl px-12 py-10 border border-white/50 elegant-shadow-lg delay-200">
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow luxury-button">
                <Award className="w-12 h-12 text-white" />
              </div>
              <div className="text-left">
                <div className="text-5xl font-bold text-white text-shadow calligraphy-text">
                  Since
                </div>
                <div className="text-2xl text-white/90 font-medium elegant-text">
                  2020
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="premium-glass rounded-3xl p-16 mb-24 border border-white/50 elegant-shadow-lg max-w-6xl mx-auto premium-card animate-scale-in delay-700">
          <div className="flex items-center justify-center space-x-6 mb-10">
            <Star className="w-10 h-10 text-amber-300 animate-pulse" />
            <Heart className="w-10 h-10 text-emerald-300 animate-pulse delay-300" />
            <Globe className="w-10 h-10 text-amber-300 animate-pulse delay-500" />
            <Crown className="w-10 h-10 text-emerald-300 animate-pulse delay-700" />
          </div>
          <p className="text-2xl md:text-3xl text-white/95 text-pretty leading-relaxed mb-10 text-shadow-soft elegant-text">
            Established to promote the teachings of Ahle Sunnah under the
            spiritual guidance of
          </p>
          <div className="space-y-8">
            <div className="text-3xl md:text-4xl font-bold luxury-gradient-text text-shadow animate-shimmer calligraphy-text">
              Qudwatul Aulia Hazrat Al Syedna Tahir Alauddin Al Gillani Al
              Baghdadi (RA)
            </div>
            <p className="text-2xl text-white/90 text-shadow-soft elegant-text">
              and His beloved son
            </p>
            <div className="text-3xl md:text-4xl font-bold luxury-gradient-text text-shadow animate-shimmer delay-500 calligraphy-text">
              Hazrat Al Syed Abdul Qadir Jamaluddin Al Gillani Al Baghdadi (QS)
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 justify-center items-center mb-24 animate-fade-in-up delay-1000">
          <Button
            size="lg"
            className="text-2xl px-24 py-14 luxury-gradient hover:scale-110 text-white elegant-shadow-lg rounded-2xl font-bold transition-all duration-500 border border-white/40 luxury-button text-shadow calligraphy-text"
          >
            Explore Our Courses
            <ArrowDown className="ml-6 w-8 h-8 animate-bounce" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-2xl px-24 py-14 border-2 border-white/70 text-white hover:bg-white hover:text-emerald-900 premium-glass rounded-2xl font-bold hover:scale-110 transition-all duration-500 elegant-shadow-lg luxury-button text-shadow bg-transparent calligraphy-text"
          >
            Support Our Mission
            <Heart className="ml-6 w-8 h-8 animate-pulse" />
          </Button>
        </div>

        <div className="premium-glass relative top-[-3rem]  rounded-3xl p-16 max-w-6xl mx-auto border border-white/50 elegant-shadow-lg premium-card animate-slide-in-left delay-1200">
          <div className="flex items-center justify-center space-x-6 mb-10">
            <div className="w-20 h-20 luxury-gradient rounded-full flex items-center justify-center elegant-shadow luxury-button">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold luxury-gradient-text text-shadow calligraphy-text">
              Next Course Starting Soon
            </h3>
          </div>
          <p className="text-3xl text-white/95 mb-12 font-bold text-shadow-soft calligraphy-text">
            Tajweed ul Quran - Online Classes via Zoom
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-8 sm:space-y-0 sm:space-x-12">
            <div className="premium-glass text-white px-12 py-8 rounded-full text-2xl font-bold border border-emerald-400/70 elegant-shadow animate-premium-glow calligraphy-text">
              August 16, 2025
            </div>
            <div className="text-amber-300 text-4xl font-bold">•</div>
            <div className="text-white/95 text-2xl font-bold text-shadow-soft elegant-text">
              Free Registration
            </div>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-white premium-glass px-12 py-8 rounded-xl font-bold transition-all duration-500 hover:scale-110 luxury-button elegant-shadow bg-transparent calligraphy-text text-xl"
            >
              <Phone className="w-8 h-8 mr-4 animate-pulse" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
