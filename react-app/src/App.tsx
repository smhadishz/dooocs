import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Product from "./pages/Product";
import Solutions from "./pages/Solutions";
import Templates from "./pages/Templates";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import DocsSite from "./pages/DocsSite";
import Docs from "./pages/Docs";
import Integrations from "./pages/Integrations";
import Resources from "./pages/Resources";
import Enterprise from "./pages/Enterprise";
import ContactSales from "./pages/ContactSales";
import BlogIframe from "./components/BlogIframe";

// Product pages
import Wiki from "./pages/Wiki";
import AI from "./pages/AI";
import Intake from "./pages/Intake";
import TimeTracking from "./pages/TimeTracking";

// Solutions pages
import Teams from "./pages/Teams";
import Startups from "./pages/Startups";

// Resources pages
import Help from "./pages/Help";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/product" element={<Product />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/docs/*" element={<DocsSite />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/enterprise" element={<Enterprise />} />
            <Route path="/contact-sales" element={<ContactSales />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/blog/*" element={<BlogIframe />} />
            
            {/* Product pages */}
            <Route path="/wiki" element={<Wiki />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/intake" element={<Intake />} />
            <Route path="/time-tracking" element={<TimeTracking />} />
            
            {/* Solutions pages */}
            <Route path="/teams" element={<Teams />} />
            <Route path="/startups" element={<Startups />} />
            
            {/* Resources pages */}
            <Route path="/help" element={<Help />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
