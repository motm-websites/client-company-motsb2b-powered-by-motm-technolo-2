import { SEO } from "@/components/shared/SEO";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { MapPin, Mail, Phone, Building } from "lucide-react";
import { PROJECT_ID } from "@/config/site";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://studio.b2botix.ai/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: PROJECT_ID,
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          message: JSON.stringify({
            website: data.website,
            industry: data.industry,
            product: data.product,
            targetMarket: data.targetMarket,
            challenge: data.challenge,
            method: data.method,
            revenue: data.revenue
          }, null, 2)
        })
      });

      if (!response.ok) throw new Error("Failed to submit");
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <>
      <SEO 
        title="Contact Us"
        description="Start a conversation about your B2B pipeline. Speak with our experts about market development for your company."
        canonical="/contact"
      />

      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight">
            Start a Conversation About Your B2B Pipeline
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg text-white/70 max-w-2xl mx-auto">
            Tell us about your product, target industry and sales objective. We will outline a practical market-development approach.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h3 className="text-xl font-display font-semibold mb-6">Contact Information</h3>
              <div className="space-y-6 text-white/70">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#0B7C86] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-sm mt-1">Placeholder visible only in development.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#0B7C86] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <p className="text-sm mt-1">Placeholder visible only in development.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Building className="w-5 h-5 text-[#0B7C86] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-white">Office</p>
                    <p className="text-sm mt-1">India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0A1628] border border-[#142E47] rounded-xl space-y-4">
              <p className="text-sm font-semibold text-[#0B7C86] uppercase tracking-wider">Response Time</p>
              <p className="text-white/80">We typically review all inquiries and respond with actionable next steps within one business day.</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[#0A1628]/50 border border-[#142E47] rounded-xl p-8 md:p-12">
              {status === "success" ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#0B7C86]/20 flex items-center justify-center mx-auto text-[#0B7C86]">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-display font-semibold">Inquiry Received</h3>
                  <p className="text-white/70">Thank you. We will be in touch within one business day to discuss your pipeline.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Name <span className="text-red-400">*</span></label>
                      <input required type="text" name="name" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Work Email <span className="text-red-400">*</span></label>
                      <input required type="email" name="email" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Phone <span className="text-red-400">*</span></label>
                      <input required type="tel" name="phone" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Company Name <span className="text-red-400">*</span></label>
                      <input required type="text" name="company" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Website</label>
                      <input type="url" name="website" placeholder="https://" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Industry</label>
                      <select name="industry" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors text-white">
                        <option value="">Select industry...</option>
                        {COMPANY_DATA.TARGET_INDUSTRIES.map(ind => (
                          <option key={ind.id} value={ind.name}>{ind.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-white/80 font-medium">Current Sales Challenge</label>
                    <select name="challenge" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors text-white">
                      <option value="">Select primary challenge...</option>
                      {COMPANY_DATA.PAIN_POINTS.map(pt => (
                        <option key={pt.id} value={pt.title}>{pt.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-white/80 font-medium">Additional Details (Product/Service/Target Market)</label>
                    <textarea name="product" rows={4} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors resize-none"></textarea>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Revenue Range (Optional)</label>
                      <select name="revenue" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors text-white">
                        <option value="">Select range...</option>
                        <option value="Under ₹1 Cr">Under ₹1 Cr</option>
                        <option value="₹1–5 Cr">₹1–5 Cr</option>
                        <option value="₹5–25 Cr">₹5–25 Cr</option>
                        <option value="₹25–100 Cr">₹25–100 Cr</option>
                        <option value="Above ₹100 Cr">Above ₹100 Cr</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/80 font-medium">Preferred Contact Method</label>
                      <select name="method" className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors text-white">
                        <option value="Email">Email</option>
                        <option value="Phone">Phone</option>
                        <option value="WhatsApp">WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  {status === "error" && (
                    <p className="text-red-400 text-sm">An error occurred. Please try again.</p>
                  )}

                  <Button type="submit" size="lg" className="w-full md:w-auto" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending..." : "Request Consultation"}
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
  );
}
