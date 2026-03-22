import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ThankYou from "./pages/ThankYou";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Assistenza from "./pages/Assistenza";
import AssistenzaThankYou from "./pages/AssistenzaThankYou";
import NotFound from "./pages/NotFound";
import PagamentoSitoWeb from "./pages/PagamentoSitoWeb";
import PagamentoSitoPremium from "./pages/PagamentoSitoPremium";
import PagamentoGrazie from "./pages/PagamentoGrazie";
import Pagamenti from "./pages/Pagamenti";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/grazie" element={<ThankYou />} />
          <Route path="/assistenza" element={<Assistenza />} />
          <Route path="/assistenza/grazie" element={<AssistenzaThankYou />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/pagamento/sito-web" element={<PagamentoSitoWeb />} />
          <Route path="/pagamento/sito-premium" element={<PagamentoSitoPremium />} />
          <Route path="/pagamento/grazie" element={<PagamentoGrazie />} />
          <Route path="/pagamenti" element={<Pagamenti />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
