import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-[#050B16] px-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="w-20 h-20 rounded-full bg-[#142E47] flex items-center justify-center mx-auto text-[#0B7C86]">
          <AlertCircle size={40} />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-display font-bold tracking-tight">404 - Not Found</h1>
          <p className="text-lg text-white/60">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <Link href="/">
          <Button size="lg" className="w-full sm:w-auto">Return to Homepage</Button>
        </Link>
      </div>
    </div>
  );
}
