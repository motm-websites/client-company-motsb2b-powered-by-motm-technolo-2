import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { ArrowRight, CheckCircle2, ChevronRight, Activity, TrendingUp, Search } from "lucide-react";
import { Link } from "wouter";

// Pipeline Readiness Assessment Component
function PipelineAssessment({ onComplete }: { onComplete: (result: string, service: string) => void }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  const questions = [
    {
      id: 1,
      q: "How does your company currently generate B2B leads?",
      options: ["Referrals only", "Cold outreach", "Inbound marketing", "Combination", "No structured process"]
    },
    {
      id: 2,
      q: "What is your biggest sales challenge right now?",
      options: ["Inconsistent pipeline", "Poor lead quality", "High cost of building sales team", "Weak follow-up", "Difficulty entering new market segments"]
    },
    {
      id: 3,
      q: "Which best describes your business?",
      options: ["Manufacturing/Engineering", "B2B Technology/SaaS", "Industrial Products/Services", "Professional Services", "Other"]
    },
    {
      id: 4,
      q: "What outcome matters most to you?",
      options: ["More qualified meetings", "Predictable pipeline", "Reduce cost of sales", "Enter new markets", "Outsource entire sales execution"]
    }
  ];

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [step]: option };
    setAnswers(newAnswers);
    
    if (step < questions.length) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      // Compute result
      let score = "DEVELOPING";
      if (newAnswers[1] === "Referrals only" || newAnswers[1] === "No structured process") score = "LOW";
      if (newAnswers[1] === "Combination" && newAnswers[2] !== "Inconsistent pipeline") score = "STRONG";

      let recommendedService = "Qualified Lead Generation";
      if (newAnswers[2] === "Poor lead quality") recommendedService = "Lead Qualification (BANT/MEDDIC)";
      if (newAnswers[4] === "Outsource entire sales execution") recommendedService = "Full-Cycle Sales Outsourcing";
      if (newAnswers[4] === "More qualified meetings") recommendedService = "B2B Appointment Setting";

      const summary = Object.values(newAnswers).join(" | ");
      onComplete(`Pipeline assessment: ${summary}. Recommended: ${score} readiness.`, recommendedService);
    }
  };

  return (
    <div className="bg-[#0A1628] border border-[#142E47] rounded-xl p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#142E47]">
        <motion.div 
          className="h-full bg-[#0B7C86]" 
          initial={{ width: "0%" }}
          animate={{ width: `${(step / questions.length) * 100}%` }}
        />
      </div>

      <div className="mb-8">
        <p className="text-xs font-mono text-[#0B7C86] mb-2">STEP {step} OF {questions.length}</p>
        <h3 className="text-2xl font-display font-semibold min-h-[64px]">{questions[step - 1].q}</h3>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="wait">
          <motion.div 
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            {questions[step - 1].options.map(opt => (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                className="w-full text-left p-4 rounded-lg border border-[#142E47] bg-[#050B16] hover:border-[#1F5E99] hover:bg-[#142E47]/50 transition-all flex items-center justify-between group"
              >
                <span className="text-white/90 font-medium">{opt}</span>
                <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-[#0B7C86] transition-colors" />
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}


export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<{msg: string, svc: string} | null>(null);

  const words = ["Converts", "Qualifies", "Compounds", "Delivers"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex(current => (current + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const openModalWithAssessment = () => {
    setModalOpen(true);
  };

  return (
    <>
      <SEO 
        title="B2B Lead Generation, ABM & Sales Outsourcing India"
        description="Generate qualified B2B opportunities with market research, targeted outreach, ABM, appointment setting, sales outsourcing and digital visibility support. Powered by MOTM Technologies."
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "MOTSB2B",
          "url": "https://motsb2b.com",
          "logo": "https://motsb2b.com/images/og-image.png",
          "description": "B2B lead generation, ABM, appointment setting, and sales outsourcing for Indian companies."
        })}
      </script>

      <ConsultationModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        defaultMessage={assessmentResult?.msg}
        defaultService={assessmentResult?.svc}
      />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#050B16]">
        {/* Background elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#1F5E99] rounded-full blur-[150px] opacity-10 mix-blend-screen translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0B7C86] rounded-full blur-[150px] opacity-10 mix-blend-screen -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        
        {/* Animated Scanline */}
        <motion.div 
          className="absolute inset-0 w-full h-1 bg-[#0B7C86]/20 shadow-[0_0_20px_rgba(11,124,134,0.5)] z-0 pointer-events-none"
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-4xl">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
              <motion.div variants={staggerItem} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142E47]/50 border border-[#142E47]">
                <div className="w-2 h-2 rounded-full bg-[#0B7C86] animate-pulse"></div>
                <span className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86]">POWERED BY MOTM TECHNOLOGIES</span>
              </motion.div>
              
              <motion.h1 variants={staggerItem} className="text-5xl md:text-7xl lg:text-[80px] font-bold font-display tracking-tight leading-[1.1] text-white">
                B2B Pipeline That<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F5E99] to-[#0B7C86] inline-block min-w-[300px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={wordIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      {words[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.h1>
              
              <motion.p variants={staggerItem} className="text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed font-light">
                Market research, targeted outreach, account-based marketing, appointment setting and sales outsourcing for Indian B2B companies — without building a large internal team.
              </motion.p>
              
              <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" onClick={() => setModalOpen(true)}>Get a B2B Pipeline Plan</Button>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">View How We Work</Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS BAND */}
      <section className="py-24 px-6 bg-[#0A1628]/50 border-t border-[#142E47]/30">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-red-400 mb-4">THE REAL PROBLEM</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">The problem is not a lack of leads. It is a lack of qualified market development.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_DATA.PAIN_POINTS.map((point) => (
              <Card key={point.id} className="p-6 border-l-2 border-l-[#0B7C86] rounded-l-none bg-[#050B16] hover:bg-[#142E47]/20">
                <div className="flex items-start gap-4">
                  <Activity className="w-6 h-6 text-[#1F5E99] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">{point.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE */}
      <div className="py-6 bg-[#142E47] border-y border-[#1F5E99]/30 overflow-hidden flex flex-col gap-4 relative z-20">
        <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite]">
          {[...COMPANY_DATA.TARGET_INDUSTRIES, ...COMPANY_DATA.TARGET_INDUSTRIES].map((ind, i) => (
            <div key={`m1-${i}`} className="flex items-center mx-4">
              <span className="text-white/80 font-display font-semibold uppercase tracking-wider text-sm">{ind.name}</span>
              <div className="w-1.5 h-1.5 bg-[#0B7C86] rotate-45 mx-8"></div>
            </div>
          ))}
        </div>
        <div className="flex whitespace-nowrap animate-[marquee-reverse_50s_linear_infinite]">
          {[...COMPANY_DATA.TARGET_INDUSTRIES, ...COMPANY_DATA.TARGET_INDUSTRIES].reverse().map((ind, i) => (
            <div key={`m2-${i}`} className="flex items-center mx-4">
              <span className="text-white/60 font-display font-semibold uppercase tracking-wider text-sm">{ind.name}</span>
              <div className="w-1.5 h-1.5 bg-[#1F5E99] rotate-45 mx-8"></div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">SERVICES</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold">End-to-End B2B Commercial Execution</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_DATA.SERVICES.slice(0, 9).map((service) => (
              <Card key={service.id} className="overflow-hidden flex flex-col group h-full">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <ThemedImage imageId={`service-${service.id}`} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] to-transparent"></div>
                </div>
                <div className="p-6 bg-[#0A1628] flex-grow flex flex-col relative -mt-8 z-10 mx-4 rounded-t-lg border border-[#142E47]">
                  <h3 className="font-display font-bold text-lg mb-2">{service.name}</h3>
                  <p className="text-sm text-white/60 mb-4 flex-grow">{service.desc}</p>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <Link href="/services">
              <Button size="lg" className="w-full sm:w-auto">Explore All Services</Button>
            </Link>
            <Button variant="outline" size="lg" onClick={() => setModalOpen(true)} className="w-full sm:w-auto">Request a Lead Generation Assessment</Button>
          </div>
        </div>
      </section>

      {/* ASSESSMENT MOMENT */}
      <section className="py-32 px-6 bg-[#050B16] relative overflow-hidden border-y border-[#142E47]/30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-[#1F5E99] blur-[200px] opacity-10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">PIPELINE READINESS ASSESSMENT</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Is Your B2B Pipeline Built for Growth?</h2>
            <p className="text-lg text-white/70">Take 30 seconds to evaluate your current commercial engine.</p>
          </div>

          {!assessmentResult ? (
            <PipelineAssessment onComplete={(msg, svc) => setAssessmentResult({msg, svc})} />
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-[#0A1628] border border-[#1F5E99]/50 rounded-xl p-8 md:p-12 text-center space-y-8 shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-[#1F5E99]/20 flex items-center justify-center mx-auto text-[#0B7C86]">
                <TrendingUp size={40} />
              </div>
              <div>
                <h3 className="text-3xl font-display font-bold mb-4">Assessment Complete</h3>
                <div className="inline-block px-4 py-2 bg-[#050B16] border border-[#142E47] rounded-full mb-6">
                  <span className="text-sm font-mono text-white/70">Readiness Score: <span className="font-bold text-[#0B7C86]">{assessmentResult.msg.includes("LOW") ? "LOW" : assessmentResult.msg.includes("STRONG") ? "STRONG" : "DEVELOPING"}</span></span>
                </div>
                <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
                  Based on your answers, your primary focus should be on <strong>{assessmentResult.svc}</strong>. Our team can help you build the precise systems to achieve this.
                </p>
                <Button size="lg" onClick={openModalWithAssessment} className="w-full sm:w-auto">
                  Get Your Custom Pipeline Plan
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* HOW WE WORK / PROCESS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">DELIVERY MODEL</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Human + AI-Enabled Execution</h2>
            <p className="text-lg text-white/70">Automation improves speed and consistency. Human judgment protects relevance and quality.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Line Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#142E47] -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {COMPANY_DATA.PROCESS_STEPS.map((step, i) => (
                <motion.div 
                  key={step.step}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  className={`relative flex flex-col md:flex-row gap-8 items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="flex-1 w-full text-center md:text-left">
                    <div className={`md:max-w-sm ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto md:text-right"}`}>
                      <h3 className="text-xl font-display font-bold mb-2">{step.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  
                  <div className="w-12 h-12 rounded-full bg-[#0A1628] border-2 border-[#1F5E99] flex items-center justify-center shrink-0 z-10 shadow-[0_0_15px_rgba(31,94,153,0.3)]">
                    <span className="font-mono font-bold text-[#0B7C86]">0{step.step}</span>
                  </div>
                  
                  <div className="flex-1 w-full hidden md:block"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUALIFICATION FRAMEWORK */}
      <section className="py-24 px-6 bg-[#0A1628]/80 border-y border-[#142E47]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">HOW WE QUALIFY</p>
            <h2 className="text-3xl font-display font-bold mb-4">A Contact Is Not Automatically a Lead</h2>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-[#142E47] -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 relative z-10">
              {COMPANY_DATA.QUALIFICATION_FRAMEWORK.map((stage, i) => (
                <div key={i} className="bg-[#050B16] border border-[#142E47] rounded-lg p-6 text-center space-y-3">
                  <h4 className="font-mono font-semibold text-xs uppercase tracking-wider text-[#0B7C86]">{stage.stage}</h4>
                  <p className="text-xs text-white/50">{stage.def}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REPORTING */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86]">WEEKLY ACCOUNTABILITY</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">Full Visibility.<br/>Every Week.</h2>
            <p className="text-lg text-white/70 leading-relaxed">
              We don't operate in a black box. You receive comprehensive Management Information System (MIS) reporting that tracks every leading indicator of pipeline health.
            </p>
            <ul className="space-y-4">
              {['Accounts Researched & Added', 'Decision Makers Contacted', 'Meaningful Conversations', 'Qualified Meetings Booked'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0B7C86]" />
                  <span className="text-white/90 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1F5E99] to-transparent opacity-20 blur-2xl rounded-full"></div>
            <div className="bg-[#0A1628] border border-[#142E47] rounded-xl p-6 shadow-2xl relative z-10 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between border-b border-[#142E47] pb-4 mb-4">
                <span className="font-mono text-sm text-white/50">MIS_REPORT_WK42</span>
                <span className="text-xs px-2 py-1 bg-[#0B7C86]/20 text-[#0B7C86] rounded">CONFIDENTIAL</span>
              </div>
              <div className="space-y-3">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-[#050B16] rounded border border-[#142E47]/50">
                    <div className="w-8 h-8 rounded bg-[#142E47] flex items-center justify-center shrink-0">
                      <Search className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2 bg-white/20 rounded w-1/3"></div>
                      <div className="h-2 bg-white/10 rounded w-2/3"></div>
                    </div>
                    <div className="w-16 h-6 rounded bg-[#1F5E99]/30 border border-[#1F5E99]/50"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 bg-[#1F5E99] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Build a Qualified, Measurable B2B Sales Pipeline</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Tell us your product, target industry and sales objective. We will outline a practical market-development approach.
          </p>
          <div className="pt-8">
            <Button size="lg" variant="outline" className="bg-white text-[#1F5E99] border-transparent hover:bg-white/90 hover:scale-105" onClick={() => setModalOpen(true)}>
              Start the Conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
