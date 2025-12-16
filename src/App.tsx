import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import KaizenBoard from "./pages/KaizenBoard";
import CreateKaizen from "./pages/CreateKaizen";
import KaizenDetail from "./pages/KaizenDetail";
import FlowKaizen from "./pages/FlowKaizen";
import ProcessKaizen from "./pages/ProcessKaizen";
import ShopfloorDisplay from "./pages/ShopfloorDisplay";
import Admin from "./pages/Admin";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/board" element={<KaizenBoard />} />
            <Route path="/create" element={<CreateKaizen />} />
            <Route path="/kaizen/:id" element={<KaizenDetail />} />
            <Route path="/flow" element={<FlowKaizen />} />
            <Route path="/process" element={<ProcessKaizen />} />
            <Route path="/shopfloor" element={<ShopfloorDisplay />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
