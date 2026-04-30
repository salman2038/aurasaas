import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  BarChart3, 
  CreditCard, 
  Globe, 
  Lock, 
  Menu, 
  X, 
  ShieldCheck, 
  Zap,
  ChevronRight,
  TrendingUp,
  Wallet,
  Users
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="text-white w-5 h-5" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">AURA</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#solutions" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Solutions</a>
            <a href="#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
            <button className="text-sm font-medium text-white px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              Sign In
            </button>
            <button className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition-all shadow-lg shadow-blue-600/20">
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0A0A] border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block text-lg font-medium text-gray-400">Features</a>
              <a href="#solutions" className="block text-lg font-medium text-gray-400">Solutions</a>
              <a href="#pricing" className="block text-lg font-medium text-gray-400">Pricing</a>
              <div className="pt-4 flex flex-col gap-3">
                <button className="w-full text-center py-3 rounded-full border border-white/10">Sign In</button>
                <button className="w-full text-center py-3 rounded-full bg-blue-600">Get Started</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Financing the future of SaaS
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            The next generation of <br />
            <span className="text-gradient">fintech operations</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
            All-in-one platform for high-growth SaaS companies. Scale your global payments, 
            spending, and financial data with enterprise-grade security.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="w-full sm:w-auto h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-600/25">
              Get Started Now <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto h-14 px-8 bg-white/5 hover:bg-white/10 text-white rounded-full font-semibold border border-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Dashboard Mockup Component */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl border-white/20 p-2 md:p-4">
            <div className="bg-[#121212] rounded-xl overflow-hidden aspect-[16/9] flex text-left">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col w-12 lg:w-48 border-r border-white/5 p-4 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-blue-600/20 rounded flex items-center justify-center">
                    <Zap className="text-blue-500 w-4 h-4" />
                  </div>
                  <span className="font-bold text-xs hidden lg:block uppercase tracking-widest text-[#666]">Dash</span>
                </div>
                {[Wallet, TrendingUp, BarChart3, Users, Lock].map((Icon, i) => (
                  <div key={i} className={`flex items-center gap-3 ${i === 0 ? 'text-blue-500' : 'text-gray-500'}`}>
                    <Icon className="w-4 h-4" />
                    <span className="text-[10px] font-medium hidden lg:block uppercase tracking-widest">
                      {['Overview', 'Analysis', 'Metrics', 'Members', 'Security'][i]}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Content */}
              <div className="flex-1 p-4 lg:p-8 space-y-6 overflow-hidden">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-display">$842,500.00</h2>
                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-tighter">Current Balance</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-12 md:w-20 h-6 md:h-8 bg-blue-600/10 rounded-lg" />
                    <div className="w-6 md:w-8 h-6 md:h-8 bg-white/5 rounded-lg" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-3 md:p-4 border border-white/10 h-24 lg:h-32 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className={`w-5 h-5 md:w-6 md:h-6 rounded flex items-center justify-center text-xs ${['bg-green-500/20 text-green-500', 'bg-blue-500/20 text-blue-500', 'bg-purple-500/20 text-purple-500'][i]}`}>
                          {i === 0 ? <TrendingUp size={14} /> : i === 1 ? <BarChart3 size={14} /> : <Zap size={14} />}
                        </div>
                        <div className="text-[9px] md:text-[10px] text-green-500 font-bold">+12.5%</div>
                      </div>
                      <div>
                        <div className="text-[9px] md:text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                          {['Revenue', 'Transactions', 'Efficiency'][i]}
                        </div>
                        <div className="text-xs md:text-sm lg:text-lg font-display font-medium">
                          {['$124.5k', '8,432', '98.2%'][i]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 h-32 lg:h-48 relative overflow-hidden">
                  <div className="absolute inset-0 p-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Growth Forecast</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1 h-3 bg-blue-600/30 rounded-full" />)}
                      </div>
                    </div>
                    {/* Simplified Chart visualization */}
                    <div className="flex items-end gap-2 h-16 lg:h-24 w-full mt-4">
                      {[30, 45, 35, 60, 50, 75, 65, 80, 70, 95].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-blue-600/40 to-blue-500/10 rounded-t-sm"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Accents */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-600/20 rounded-full blur-2xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-700" />
        </motion.div>
      </div>
    </section>
  );
};

const LogoCloud = () => {
  return (
    <div className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-xs font-semibold uppercase tracking-[0.2em] mb-10">
          Trusted by the world's most innovative teams
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          {['STRIPE', 'COINBASE', 'VERCEL', 'AIRBNB', 'OPENAI', 'GHOST'].map((logo) => (
            <span key={logo} className="font-display font-bold text-xl md:text-2xl tracking-tighter">{logo}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      title: "Real-time Processing",
      description: "Instant settlements for high-volume transactions with 99.99% uptime guarantee."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-green-400" />,
      title: "Enterprise Security",
      description: "Bank-grade encryption and multi-sig wallets to keep your assets safe at all times."
    },
    {
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      title: "Global Compliance",
      description: "Local bank rails and regional compliance built-in across 120+ countries."
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-purple-400" />,
      title: "Deep Analytics",
      description: "Predictive financial modeling and real-time cash flow monitoring at your fingertips."
    },
    {
      icon: <CreditCard className="w-5 h-5 text-indigo-400" />,
      title: "Virtual Cards",
      description: "Issue unlimited virtual corporate cards for your team with granular spend controls."
    },
    {
      icon: <Lock className="w-5 h-5 text-rose-400" />,
      title: "Identity Protection",
      description: "Biometric authentication and advanced KYC/AML screening for every account."
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Powerful tools for global teams</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to manage your business finances from one centralized dashboard.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl group transition-all hover:bg-white/[0.08]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-white/20 transition-all">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-3">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
              <div className="mt-6 flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all">
                Learn More <ChevronRight className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative rounded-[2rem] overflow-hidden bg-blue-600 p-12 md:p-20 text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6 relative">
            Ready to scale your <br /> financial operations?
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto relative">
            Join 1,000+ companies already building the future of finance with Aura. 
            Start your free 14-day trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <button className="h-14 px-10 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl">
              Get Started for Free
            </button>
            <button className="h-14 px-10 bg-blue-700 text-white rounded-full font-bold hover:bg-blue-800 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Zap fill="currentColor" size={18} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">AURA</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs mb-6">
              The modern infrastructure for financial operations. Trusted by the next 
              generation of unicorn companies.
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer">
                <span className="text-xs font-bold italic">X</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer">
                <span className="text-xs font-bold italic">IN</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-gray-400">Product</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-gray-400">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-gray-400">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] font-medium uppercase tracking-[0.2em]">
            © 2026 AURA TECHNOLOGIES INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30 bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        
        <div className="py-24 bg-white/[0.01]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-center lg:text-left">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Designed for scale, <br /> built for trust.</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
                Unlock higher limits, faster settlement periods, and automated reconciliation for your growing business.
              </p>
              <div className="space-y-4 max-w-sm mx-auto lg:mx-0">
                {[
                  "No monthly subscription fees",
                  "Unlimited virtual corporate cards",
                  "Automated bookkeeping sync",
                  "Global bank transfers in seconds"
                ].map(item => (
                  <div key={item} className="flex items-center justify-center lg:justify-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500">
                      <ChevronRight className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-medium text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="glass-card p-6 rounded-2xl h-48 flex flex-col justify-end text-left">
                   <TrendingUp className="text-blue-500 mb-4" />
                   <div className="text-2xl font-bold font-display">$2.4M</div>
                   <div className="text-[10px] text-gray-500 uppercase tracking-widest">Monthly Vol</div>
                </div>
                <div className="glass-card p-6 rounded-2xl h-40 bg-blue-600 text-white flex flex-col justify-end text-left">
                   <ShieldCheck className="mb-4" />
                   <div className="text-lg font-bold font-display">PCI Level 1</div>
                   <div className="text-[10px] text-blue-100 uppercase tracking-widest">Certified</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="glass-card p-6 rounded-2xl h-40 flex flex-col justify-end text-left">
                   <Users className="text-indigo-500 mb-4" />
                   <div className="text-lg font-bold font-display">12,400+</div>
                   <div className="text-[10px] text-gray-500 uppercase tracking-widest">Companies</div>
                </div>
                <div className="glass-card p-6 rounded-2xl h-48 flex flex-col justify-end text-left">
                   <Globe className="text-purple-500 mb-4" />
                   <div className="text-2xl font-bold font-display">124</div>
                   <div className="text-[10px] text-gray-500 uppercase tracking-widest">Currencies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
