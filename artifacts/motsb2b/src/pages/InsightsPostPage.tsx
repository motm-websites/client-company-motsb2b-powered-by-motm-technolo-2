import { useRoute } from "wouter";
import { SEO } from "@/components/shared/SEO";
import { posts } from "./InsightsPage";
import { ThemedImage } from "@/components/shared/ThemedImage";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/shared/ConsultationModal";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import NotFound from "./not-found";

export default function InsightsPostPage() {
  const [match, params] = useRoute("/insights/:slug");
  const [modalOpen, setModalOpen] = useState(false);

  if (!match || !params?.slug) return <NotFound />;

  const post = posts.find(p => p.slug === params.slug);
  if (!post) return <NotFound />;

  // Generate basic JSON-LD FAQ schema for the post
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is the main challenge with ${post.category.toLowerCase()} in India?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The primary challenge is relying on unverified databases rather than conducting bespoke market research to identify true intent."
        }
      },
      {
        "@type": "Question",
        "name": `How does MOTSB2B handle ${post.category.toLowerCase()}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We deploy a human-in-the-loop methodology that combines AI data processing with professional executive outreach to secure qualified appointments."
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title={post.title}
        description={post.excerpt}
        canonical={`/insights/${post.slug}`}
      />
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>

      <ConsultationModal open={modalOpen} onOpenChange={setModalOpen} />

      <article className="pb-24">
        {/* Banner */}
        <div className="w-full h-[40vh] md:h-[50vh] relative border-b border-[#142E47]">
          <ThemedImage imageId={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-[#050B16]/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 -mt-32 relative z-10">
          <Link href="/insights" className="inline-flex items-center text-sm font-semibold text-white/50 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
          </Link>

          <div className="bg-[#0A1628] border border-[#142E47] rounded-xl p-8 md:p-12 shadow-2xl mb-12">
            <div className="flex flex-wrap items-center gap-4 text-sm font-mono mb-6">
              <span className="bg-[#0B7C86] text-white px-3 py-1 rounded-full font-sans font-bold uppercase tracking-wider text-xs">{post.category}</span>
              <span className="text-white/50">{post.date}</span>
              <span className="text-white/50">•</span>
              <span className="text-white/50">{post.readTime}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight mb-8">
              {post.title}
            </h1>
            
            <p className="text-xl text-white/80 leading-relaxed font-medium">
              {post.excerpt}
            </p>
          </div>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-[#1F5E99] prose-p:text-white/70">
            <h2>The Core Challenge</h2>
            <p>
              In the Indian B2B landscape, especially within manufacturing, engineering, and industrial services, 
              companies often mistake contact acquisition for pipeline generation. Buying a list of 10,000 emails 
              does not equate to 10,000 leads. It simply equates to data—most of which is outdated, irrelevant, 
              or completely misaligned with your Ideal Customer Profile (ICP).
            </p>
            <p>
              True market development requires a shift from volume-based spam to precision-engineered outreach.
            </p>

            <h2>Methodology Over Metrics</h2>
            <p>
              A robust B2B engine isn't built on vanity metrics like open rates or impressions. It is built on 
              qualified conversations. To achieve this, companies must adopt a structured framework:
            </p>
            <ul>
              <li><strong>Deep ICP Definition:</strong> Knowing exactly which plant managers, engineering heads, or CIOs hold the budget.</li>
              <li><strong>Bespoke Data Engineering:</strong> Building lists manually based on specific buying signals (e.g., new facility expansion).</li>
              <li><strong>Multichannel Execution:</strong> Coordinating emails, executive cold calls, and LinkedIn touchpoints seamlessly.</li>
            </ul>

            <h2>The Role of Human Judgment</h2>
            <p>
              While automation provides speed, human SDRs (Sales Development Representatives) provide the judgment 
              necessary to navigate complex organizational structures. A machine can send an email, but a trained 
              professional is required to overcome an objection from a procurement director on a cold call.
            </p>

            <div className="my-12 p-8 bg-[#050B16] border-l-4 border-[#0B7C86] rounded-r-xl">
              <h3 className="text-xl font-display font-bold mb-4 mt-0">Frequently Asked Questions</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-base font-bold text-white mb-2">What is the main challenge with {post.category.toLowerCase()} in India?</h4>
                  <p className="text-sm text-white/70 m-0">The primary challenge is relying on unverified databases rather than conducting bespoke market research to identify true intent.</p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-2">How does MOTSB2B handle {post.category.toLowerCase()}?</h4>
                  <p className="text-sm text-white/70 m-0">We deploy a human-in-the-loop methodology that combines AI data processing with professional executive outreach to secure qualified appointments.</p>
                </div>
              </div>
            </div>

            <h2>Conclusion</h2>
            <p>
              Building a predictable sales pipeline is an engineering problem. It requires inputs (research), 
              processes (outreach and qualification), and outputs (meetings). By treating sales development as 
              a dedicated function—whether internal or outsourced—Indian B2B companies can break free from 
              referral dependence and control their growth.
            </p>
          </div>

          <div className="mt-16 pt-12 border-t border-[#142E47] text-center">
            <h3 className="text-2xl font-display font-bold mb-6">Need help implementing this?</h3>
            <Button onClick={() => setModalOpen(true)} size="lg">
              Discuss Your Pipeline Strategy
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
