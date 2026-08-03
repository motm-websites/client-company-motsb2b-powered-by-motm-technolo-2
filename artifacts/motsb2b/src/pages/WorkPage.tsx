import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { ArrowRight, Activity, Users, Settings } from "lucide-react";

export default function WorkPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const CASE_STUDIES = [
    {
      id: "manufacturer-expansion",
      title: "Industrial Manufacturer Expanding into New Applications",
      sector: "Precision Manufacturing",
      icon: <Settings className="w-5 h-5 text-[#0B7C86]" />,
      imageId: "work-manufacturer-expansion",
      scope: "The client possessed strong capabilities in precision machining but relied heavily on existing automotive clients. The engagement focused on identifying adjacent applications in aerospace and medical device manufacturing. MOTSB2B mapped the new total addressable market, built custom account lists of procurement heads and engineering directors, and executed a multi-touch outreach campaign (email + phone). We qualified prospects based on their immediate component sourcing needs and scheduled discovery meetings for the client's technical sales team."
    },
    {
      id: "saas-pipeline",
      title: "B2B Software Company Building Enterprise Pipeline",
      sector: "B2B Technology & SaaS",
      icon: <Activity className="w-5 h-5 text-[#0B7C86]" />,
      imageId: "work-saas-pipeline",
      scope: "An enterprise SaaS provider needed to access CIOs and IT Directors within large Indian manufacturing conglomerates. Generic marketing was producing low-level inquiries. MOTSB2B deployed an Account-Based Marketing (ABM) methodology. We identified the top 200 manufacturing accounts, researched their current IT infrastructure through secondary signals, and crafted personalized messaging highlighting specific integration use-cases. Through executive cold-calling and LinkedIn social selling, we secured high-level introductory briefings."
    },
    {
      id: "engineering-referral",
      title: "Engineering Service Company Reducing Referral Dependence",
      sector: "Industrial Services",
      icon: <Users className="w-5 h-5 text-[#0B7C86]" />,
      imageId: "work-engineering-referral",
      scope: "A specialized engineering consulting firm had hit a growth plateau due to reliance on word-of-mouth referrals. They lacked an internal sales function. MOTSB2B acted as their full outsourced sales development team. We defined their Ideal Customer Profile (ICP) for new plant expansions and modernization projects. By monitoring industry news for expansion signals and reaching out directly to project directors, we created a proactive, predictable flow of initial consultations, completely separating their growth from passive referrals."
    }
  ];

  return (
    <>
      <SEO 
        title="Our Work & Capabilities"
        description="Real market development outcomes. See how we execute B2B sales pipelines for industrial and technology companies."
        canonical="/work"
      />
      
      <ConsultationModal open={modalOpen} onOpenChange={setModalOpen} />

      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-balance">
            Real Market Development Outcomes
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg text-white/70 max-w-2xl mx-auto">
            At launch, client references are available through direct discussion. The engagements below illustrate the methodology and scope we support.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div 
              key={study.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Card className="overflow-hidden p-2 bg-[#0A1628]/50">
                  <div className="aspect-[16/9] rounded-lg overflow-hidden relative">
                    <ThemedImage imageId={study.imageId} alt={study.title} className="w-full h-full" />
                  </div>
                </Card>
              </div>
              
              <div className={`lg:col-span-5 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142E47] border border-[#1F5E99]/30 text-xs font-semibold text-white">
                  {study.icon}
                  {study.sector}
                </div>
                <h2 className="text-3xl font-display font-bold leading-tight">{study.title}</h2>
                <div className="h-px w-12 bg-[#0B7C86] my-6"></div>
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold tracking-widest uppercase text-white/50">Methodology & Scope</h4>
                  <p className="text-white/70 leading-relaxed">
                    {study.scope}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Qualification Framework Band */}
      <section className="py-24 px-6 bg-[#0A1628]/80 border-t border-[#142E47]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold mb-4">The Qualification Pipeline</h2>
            <p className="text-white/70">How we move a market from cold to closed.</p>
          </div>

          <div className="relative">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-[#142E47] -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative z-10">
              {COMPANY_DATA.QUALIFICATION_FRAMEWORK.map((stage, i) => (
                <div key={i} className="bg-[#050B16] border border-[#142E47] rounded-lg p-6 text-center space-y-3 relative group hover:border-[#1F5E99]/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-[#142E47] text-[#0B7C86] text-sm font-mono flex items-center justify-center mx-auto group-hover:bg-[#1F5E99] group-hover:text-white transition-colors">
                    {i + 1}
                  </div>
                  <h4 className="font-display font-semibold text-sm uppercase tracking-wider">{stage.stage}</h4>
                  <p className="text-xs text-white/50">{stage.def}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl font-display font-bold">Ready to build your pipeline?</h2>
          <Button onClick={() => setModalOpen(true)} size="lg" className="w-full sm:w-auto">
            Discuss Your Sales Challenge
          </Button>
        </div>
      </section>
    </>
  );
}
