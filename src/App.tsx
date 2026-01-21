import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Consulta from "./pages/Consulta";
import ProcessoDetalhe from "./pages/ProcessoDetalhe";
import Monitoramento from "./pages/Monitoramento";
import Jurisprudencia from "./pages/Jurisprudencia";
import Diarios from "./pages/Diarios";
import Pessoas from "./pages/Pessoas";
import Alertas from "./pages/Alertas";
import Favoritos from "./pages/Favoritos";
import Relatorios from "./pages/Relatorios";
import Admin from "./pages/Admin";
import Configuracoes from "./pages/Configuracoes";
import Perfil from "./pages/Perfil";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/consulta" element={<Consulta />} />
          <Route path="/processo/:id" element={<ProcessoDetalhe />} />
          <Route path="/monitoramento" element={<Monitoramento />} />
          <Route path="/jurisprudencia" element={<Jurisprudencia />} />
          <Route path="/diarios" element={<Diarios />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/alertas" element={<Alertas />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
