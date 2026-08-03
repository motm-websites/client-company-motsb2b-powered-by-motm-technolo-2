import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { Building2, Globe, Users, Target, CheckCircle2, Shield } from "lucide-react";

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <SEO 
        title="About Us"
        description="Qualified market development for Indian B2B companies. We are a precise, authoritative commercial engine."
        canonical="/about"
      />
      
      <ConsultationModal open={modalOpen} onOpenChange={setModalOpen} />

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="space-y-8"
          >
            <motion.p variants={staggerItem} className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86]">
              Who We Are
            </motion.p>
            <motion.h1 variants={staggerItem} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight leading-tight text-balance">
              Qualified Market Development for Indian B2B Companies
            </motion.h1>
            <motion.p variants={staggerItem} className="text-lg text-white/70 max-w-xl leading-relaxed">
              We are a specialist outsourced commercial engine. We help manufacturing, engineering, and B2B technology companies build predictable sales pipelines without the overhead of a large internal team.
            </motion.p>
            <motion.div variants={staggerItem} className="pt-4">
              <Button onClick={() => setModalOpen(true)} size="lg">Discuss Your Target Market</Button>
            </motion.div>
          </motion.div>
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative aspect-square lg:aspect-auto lg:h-[600px] border border-[#142E47]/50 rounded-xl overflow-hidden bg-[#0A1628]">
            <div className="absolute inset-0 bg-grid-pattern opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="w-full max-w-sm aspect-square border border-[#1F5E99]/30 rounded-full flex items-center justify-center relative">
                <div className="w-3/4 aspect-square border border-[#0B7C86]/40 rounded-full flex items-center justify-center relative shadow-[0_0_40px_rgba(11,124,134,0.1)]">
                  <div className="w-1/2 aspect-square bg-gradient-to-tr from-[#1F5E99] to-[#0B7C86] rounded-full blur-2xl opacity-20" />
                  <Target className="absolute w-12 h-12 text-[#0B7C86]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Positioning / Mission */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold font-display">What We Do. And What We Don't.</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              MOTSB2B is precision-engineered for commercial acquisition. We are not a generalist digital agency, and we are not a generic call center. We speak the language of industrial sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-[#0A1628]/50 p-8 border-[#1F5E99]/30">
              <h3 className="text-xl font-display font-semibold mb-4 text-[#0B7C86] flex items-center gap-3">
                <CheckCircle2 size={20} /> We Do
              </h3>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99] mt-2 shrink-0" />
                  <span>Map total addressable markets for niche engineering products.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99] mt-2 shrink-0" />
                  <span>Execute highly targeted account-based marketing campaigns.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99] mt-2 shrink-0" />
                  <span>Qualify decision-makers through professional executive outreach.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99] mt-2 shrink-0" />
                  <span>Deliver booked appointments directly to your sales team's calendar.</span>
                </li>
              </ul>
            </Card>
            
            <Card className="bg-[#0A1628]/50 p-8">
              <h3 className="text-xl font-display font-semibold mb-4 text-red-400 flex items-center gap-3">
                <XCircle size={20} /> We Don't
              </h3>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" />
                  <span>Sell pre-packaged, outdated databases of generic contacts.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" />
                  <span>Run consumer-style mass email blasts with zero relevance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" />
                  <span>Waste your time with unqualified meetings or "just looking" inquiries.</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-24 px-6 bg-[#0A1628]/30 border-y border-[#142E47]/30">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">Why MOTSB2B</p>
            <h2 className="text-3xl font-bold font-display">What Sets Us Apart</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {COMPANY_DATA.DIFFERENTIATORS.map((diff, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 rounded-lg bg-[#142E47] flex items-center justify-center shrink-0 text-[#0B7C86]">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold mb-2">{diff.title}</h3>
                  <p className="text-white/60 leading-relaxed">{diff.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Full Model Diagram */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display mb-4">The End-to-End Model</h2>
            <p className="text-white/70">A systematic, repeatable process for commercial growth.</p>
          </div>

          <div className="relative border border-[#142E47] rounded-xl p-8 md:p-12 bg-grid-pattern overflow-x-auto">
            <div className="min-w-[800px] flex items-center justify-between gap-4">
              {['Market Understanding', 'Account Research', 'Multichannel Outreach', 'Qualification', 'Appointments'].map((step, i, arr) => (
                <div key={i} className="flex items-center gap-4 flex-1">
                  <div className="flex-1 bg-[#0A1628] border border-[#1F5E99]/30 rounded-lg p-4 text-center">
                    <span className="text-sm font-semibold text-white/90">{step}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="text-[#0B7C86] shrink-0">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Principle Block */}
      <section className="py-24 px-6 bg-[#050B16]">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Globe className="w-16 h-16 mx-auto text-[#0B7C86] opacity-50" />
          <h2 className="text-2xl md:text-3xl font-display font-medium leading-relaxed italic text-white/90">
            "Sales outreach creates attention. Digital authority helps convert attention into trust. We engineer both for our clients."
          </h2>
          <div className="pt-8">
            <Button onClick={() => setModalOpen(true)}>Start a Conversation</Button>
          </div>
        </div>
      </section>
    </>
  );
}

function XCircle(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
  );
}
