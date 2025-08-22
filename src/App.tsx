import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import Layout from "./components/Layout";
import LandingPage from "./components/LandingPage";
import Home from "./pages/Home";
import Checklist from "./pages/Checklist";
import Currency from "./pages/Currency";
import Destinations from "./pages/Destinations";
import Planning from "./pages/Planning";
import CountryDetail from "./pages/CountryDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="checklist" element={<Checklist />} />
              <Route path="currency" element={<Currency />} />
              <Route path="destinations" element={<Destinations />} />
              <Route path="destinations/:countryId" element={<CountryDetail />} />
              <Route path="planning" element={<Planning />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
