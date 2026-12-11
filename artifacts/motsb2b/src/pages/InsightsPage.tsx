import { SEO } from "@/components/shared/SEO";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { Target, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export const posts = [
  {
    slug: "b2b-marketing-strategy",
    title: "B2B marketing strategy",
    excerpt: "Build a B2B marketing strategy with practical guidance on audience, positioning, channel choices, budget, measurement, and a focused first 90 days.",
    date: "2026-12-11",
    category: "Guide",
    readTime: "7 min read",
    icon: Target,
    image: "insight-lead-gen-guide",
  },
  {
    slug: "how-to-evaluate-b2b-vendors",
    title: "how to evaluate b2b vendors",
    excerpt: "Learn how to evaluate b2b vendors with a practical checklist covering requirements, total costs, references, risk, and scoring.",
    date: "2026-12-10",
    category: "Guide",
    readTime: "5 min read",
    icon: Target,
    image: "insight-lead-gen-guide",
  },
  {
    slug: "b2b-lead-generation-india-guide",
    title: "B2B Lead Generation in India: A Practical Guide for Manufacturers and Engineering Companies",
    excerpt: "Most Indian B2B companies treat lead generation as a contact database problem. It is not. This guide explains why qualified market development produces better pipeline outcomes than raw contact lists.",
    date: "2025-07-15",
    category: "Lead Generation",
    readTime: "9 min read",
    icon: Target,
    image: "insight-lead-gen-guide"
  },
  {
    slug: "account-based-marketing-industrial-companies",
    title: "Account-Based Marketing for Industrial Companies: A Step-by-Step Approach",
    excerpt: "ABM is not just for SaaS. Industrial and engineering companies benefit significantly from account-specific targeting and personalised outreach. Here is how to implement it practically.",
    date: "2025-07-28",
    category: "ABM",
    readTime: "11 min read",
    icon: Building2,
    image: "insight-abm-industrial"
  },
  {
    slug: "outsourced-sales-team-india",
    title: "When to Outsource Your Sales Team: A Decision Framework for Indian B2B Companies",
    excerpt: "Building an internal sales function is expensive and slow. Outsourcing works — if the scope, qualification criteria, and accountability structure are right. This framework helps you decide.",
    date: "2025-08-01",
    category: "Sales Outsourcing",
    readTime: "8 min read",
    icon: Users,
    image: "insight-outsourced-sales"
  },
];

export default function InsightsPage() {
  return (
    <>
      <SEO 
        title="Insights & Expertise"
        description="Read our latest articles on B2B lead generation, account-based marketing, and sales outsourcing for Indian companies."
        canonical="/insights"
      />

      <section className="pt-24 pb-20 px-6 border-b border-[#142E47]/30 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight">
            Commercial Insights
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg text-white/70 max-w-2xl mx-auto">
            Practical strategies for B2B market development, pipeline generation, and sales execution in India.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <motion.div 
                key={post.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full flex flex-col overflow-hidden group">
                  <Link href={`/insights/${post.slug}`} className="block relative aspect-[16/9] overflow-hidden">
                    <ThemedImage 
                      imageId={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 left-4 bg-[#0B7C86] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                      {post.category}
                    </div>
                  </Link>
                  <CardContent className="p-6 flex flex-col flex-grow bg-[#0A1628]">
                    <div className="flex items-center gap-4 text-xs text-white/50 font-mono mb-4">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <Link href={`/insights/${post.slug}`}>
                      <h3 className="text-xl font-display font-semibold mb-3 hover:text-[#0B7C86] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-white/60 mb-6 flex-grow leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="pt-4 border-t border-[#142E47] mt-auto">
                      <Link href={`/insights/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-[#1F5E99] hover:text-[#0B7C86] transition-colors">
                        Read Article <span className="ml-2">→</span>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
