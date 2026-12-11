import { useState } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Route, Switch, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";

import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import IndustriesPage from "@/pages/IndustriesPage";
import WorkPage from "@/pages/WorkPage";
import ContactPage from "@/pages/ContactPage";
import InsightsPage from "@/pages/InsightsPage";
import InsightsPostPage from "@/pages/InsightsPostPage";
import NotFound from "@/pages/not-found";
import HowToEvaluateB2bVendorsPage from '@/pages/HowToEvaluateB2bVendorsPage';
import B2bMarketingStrategyPage from '@/pages/B2bMarketingStrategyPage';

const queryClient = new QueryClient();

function ScrollToTop() {
  const [pathname] = useState(window.location.pathname);
  // wouter doesn't have an easy scroll-to-top on navigation out of the box,
  // but we can implement a basic one.
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/industries" component={IndustriesPage} />
      <Route path="/work" component={WorkPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/insights" component={InsightsPage} />
      <Route path="/insights/how-to-evaluate-b2b-vendors" component={HowToEvaluateB2bVendorsPage} />
      <Route path="/insights/b2b-marketing-strategy" component={B2bMarketingStrategyPage} />
      <Route path="/insights/:slug" component={InsightsPostPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
          <div className="flex flex-col min-h-[100dvh]">
            <Navbar />
            <main className="flex-grow pt-[72px]">
              <Router />
            </main>
            <Footer />
          </div>
        </WouterRouter>
        <Toaster />
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
