import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function ServicesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeService, setActiveService] = useState("");

  const handleOpenModal = (serviceName: string) => {
    setActiveService(serviceName);
    setModalOpen(true);
  };

  return (
    <>
      <SEO 
        title="B2B Commercial Services"
        description="End-to-End B2B Commercial Execution. Market research, targeted outreach, ABM, and sales outsourcing."
        canonical="/services"
      />
      
      <ConsultationModal open={modalOpen} onOpenChange={setModalOpen} defaultService={activeService} />

      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight">
            Complete B2B Commercial Execution
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg text-white/70 max-w-2xl mx-auto">
            From market research to qualified meetings. We build the engine that drives your revenue growth.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          {COMPANY_DATA.SERVICES.map((service, index) => (
            <motion.div 
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="text-xs font-semibold tracking-widest uppercase text-[#0B7C86] mb-4">Service</div>
                <h2 className="text-3xl font-display font-bold mb-6">{service.name}</h2>
                <p className="text-lg text-white/70 leading-relaxed mb-8">{service.desc}</p>
                
                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">What's Included</h4>
                    <ul className="space-y-2 text-white/60">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99]" /> Custom execution strategy</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99]" /> Dedicated account management</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#1F5E99]" /> Weekly MIS reporting</li>
                    </ul>
                  </div>
                </div>

                <Button onClick={() => handleOpenModal(service.name)} variant="outline">
                  Explore {service.name}
                </Button>
              </div>

              <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <Card className="overflow-hidden border-[#142E47] p-2 bg-[#050B16]">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden relative">
                    <ThemedImage 
                      imageId={`service-${service.id}`} 
                      alt={service.name} 
                      className="w-full h-full" 
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-lg pointer-events-none" />
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 px-6 bg-[#0A1628]/50 border-t border-[#142E47]/30">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold mb-4">MOTSB2B vs. Database Vendors</h2>
            <p className="text-white/70">Why custom market development outperforms generic contact lists.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#050B16] border border-[#142E47] rounded-xl p-8 space-y-6">
              <h3 className="text-xl font-display font-semibold text-white/50 text-center pb-4 border-b border-[#142E47]">Standard Database Vendor</h3>
              <ul className="space-y-4 text-white/60">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span> Outdated, unverified contact data
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span> No assessment of buying intent
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span> You still have to do all the outreach
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span> High bounce rates risk your domain
                </li>
              </ul>
            </div>

            <div className="bg-[#050B16] border border-[#1F5E99]/50 rounded-xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1F5E99] blur-[100px] opacity-20" />
              <h3 className="text-xl font-display font-semibold text-[#0B7C86] text-center pb-4 border-b border-[#142E47]">MOTSB2B Market Development</h3>
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start gap-3">
                  <span className="text-[#0B7C86] mt-1">✓</span> Bespoke research matching your exact ICP
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0B7C86] mt-1">✓</span> Human-qualified interest and timing
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0B7C86] mt-1">✓</span> End-to-end execution of the campaign
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0B7C86] mt-1">✓</span> Delivery of booked, qualified appointments
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
