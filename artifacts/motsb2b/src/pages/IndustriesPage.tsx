import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function IndustriesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState("");

  const handleOpenModal = (industryName: string) => {
    setActiveIndustry(industryName);
    setModalOpen(true);
  };

  return (
    <>
      <SEO 
        title="Industries We Serve"
        description="Sector-specific B2B market development for manufacturing, engineering, and industrial sectors."
        canonical="/industries"
      />
      
      <ConsultationModal open={modalOpen} onOpenChange={setModalOpen} defaultMessage={`I am interested in market development for the ${activeIndustry} sector.`} />

      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-balance">
            Sector-Specific Market Development
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg text-white/70 max-w-2xl mx-auto">
            We understand the technical nuances and buying committees in complex B2B industries.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COMPANY_DATA.TARGET_INDUSTRIES.map((industry) => (
              <motion.div 
                key={industry.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full flex flex-col overflow-hidden group">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <ThemedImage 
                      imageId={`industry-${industry.id}`} 
                      alt={industry.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-[#050B16]/20 to-transparent" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col bg-[#0A1628]/80 backdrop-blur-sm -mt-4 relative z-10">
                    <h3 className="text-xl font-display font-semibold mb-2">{industry.name}</h3>
                    <p className="text-sm text-white/60 mb-6 flex-grow">{industry.desc}</p>
                    <div className="space-y-4">
                      <div className="pt-4 border-t border-[#142E47]">
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Target Roles</p>
                        <p className="text-sm text-white/70">Plant Heads, Engineering Directors, Procurement Managers, C-Suite.</p>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleOpenModal(industry.name)}
                      >
                        Discuss {industry.name}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#0A1628]/50 border-t border-[#142E47]/30 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl font-display font-bold">Don't see your sector?</h2>
          <p className="text-white/70 text-lg">
            Our methodology applies to any high-ticket B2B sale with a definable target account list and multiple decision-makers.
          </p>
          <Button onClick={() => handleOpenModal("General")} size="lg">Request an Assessment</Button>
        </div>
      </section>
    </>
  );
}
