import React, { useState } from 'react';
import {
  Menu, X, Shield, Heart, Car, Plane,
  CheckCircle2, Clock, HeadphonesIcon, FileText,
  ChevronDown, ChevronUp, Star, Phone, Mail,
  MapPin, Facebook, Twitter, Instagram, Linkedin
} from 'lucide-react';
import {
  AD_UNITS,
  DirectLinkOffer,
  IframeBannerAd,
  NativeBannerAd,
} from './components/Ads';

// --- Main App Component ---
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

      {/* Top Advertisement: Ad #10 (728x90 Leaderboard) */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <IframeBannerAd
          adKey={AD_UNITS.banner728x90.key}
          src={AD_UNITS.banner728x90.src}
          width={AD_UNITS.banner728x90.width}
          height={AD_UNITS.banner728x90.height}
          slotId="top-leaderboard"
        />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <a href="#" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-teal-400" />
              </div>
              <span className="font-bold text-2xl text-slate-900 tracking-tight">Bharat<span className="text-teal-600">Insure</span></span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Home</a>
              <a href="#health" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Health</a>
              <a href="#life" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Life</a>
              <a href="#motor" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Motor</a>
              <a href="#travel" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Travel</a>
              <a href="#about" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">About Us</a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => scrollToSection('calculator')}
                className="text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                Login / Sign Up
              </button>
              <button
                onClick={() => scrollToSection('calculator')}
                className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-teal-600 transition-colors shadow-lg shadow-slate-200 cursor-pointer"
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md">Home</a>
            <a href="#health" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md">Health</a>
            <a href="#life" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md">Life</a>
            <a href="#motor" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md">Motor</a>
            <a href="#travel" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md">Travel</a>
            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium"
              >
                Login / Sign Up
              </button>
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full bg-slate-900 text-white px-4 py-2 rounded-lg font-medium"
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">

            {/* Hero Content */}
            <div className="lg:col-span-6 text-center lg:text-left mb-12 lg:mb-0">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 font-medium text-sm mb-6 border border-teal-100">
                <CheckCircle2 className="w-4 h-4" />
                Trusted by 50 Lakh+ Indians
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                Protect What Matters.<br className="hidden lg:block"/> Live Without Worries.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Find the right insurance coverage for your health, family, vehicle and future. Explore affordable plans designed to protect what matters most in your life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <button
                  onClick={() => scrollToSection('categories')}
                  className="bg-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/30 cursor-pointer"
                >
                  Explore Insurance Plans
                </button>
                <button
                  onClick={() => scrollToSection('calculator')}
                  className="bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-xl font-semibold text-lg hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Get Your Free Quote
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-500 font-medium">
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-teal-500"/> Simple Plans</span>
                <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-teal-500"/> Transparent Pricing</span>
                <span className="flex items-center gap-1.5"><HeadphonesIcon className="w-4 h-4 text-teal-500"/> Hassle-Free Support</span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-auto lg:h-[600px]">
                <img
                  src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=1200"
                  alt="Indian Family"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 sm:bottom-8 sm:-left-12 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 max-w-[280px] animate-bounce-slow hidden sm:block">
                <div className="flex items-start gap-4">
                  <div className="bg-teal-100 p-2.5 rounded-full text-teal-600 shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Your Future, Protected</h4>
                    <p className="text-xs text-slate-500 font-medium">Insurance plans starting at <span className="text-teal-600 font-bold">₹299/month*</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Advertisement: Ad #2 (Native Banner) */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <NativeBannerAd />
      </div>

      {/* Insurance Categories */}
      <section id="categories" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Insurance Solutions for Every Stage of Life</h2>
            <p className="text-slate-600 text-lg">Comprehensive coverage options tailored for Indian households and businesses.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div id="health" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 group cursor-pointer scroll-mt-24">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Health Insurance</h3>
              <p className="text-slate-500 mb-4 text-sm min-h-[60px]">Protect yourself and your family against unexpected medical expenses.</p>
              <div className="mb-6">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Starting from</span>
                <div className="text-2xl font-bold text-slate-900">₹499<span className="text-sm font-medium text-slate-500">/month*</span></div>
              </div>
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full py-3 rounded-xl border border-slate-200 font-semibold text-slate-700 group-hover:border-teal-600 group-hover:text-teal-600 transition-colors cursor-pointer"
              >
                Explore Health Plans
              </button>
            </div>

            {/* Card 2 */}
            <div id="life" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 group cursor-pointer scroll-mt-24">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Life Insurance</h3>
              <p className="text-slate-500 mb-4 text-sm min-h-[60px]">Secure your family's financial future with reliable life protection.</p>
              <div className="mb-6">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Starting from</span>
                <div className="text-2xl font-bold text-slate-900">₹599<span className="text-sm font-medium text-slate-500">/month*</span></div>
              </div>
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full py-3 rounded-xl border border-slate-200 font-semibold text-slate-700 group-hover:border-teal-600 group-hover:text-teal-600 transition-colors cursor-pointer"
              >
                Explore Life Plans
              </button>
            </div>

            {/* Card 3 */}
            <div id="motor" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 group cursor-pointer scroll-mt-24">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Car className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Motor Insurance</h3>
              <p className="text-slate-500 mb-4 text-sm min-h-[60px]">Protect your vehicle with comprehensive insurance coverage.</p>
              <div className="mb-6">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Starting from</span>
                <div className="text-2xl font-bold text-slate-900">₹2,499<span className="text-sm font-medium text-slate-500">/year*</span></div>
              </div>
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full py-3 rounded-xl border border-slate-200 font-semibold text-slate-700 group-hover:border-teal-600 group-hover:text-teal-600 transition-colors cursor-pointer"
              >
                Explore Motor Plans
              </button>
            </div>

            {/* Card 4 */}
            <div id="travel" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 group cursor-pointer scroll-mt-24">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Plane className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Travel Insurance</h3>
              <p className="text-slate-500 mb-4 text-sm min-h-[60px]">Travel confidently with protection against unexpected emergencies.</p>
              <div className="mb-6">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Starting from</span>
                <div className="text-2xl font-bold text-slate-900">₹199<span className="text-sm font-medium text-slate-500">/trip*</span></div>
              </div>
              <button
                onClick={() => scrollToSection('calculator')}
                className="w-full py-3 rounded-xl border border-slate-200 font-semibold text-slate-700 group-hover:border-teal-600 group-hover:text-teal-600 transition-colors cursor-pointer"
              >
                Explore Travel Plans
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8">
            *Disclaimer: All prices shown are illustrative starting prices. Actual premiums depend on age, coverage, vehicle details, policy terms and eligibility.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-16 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Insurance Made Simple, Transparent & Reliable</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-4">
              <div className="bg-slate-50 p-4 rounded-full mb-4">
                <Clock className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Easy Online Process</h4>
              <p className="text-sm text-slate-500">Get insurance quickly without complicated paperwork.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="bg-slate-50 p-4 rounded-full mb-4">
                <FileText className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Transparent Pricing</h4>
              <p className="text-sm text-slate-500">Clearly understand your coverage and upfront costs.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="bg-slate-50 p-4 rounded-full mb-4">
                <HeadphonesIcon className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Reliable Support</h4>
              <p className="text-sm text-slate-500">24/7 dedicated assistance whenever you need it.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="bg-slate-50 p-4 rounded-full mb-4">
                <Shield className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Flexible Coverage</h4>
              <p className="text-sm text-slate-500">Find customizable plans according to your exact needs.</p>
            </div>
          </div>

          {/* Ad #6 (468x60 Banner) & Ad #4 (Direct Link Sponsored Offer) */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col items-center gap-6">
            <IframeBannerAd
              adKey={AD_UNITS.banner468x60.key}
              src={AD_UNITS.banner468x60.src}
              width={AD_UNITS.banner468x60.width}
              height={AD_UNITS.banner468x60.height}
              slotId="mid-468x60"
            />
            <div className="w-full max-w-3xl">
              <DirectLinkOffer />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plans & Sidebar Ad */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Main Content (70%) */}
            <div className="w-full lg:w-[70%]">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Popular Insurance Plans</h2>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Basic Plan */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Basic Plan</h3>
                  <p className="text-slate-500 text-sm mb-4">Essential protection</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-slate-900">₹299</span>
                    <span className="text-slate-500 text-sm">/month*</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Essential coverage
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Basic customer support
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Online policy access
                    </li>
                  </ul>
                  <button
                    onClick={() => scrollToSection('calculator')}
                    className="w-full py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    View Plan
                  </button>
                </div>

                {/* Standard Plan (Highlighted) */}
                <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col relative transform md:-translate-y-4">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                    Most Popular
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Standard Plan</h3>
                  <p className="text-slate-400 text-sm mb-4">Enhanced protection</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-white">₹599</span>
                    <span className="text-slate-400 text-sm">/month*</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Enhanced coverage limits
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Priority assistance
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Flexible policy options
                    </li>
                  </ul>
                  <button
                    onClick={() => scrollToSection('calculator')}
                    className="w-full py-2.5 rounded-xl bg-teal-600 font-semibold text-white hover:bg-teal-500 transition-colors cursor-pointer"
                  >
                    View Plan
                  </button>
                </div>

                {/* Premium Plan */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Premium Plan</h3>
                  <p className="text-slate-500 text-sm mb-4">Maximum protection</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-slate-900">₹999</span>
                    <span className="text-slate-500 text-sm">/month*</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Highest coverage options
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Dedicated relationship manager
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" /> Premium additional benefits
                    </li>
                  </ul>
                  <button
                    onClick={() => scrollToSection('calculator')}
                    className="w-full py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    View Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Ad (30%): Ad #5 (300x250) + Ad #4 (Direct Link Compact) */}
            <div className="w-full lg:w-[30%] pt-4 lg:pt-16 flex flex-col items-center gap-6">
              <IframeBannerAd
                adKey={AD_UNITS.banner300x250.key}
                src={AD_UNITS.banner300x250.src}
                width={AD_UNITS.banner300x250.width}
                height={AD_UNITS.banner300x250.height}
                slotId="sidebar-300x250"
              />
              <DirectLinkOffer compact />
            </div>

          </div>
        </div>
      </section>

      {/* Insurance Calculator */}
      <CalculatorSection />

      {/* Ad #8b (320x50 Banner) */}
      <div className="bg-white pt-8 pb-2 px-4">
        <div className="max-w-7xl mx-auto">
          <IframeBannerAd
            adKey={AD_UNITS.banner320x50.key}
            src={AD_UNITS.banner320x50.src}
            width={AD_UNITS.banner320x50.width}
            height={AD_UNITS.banner320x50.height}
            slotId="mid-320x50-a"
          />
        </div>
      </div>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Getting Protected Is Easier Than Ever</h2>
            <p className="text-slate-600">Secure your future in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-100 -z-10 w-2/3 mx-auto"></div>

            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-teal-600 border-8 border-white shadow-sm">1</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Explore</h3>
              <p className="text-slate-500">Browse different insurance categories and identify your specific needs.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-blue-600 border-8 border-white shadow-sm">2</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Compare</h3>
              <p className="text-slate-500">Compare coverage details, benefits, and pricing across available plans.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-white border-8 border-white shadow-sm">3</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Get Protected</h3>
              <p className="text-slate-500">Complete your application online instantly with minimal documentation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-slate-600">Trusted by families and businesses across India.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Rahul Sharma"
              role="Business Owner, Delhi"
              text="The health insurance claim process was incredibly smooth. During a family medical emergency, the cashless facility worked perfectly without any delays."
              rating={5}
            />
            <TestimonialCard
              name="Priya Patel"
              role="Software Engineer, Bangalore"
              text="I compared multiple platforms before choosing BharatInsure for my term life insurance. The pricing is transparent and the support team is very knowledgeable."
              rating={5}
            />
            <TestimonialCard
              name="Amit Kumar"
              role="Teacher, Mumbai"
              text="Renewing my car insurance took exactly 2 minutes. No hidden charges, just a straightforward process with immediate policy issuance. Highly recommended!"
              rating={4}
            />
          </div>
        </div>
      </section>

      {/* Bottom Advertisement: Ad #9 (320x50 Banner) */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <IframeBannerAd
          adKey={AD_UNITS.banner320x50.key}
          src={AD_UNITS.banner320x50.src}
          width={AD_UNITS.banner320x50.width}
          height={AD_UNITS.banner320x50.height}
          slotId="bottom-320x50-b"
        />
      </div>

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-teal-900/40 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-900/40 blur-3xl"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Your Future Deserves Better Protection.
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Take the first step towards a more secure tomorrow. Explore your insurance options today and give your family the gift of financial security.
          </p>
          <button
            onClick={() => scrollToSection('categories')}
            className="bg-teal-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            Explore Plans Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">

            {/* Brand Col */}
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-teal-400" />
                </div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">Bharat<span className="text-teal-600">Insure</span></span>
              </div>
              <p className="text-slate-500 text-sm mb-6 max-w-xs">
                Premium digital insurance platform providing comprehensive coverage solutions for modern Indians.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-slate-900" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-slate-900" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-slate-900" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-slate-900" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>

            {/* Links Cols */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="text-sm text-slate-500 hover:text-teal-600">About Us</a></li>
                <li><a href="#categories" className="text-sm text-slate-500 hover:text-teal-600">Our Services</a></li>
                <li><a href="#about" className="text-sm text-slate-500 hover:text-teal-600">Careers</a></li>
                <li><a href="#calculator" className="text-sm text-slate-500 hover:text-teal-600">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Insurance</h4>
              <ul className="space-y-3">
                <li><a href="#health" className="text-sm text-slate-500 hover:text-teal-600">Health Insurance</a></li>
                <li><a href="#life" className="text-sm text-slate-500 hover:text-teal-600">Life Insurance</a></li>
                <li><a href="#motor" className="text-sm text-slate-500 hover:text-teal-600">Motor Insurance</a></li>
                <li><a href="#travel" className="text-sm text-slate-500 hover:text-teal-600">Travel Insurance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-500 hover:text-teal-600">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-teal-600">Terms & Conditions</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-teal-600">Disclaimer</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-teal-600">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Info Bar */}
          <div className="bg-slate-50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 mb-8 border border-slate-100">
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="w-5 h-5 text-teal-600" />
              <span className="font-medium">+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Mail className="w-5 h-5 text-teal-600" />
              <span className="font-medium">support@bharatinsure.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <MapPin className="w-5 h-5 text-teal-600" />
              <span className="font-medium">Mumbai, Maharashtra, India</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} BharatInsure. All rights reserved.
            </p>
            <p className="text-xs text-slate-400 font-medium bg-slate-100 px-3 py-1.5 rounded">
              IRDAI Registration Number: [Placeholder - 123456789]
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Specific Sub-components ---

const CalculatorSection = () => {
  const [category, setCategory] = useState('health');
  const [age, setAge] = useState('30');
  const [coverage, setCoverage] = useState('1000000'); // 10 Lakh default
  const [duration, setDuration] = useState('1');
  const [estimate, setEstimate] = useState<number | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy logic for illustrative purposes only
    const base = category === 'health' ? 499 : category === 'life' ? 599 : category === 'motor' ? 200 : 199;

    // Age factor
    let ageMultiplier = 1;
    const numAge = parseInt(age, 10);
    if (numAge > 40) ageMultiplier = 1.5;
    if (numAge > 50) ageMultiplier = 2.2;

    // Coverage factor (based off 10Lakh base)
    const covMultiplier = parseInt(coverage, 10) / 1000000;

    const finalEstimate = Math.round(base * ageMultiplier * (covMultiplier > 0 ? covMultiplier : 1));

    setEstimate(finalEstimate);
  };

  return (
    <section id="calculator" className="py-20 bg-slate-900 text-white relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600')] opacity-5 mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">

          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Calculate Your Estimated Premium Instantly</h2>
            <p className="text-slate-300 text-lg mb-8">
              Get an instant illustrative quote based on your specific requirements. No sign-up required for a quick estimate.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400" /> Fast & Free to use
              </li>
              <li className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400" /> Secure and Private
              </li>
              <li className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400" /> Compare different scenarios
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Premium Estimator</h3>

            <form onSubmit={handleCalculate} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Insurance Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="health">Health Insurance</option>
                  <option value="life">Life Insurance</option>
                  <option value="motor">Motor Insurance</option>
                  <option value="travel">Travel Insurance</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Your Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="18" max="80"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Policy Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="1">1 Year</option>
                    <option value="3">3 Years</option>
                    <option value="5">5 Years</option>
                    <option value="10">10 Years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Coverage Amount</label>
                <select
                  value={coverage}
                  onChange={(e) => setCoverage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="500000">₹5 Lakh</option>
                  <option value="1000000">₹10 Lakh</option>
                  <option value="2500000">₹25 Lakh</option>
                  <option value="5000000">₹50 Lakh</option>
                  <option value="10000000">₹1 Crore</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white rounded-xl py-4 font-bold hover:bg-slate-800 transition-colors mt-2 cursor-pointer">
                Calculate Estimate
              </button>
            </form>

            {estimate !== null && (
              <div className="mt-6 p-5 bg-teal-50 border border-teal-100 rounded-xl text-center animate-fade-in">
                <p className="text-teal-800 text-sm font-medium mb-1">Estimated Monthly Premium</p>
                <div className="text-4xl font-extrabold text-teal-700 mb-2">
                  ₹{estimate.toLocaleString('en-IN')} <span className="text-sm font-medium text-teal-600">/ mo*</span>
                </div>
                <p className="text-xs text-teal-600/70 leading-tight">
                  *This is only a demonstration calculator. Final quotes may vary based on detailed underwriting and current guidelines.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({
  name,
  role,
  text,
  rating,
}: {
  name: string;
  role: string;
  text: string;
  rating: number;
}) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
    <div className="flex gap-1 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-slate-600 italic flex-grow mb-6">"{text}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold text-lg">
        {name.charAt(0)}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{name}</h4>
        <p className="text-sm text-slate-500">{role}</p>
      </div>
    </div>
  </div>
);

const FAQSection = () => {
  const faqs = [
    {
      q: "What is insurance and why do I need it?",
      a: "Insurance is a financial safety net that protects you and your loved ones from unexpected financial losses. It helps cover the costs of medical emergencies, accidents, or loss of life, ensuring your family's future remains secure."
    },
    {
      q: "How can I choose the right insurance plan?",
      a: "Choosing the right plan depends on your age, financial goals, dependents, and current liabilities. We recommend using our calculator and comparing plans based on coverage limits, premium costs, and specific benefits."
    },
    {
      q: "Can I compare different insurance plans online?",
      a: "Yes, BharatInsure allows you to compare various plans across different categories. You can evaluate features, benefits, exclusions, and pricing transparently before making a decision."
    },
    {
      q: "How do I make an insurance claim?",
      a: "The claim process involves notifying us immediately, submitting the required documentation (online or offline), and waiting for the assessment. For health policies, we also offer a seamless cashless hospital network."
    },
    {
      q: "Are there any additional or hidden charges?",
      a: "No. We believe in complete transparency. The premium you see during checkout (inclusive of GST) is the final amount. There are no hidden fees for policy issuance."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row items-start justify-center gap-8">
          {/* Left Skyscraper Rail: Ad #8a (160x600) */}
          <aside className="w-full xl:w-auto flex justify-center shrink-0 xl:sticky xl:top-24">
            <IframeBannerAd
              adKey={AD_UNITS.banner160x600.key}
              src={AD_UNITS.banner160x600.src}
              width={AD_UNITS.banner160x600.width}
              height={AD_UNITS.banner160x600.height}
              slotId="faq-left-160x600"
            />
          </aside>

          {/* Main FAQ Column */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-slate-600">Everything you need to know about our platform and services.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>

          {/* Right Skyscraper Rail: Ad #7 (160x300) */}
          <aside className="w-full xl:w-auto flex justify-center shrink-0 xl:sticky xl:top-24">
            <IframeBannerAd
              adKey={AD_UNITS.banner160x300.key}
              src={AD_UNITS.banner160x300.src}
              width={AD_UNITS.banner160x300.width}
              height={AD_UNITS.banner160x300.height}
              slotId="faq-right-160x300"
            />
          </aside>
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 bg-white hover:bg-slate-50 text-left transition-colors cursor-pointer"
      >
        <span className="font-semibold text-slate-900 pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-teal-600 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="p-5 pt-0 bg-white text-slate-600 text-sm leading-relaxed border-t border-slate-100">
          {answer}
        </div>
      )}
    </div>
  );
};
