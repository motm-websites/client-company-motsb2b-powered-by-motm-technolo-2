import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { COMPANY_DATA } from "@/data/company";
import { PROJECT_ID } from "@/config/site";

interface ConsultationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMessage?: string;
  defaultService?: string;
}

export function ConsultationModal({ open, onOpenChange, defaultMessage = "", defaultService = "" }: ConsultationModalProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    message: defaultMessage || (defaultService ? `I am interested in ${defaultService}.` : "")
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://studio.b2botix.ai/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: PROJECT_ID,
          ...formData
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-[#0A1628] border border-[#142E47] text-white">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">B2B Pipeline Consultation</DialogTitle>
          <DialogDescription className="text-white/60">
            Tell us about your sales objective. We will outline a practical market-development approach.
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#0B7C86]/20 flex items-center justify-center mx-auto text-[#0B7C86]">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 className="text-xl font-semibold font-display">Thank You</h3>
            <p className="text-white/70">Your request has been received. We will be in touch within one business day.</p>
            <Button onClick={() => onOpenChange(false)} className="mt-4">Close</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-white/80 font-medium">Name <span className="text-red-400">*</span></label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/80 font-medium">Work Email <span className="text-red-400">*</span></label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-white/80 font-medium">Company <span className="text-red-400">*</span></label>
                <input required type="text" name="company" value={formData.company} onChange={handleChange} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/80 font-medium">Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-white/80 font-medium">Industry</label>
              <select name="industry" value={formData.industry} onChange={handleChange} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors text-white">
                <option value="">Select industry...</option>
                {COMPANY_DATA.TARGET_INDUSTRIES.map(ind => (
                  <option key={ind.id} value={ind.name}>{ind.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-white/80 font-medium">Message / Context</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows={3} className="w-full bg-[#050B16] border border-[#142E47] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1F5E99] transition-colors resize-none"></textarea>
            </div>

            {status === "error" && (
              <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
            )}

            <Button type="submit" className="w-full mt-2" disabled={status === "submitting"}>
              {status === "submitting" ? "Submitting..." : "Submit Request"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
