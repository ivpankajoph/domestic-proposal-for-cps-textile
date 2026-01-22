
import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Target, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  ChevronRight, 
  Briefcase, 
  Search, 
  Smartphone,
  MessageSquare,
  ShieldCheck,
  Zap,
  Clock,
  Award,
  CreditCard,
  Flag,
  Activity,
  Tag,
  SearchCode,
  ExternalLink,
  Monitor,
  Layout,
  Table as TableIcon,
  Phone,
  Menu,
  X,
  Map,
  CalendarDays
} from 'lucide-react';

// --- Types ---
interface PriceTier {
  title: string;
  investment: string;
  duration: string;
  totalCities: string;
  featured?: boolean;
  coverage: string;
}

interface RoadmapStep {
  month: string;
  title: string;
  description: string;
  icon: React.ElementType;
  items: string[];
}

interface CityGroup {
  region: string;
  code: string;
  count: string;
  samples: string[];
}

// --- Components ---

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Objectives', href: '#objectives' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Cities', href: '#cities' },
    { name: 'Comparison', href: '#comparison' },
    { name: 'Plans', href: '#pricing' },
    { name: 'Why Us', href: '#why-choose' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'bg-white shadow-xl py-3' : 'bg-white/10 backdrop-blur-md py-5 border-b border-white/20'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-orange-600 p-2 rounded-xl shadow-lg shadow-orange-600/20">
              <Globe className="text-white w-6 h-6" />
            </div>
            <div>
              <span className={`font-black text-xl tracking-tight uppercase ${scrolled || mobileMenuOpen ? 'text-slate-900' : 'text-white'}`}>Online Promotion House</span>
            </div>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-bold uppercase tracking-wider transition-colors ${scrolled ? 'text-slate-600 hover:text-orange-600' : 'text-white/80 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="text-slate-900 w-7 h-7" />
            ) : (
              <Menu className={`${scrolled ? 'text-slate-900' : 'text-white'} w-7 h-7`} />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-screen opacity-100 py-8 bg-white' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col gap-6 items-center px-6">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-lg font-black text-slate-800 uppercase tracking-widest hover:text-orange-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

const SectionHeader: React.FC<{ title: string; subtitle: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-16">
    <h2 className={`text-3xl md:text-5xl font-black mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    <div className="w-20 h-1.5 bg-orange-600 mx-auto rounded-full mb-6"></div>
    <p className={`max-w-3xl mx-auto text-lg md:text-xl font-medium ${light ? 'text-white/80' : 'text-slate-500'}`}>{subtitle}</p>
  </div>
);

const App: React.FC = () => {
  const pricingTiers: PriceTier[] = [
    { title: "25 Cities Plan", investment: "₹6,00,000", duration: "1 Year Validity", totalCities: "25 Target Cities", coverage: "Top Metro & Tier 1 Cities" },
    { title: "50 Cities Plan", investment: "₹9,50,000", duration: "1 Year Validity", totalCities: "50 Target Cities", featured: true, coverage: "Metro + Tier 1 + Tier 2 Cities" },
    { title: "Pan India Plan", investment: "₹14,00,000", duration: "1 Year Validity", totalCities: "100+ Major Cities", coverage: "Nationwide Search Dominance" },
  ];

  const citySamples: CityGroup[] = [
    {
      region: "North India",
      code: "NI",
      count: "Delhi, Ludhiana, Jaipur",
      samples: [
        "wholesale shirts in delhi",
        "shirt manufacturer in ludhiana",
        "bulk textile supplier jaipur",
        "cotton shirts wholesale delhi",
        "private label shirts delhi",
        "textile manufacturer in haryana",
        "ladies nightwear wholesale delhi",
        "men shirts manufacturer noida",
        "uniform supplier chandigarh",
        "shirt exporter delhi ncr"
      ]
    },
    {
      region: "West India",
      code: "WI",
      count: "Mumbai, Surat, Ahmedabad",
      samples: [
        "shirt manufacturer mumbai",
        "textile wholesale market surat",
        "bulk shirts manufacturer ahmedabad",
        "cotton shirts wholesale mumbai",
        "surat textile manufacturing",
        "wholesale shirts supplier surat",
        "nightwear manufacturer mumbai",
        "bulk sleepwear surat",
        "men shirts exporter mumbai",
        "garment manufacturer ahmedabad"
      ]
    },
    {
      region: "South India",
      code: "SI",
      count: "Bangalore, Tirupur, Chennai",
      samples: [
        "garment manufacturer tirupur",
        "wholesale shirts bangalore",
        "textile exporter chennai",
        "shirt manufacturer bangalore",
        "bulk cotton shirts tirupur",
        "private label garments tirupur",
        "women sleepwear wholesale bangalore",
        "nightwear manufacturer chennai",
        "men shirts supplier hyderabad",
        "garment wholesale karnataka"
      ]
    }
  ];

  const roadmap: RoadmapStep[] = [
    {
      month: "Month 1",
      title: "City Mapping & Setup",
      description: "Identifying high-potential cities and setting technical foundation.",
      icon: Search,
      items: ["City-wise Keyword Research", "City-specific Landing Pages Setup", "URL Structure Optimization", "GMB (Google Business) Audit"]
    },
    {
      month: "Month 2 - 3",
      title: "Content & Local SEO",
      description: "Deploying localized content for each target city.",
      icon: Activity,
      items: ["Localized Landing Page Content", "City-wise On-Page SEO", "Schema Markup for Local Businesses", "Initial Indexing of 25+ Pages"]
    },
    {
      month: "Month 4 - 6",
      title: "Dominance & Visibility",
      description: "Building local authority and ranking in target city searches.",
      icon: Flag,
      items: ["Local Backlink Campaign", "City Directory Submissions", "Competitor Rank Tracking", "Lead Flow Optimization"]
    },
    {
      month: "Month 6+",
      title: "Scaling & Growth",
      description: "Optimizing inquiry flow and expansion.",
      icon: TrendingUp,
      items: ["Expansion to 100+ Cities", "Performance ROI Audit", "Nationwide Branding Campaign", "Advanced Conversion Tracking"]
    }
  ];

  const ComparisonRow: React.FC<{ label: string; v1: any; v2: any; v3: any; isHeader?: boolean }> = ({ label, v1, v2, v3, isHeader }) => (
    <div className={`grid grid-cols-12 border-b border-slate-100 py-4 ${isHeader ? 'bg-slate-50 font-bold text-slate-900 border-t' : 'text-slate-600 hover:bg-slate-50 transition-colors'}`}>
      <div className={`col-span-6 md:col-span-3 px-6 flex items-center ${isHeader ? 'text-orange-600 text-sm uppercase tracking-wider' : 'text-sm font-bold'}`}>
        {label}
      </div>
      <div className="col-span-2 md:col-span-3 px-4 text-center text-sm">
        {v1 === true ? <CheckCircle2 className="mx-auto text-orange-600" size={18} /> : <span className="font-semibold">{v1}</span>}
      </div>
      <div className="col-span-2 md:col-span-3 px-4 text-center text-sm">
        {v2 === true ? <CheckCircle2 className="mx-auto text-orange-600" size={18} /> : <span className="font-semibold">{v2}</span>}
      </div>
      <div className="col-span-2 md:col-span-3 px-4 text-center text-sm">
        {v3 === true ? <CheckCircle2 className="mx-auto text-orange-600" size={18} /> : <span className="font-semibold">{v3}</span>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center orange-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-black/5 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 px-5 py-2.5 rounded-full mb-8 backdrop-blur-md border border-white/30">
              <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse shadow-glow"></span>
              <span className="text-xs font-black uppercase tracking-[0.2em]">Pan India Search Dominance</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
              Dominant <br />
              <span className="text-orange-200">Pan India Presence</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-2xl font-medium">
              We position your brand at the top of Google searches across <strong>25, 50, or every major city</strong> in India. 
              Target wholesalers and bulk buyers in Mumbai, Delhi, Surat, Bangalore, and beyond.
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#pricing" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-white text-orange-600 hover:bg-orange-50 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-2xl flex items-center gap-3 group">
                View City Plans <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="absolute -inset-10 bg-black/10 rounded-[4rem] blur-[60px] rotate-6"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 border border-white/20 shadow-inner overflow-hidden">
              <div className="flex items-center gap-3 mb-6 bg-white/10 p-4 rounded-2xl border border-white/10">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-lg"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500 shadow-lg"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-green-500 shadow-lg"></div>
                <div className="flex-1 ml-4 bg-white/20 px-5 py-2 rounded-xl text-[11px] font-mono text-white/70 flex items-center gap-2 border border-white/10">
                  <Search size={14} /> google.co.in/search?q=shirt+manufacturer+india
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://res.cloudinary.com/diw1baz8c/image/upload/v1769085398/b0d41f70-fa11-44e7-8534-725cbd4b3432_rin2ur.jpg" 
                  alt="India Map Search" 
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-1000 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20 animate-float">
                    <div className="flex items-center gap-4">
                      <Search className="text-orange-600" size={32} />
                      <div>
                        <div className="text-slate-900 font-black text-xl">Targeting 100+ Cities</div>
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Pan India Visibility</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-[2rem] shadow-2xl flex items-center gap-5 border border-slate-100 animate-float">
                <div className="bg-green-100 p-4 rounded-2xl">
                  <MapPin className="text-green-600 w-10 h-10" />
                </div>
                <div>
                  <div className="text-slate-900 font-black text-2xl tracking-tight">Pan India Top 3</div>
                  <div className="text-slate-500 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-500" /> Across 100+ Hubs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Objectives Section */}
      <section className="py-32 bg-slate-50 scroll-mt-24" id="objectives">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Pan India Business Objectives" 
            subtitle="Establishing your brand as a leading Women & Men's wear manufacturer across all major Indian commercial hubs."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Map, title: "City-Specific SEO", desc: "Dominating local searches in Mumbai, Delhi, Surat, Bangalore, and all major cities." },
              { icon: Target, title: "City-wise Targeting", desc: "Concentrated effort on product visibility in target business cities." },
              { icon: ShieldCheck, title: "National Brand Trust", desc: "Building nationwide credibility among B2B bulk buyers." },
              { icon: Zap, title: "Domestic Lead Flow", desc: "Generating inquiries from across India's largest textile hubs." }
            ].map((obj, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all border border-slate-100 group flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-orange-100 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-orange-600 transition-all duration-500 group-hover:rotate-[360deg]">
                  <obj.icon className="text-orange-600 group-hover:text-white transition-colors" size={40} />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4">{obj.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-32 bg-white scroll-mt-24" id="roadmap">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Pan India Execution Roadmap" 
            subtitle="A systematic approach to capturing the domestic B2B market through city-wise search optimization."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roadmap.map((step, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-[3rem] hover:bg-orange-50 border border-slate-100 transition-all group shadow-sm flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  <div className="bg-orange-600 p-5 rounded-3xl shadow-xl shadow-orange-600/20 group-hover:scale-110 transition-transform text-white">
                    <step.icon size={32} />
                  </div>
                  <span className="text-orange-600 font-black text-xs uppercase tracking-[0.2em] pt-2">{step.month}</span>
                </div>
                <h4 className="text-2xl font-black mb-4 text-slate-900">{step.title}</h4>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{step.description}</p>
                <div className="mt-auto">
                  <ul className="space-y-4">
                    {step.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700 font-bold">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Citywise Samples Section */}
      <section className="py-32 bg-slate-50 scroll-mt-24" id="cities">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Strategic City Targeting" 
            subtitle="Standardized promotion across India's largest B2B hubs with city-specific landing pages and targeted keyword maps."
          />
          
          <div className="grid lg:grid-cols-3 gap-10">
            {citySamples.map((group, idx) => (
              <div key={idx} className="bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-2xl transition-all duration-500 relative overflow-hidden group">
                {/* Header Section */}
                <div className="flex items-center gap-6 mb-10">
                  <div className="text-5xl font-black text-slate-900/10 select-none group-hover:text-orange-600/20 transition-colors">
                    {group.code}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 tracking-tight">{group.region}</h4>
                    <div className="flex items-center gap-1.5 text-orange-600 font-black text-[10px] uppercase tracking-[0.1em] mt-1">
                      <Target size={12} className="text-orange-600" /> TARGETING {group.count}
                    </div>
                  </div>
                </div>

                {/* Performance Scale Box */}
                <div className="bg-[#fff9f5] rounded-3xl p-8 mb-10 border border-orange-100 relative group-hover:border-orange-300 transition-all">
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">
                      MARKET REACH
                    </div>
                    <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 size={12} className="text-orange-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-orange-600 mb-2 leading-none">
                    City-wise SEO
                  </div>
                  <p className="text-[11px] text-orange-600/80 italic font-medium">
                    Precision-tuned for domestic B2B search intent.
                  </p>
                </div>
                
                {/* Keywords List */}
                <div className="flex flex-col gap-3">
                  {group.samples.map((keyword, i) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-3 text-slate-600 text-sm font-bold group/item hover:text-orange-600 transition-colors"
                    >
                      <div className="w-1.5 h-1.5 bg-orange-500/30 rounded-full group-hover/item:bg-orange-500 group-hover/item:scale-125 transition-all"></div>
                      {keyword}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Comparison Table Section */}
      <section className="py-32 bg-white scroll-mt-24" id="comparison">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Investment Comparison" 
            subtitle="Explore our city-wise domestic promotion plans tailored for India's competitive textile market."
          />
          
          <div className="bg-slate-50 rounded-[3rem] border border-slate-200 shadow-2xl overflow-hidden mb-24">
            <div className="overflow-x-auto">
              <div className="min-w-[900px]">
                {/* Header Row */}
                <div className="grid grid-cols-12 bg-slate-900 text-white py-8">
                  <div className="col-span-6 md:col-span-3 px-8 flex items-center gap-3 font-black uppercase tracking-[0.2em] text-[11px]">
                    <TableIcon size={18} className="text-orange-500" /> Package Scope
                  </div>
                  <div className="col-span-2 md:col-span-3 px-4 text-center font-black uppercase text-sm tracking-widest">25 Cities Plan</div>
                  <div className="col-span-2 md:col-span-3 px-4 text-center font-black uppercase text-sm tracking-widest text-orange-400">50 Cities Plan</div>
                  <div className="col-span-2 md:col-span-3 px-4 text-center font-black uppercase text-sm tracking-widest">Pan India Plan</div>
                </div>

                <ComparisonRow label="Target Reach" v1="25 Cities" v2="50 Cities" v3="100+ Cities" />
                <ComparisonRow label="Market Scope" v1="Top Metro/Tier 1" v2="Tier 1 + Tier 2" v3="All Major Cities" />
                <ComparisonRow label="City-wise Landing Pages" v1={true} v2={true} v3={true} />
                <ComparisonRow label="Local Business Listings" v1={true} v2={true} v3={true} />
                <ComparisonRow label="Regional Search Dominance" v1={true} v2={true} v3={true} />

                <div className="grid grid-cols-12 bg-orange-50 py-4 border-b border-slate-100">
                  <div className="col-span-12 px-8 font-black text-[11px] uppercase tracking-[0.2em] text-orange-600">Local SEO Strategy</div>
                </div>
                <ComparisonRow label="City-wise Keywords" v1={true} v2={true} v3={true} />
                <ComparisonRow label="Native Product Mapping" v1={true} v2={true} v3={true} />
                <ComparisonRow label="Google Maps SEO" v1={true} v2={true} v3={true} />

                <div className="grid grid-cols-12 bg-orange-50 py-4 border-b border-slate-100">
                  <div className="col-span-12 px-8 font-black text-[11px] uppercase tracking-[0.2em] text-orange-600">Domestic Inquiry Engine</div>
                </div>
                <ComparisonRow label="WhatsApp Lead Flow" v1={true} v2={true} v3={true} />
                <ComparisonRow label="Direct Phone CTAs" v1={true} v2={true} v3={true} />
                <ComparisonRow label="B2B Form Architecture" v1={true} v2={true} v3={true} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-slate-50 scroll-mt-24" id="pricing">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Pan India Pricing Plans" 
            subtitle="Select the coverage depth that matches your domestic business goals. All plans include 1 Year validity."
          />
          
          <div className="grid lg:grid-cols-3 gap-10 mb-24">
            {pricingTiers.map((tier, idx) => (
              <div 
                key={idx} 
                className={`relative bg-white rounded-[3.5rem] p-12 transition-all duration-500 flex flex-col h-full overflow-hidden ${tier.featured ? 'ring-[6px] ring-orange-600 shadow-2xl scale-105 z-10' : 'shadow-xl border border-slate-100 hover:-translate-y-4'}`}
              >
                {tier.featured && (
                  <div className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-black px-8 py-3 rounded-bl-[2rem] uppercase tracking-[0.3em]">
                    Best ROI
                  </div>
                )}
                <div className="mb-10">
                  <h4 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tight">{tier.title}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-orange-600">{tier.investment}</span>
                    <span className="text-slate-500 font-black text-xs uppercase tracking-widest">+ GST</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-orange-500 font-black text-xs uppercase tracking-widest">
                    <CalendarDays size={16} /> {tier.duration}
                  </div>
                  <div className="mt-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3 text-sm text-slate-600 font-black uppercase tracking-widest">
                      <MapPin size={18} className="text-orange-600" /> {tier.totalCities}
                    </div>
                  </div>
                </div>
                <div className="space-y-6 mb-12 flex-grow">
                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-inner">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Coverage Area</div>
                    <div className="text-sm font-black text-slate-700 tracking-tight leading-relaxed">{tier.coverage}</div>
                  </div>
                  <div className="space-y-5">
                    {["City-wise SEO Ranking", "B2B Inquiry Optimization", "Local Business Listings", "Pan India Market Data", "Full 1 Year Support"].map((feat, i) => (
                      <div key={i} className="flex items-center gap-4 text-sm text-slate-700 font-bold">
                        <CheckCircle2 size={18} className="text-orange-500 flex-shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
                <button className={`w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest transition-all ${tier.featured ? 'bg-orange-600 text-white shadow-2xl shadow-orange-600/40 hover:scale-105' : 'bg-slate-900 text-white hover:bg-black'}`}>
                  Initiate Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Terms */}
      <section className="bg-slate-900 py-32 text-white overflow-hidden relative scroll-mt-24" id="payment-terms">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-20 items-center relative z-10">
            <div className="md:w-1/3 text-center md:text-left">
              <div className="w-24 h-24 bg-orange-600 rounded-[2.5rem] flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-2xl shadow-orange-600/40 rotate-6">
                <CreditCard size={48} className="text-white" />
              </div>
              <h4 className="text-4xl font-black mb-6 tracking-tight">Investment Protection</h4>
              <p className="text-slate-400 text-lg font-medium leading-relaxed">Nationwide promotion with result-oriented milestones to ensure 100% domestic market capture.</p>
            </div>
            <div className="md:w-2/3 grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] backdrop-blur-md group hover:bg-white/10 transition-colors">
                <div className="text-6xl font-black text-orange-500 mb-4 opacity-80">60%</div>
                <h5 className="text-2xl font-black mb-6 uppercase tracking-wider">Project Initiation</h5>
                <p className="text-slate-400 text-base leading-relaxed font-medium">Covers city mapping, technical city landing page setup, and primary keyword deployment across target regions.</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] backdrop-blur-md relative group hover:bg-white/10 transition-colors">
                <div className="text-6xl font-black text-orange-500 mb-4 opacity-80">40%</div>
                <h5 className="text-2xl font-black mb-6 uppercase tracking-wider">Performance Goal</h5>
                <p className="text-slate-400 text-base leading-relaxed font-medium">Payable only after <strong>75% of your target cities</strong> achieve Page 1 search visibility for your textile products.</p>
                <div className="absolute top-6 right-6 bg-orange-600 text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">Verified Results</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose This Proposal Section - Bottom Section */}
      <section className="py-32 bg-white scroll-mt-24" id="why-choose">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Why Choose Domestic Promotion?" 
            subtitle="Leverage India's massive B2B market through our data-driven city-wise promotion strategy."
          />
          <div className="max-w-5xl mx-auto bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-600/10 blur-[100px] rounded-full"></div>
            
            <div className="space-y-10 relative z-10">
              {[
                "Dominant Ranking across all major Indian Cities",
                "High-impact city-wise B2B Lead Generation",
                "Dedicated landing pages for every commercial hub",
                "Search presence exactly where your buyers are",
                "Complete Pan India market visibility"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-8 group">
                  <div className="bg-orange-600 rounded-2xl p-4 text-white flex-shrink-0 shadow-xl shadow-orange-600/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <CheckCircle2 size={32} />
                  </div>
                  <span className="text-2xl md:text-3xl font-black text-slate-100 tracking-tight leading-none group-hover:text-orange-400 transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Card-Style Footer */}
      <footer className="bg-slate-900 py-32 px-6">
        <div className="container mx-auto">
          {/* Main Card Container */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl relative">
            {/* Top Red/Orange Banner */}
            <div className="bg-[#f04a40] text-white py-4 px-8 text-center">
              <p className="text-xs md:text-sm font-black uppercase tracking-[0.1em]">
                Capturing the domestic market with city-wise precision for CPS Textile.
              </p>
            </div>

            {/* Card Content */}
            <div className="p-10 md:p-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
              {/* Left Side: Logo & Contacts */}
              <div className="space-y-12">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <Globe className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-slate-900 font-black text-2xl uppercase tracking-tighter leading-none">Online Promotion House</h2>
                    <p className="text-orange-600 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Growth Partners</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-orange-600 group-hover:text-white transition-all">
                      <Mail size={20} />
                    </div>
                    <span className="text-slate-600 font-bold text-lg">kitty@onlinepromotionhouse.com</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-orange-600 group-hover:text-white transition-all">
                      <Phone size={20} />
                    </div>
                    <span className="text-slate-600 font-bold text-lg">+91 9873209206</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Representative */}
              <div className="text-left md:text-right border-t md:border-t-0 md:border-l border-slate-100 pt-10 md:pt-0 md:pl-20">
                <h3 className="text-slate-900 font-light italic text-6xl md:text-8xl mb-4" style={{ fontFamily: 'serif' }}>
                  Kitty Bagga
                </h3>
                <div className="h-0.5 bg-slate-200 w-full mb-4"></div>
                <p className="text-slate-400 text-xs font-black uppercase tracking-[0.3em]">Authorized Representative</p>
              </div>
            </div>

            {/* Card Bottom: Metadata */}
            <div className="px-10 md:px-20 py-8 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                © 2026 Online Promotion House - All Rights Reserved
              </div>
              <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
                <span className="text-slate-300">Confidential Proposal</span>
                <span className="text-slate-400">CPS Textile Pvt. Ltd.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
