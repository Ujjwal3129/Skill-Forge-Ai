import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Problems from "./pages/Problems";
import Aptitude from "./pages/Aptitude";
import AptitudeQuestion from "./pages/AptitudeQuestion";
import Editor from "./pages/Editor";
import NotFound from "./pages/NotFound";
import Roadmap from "./pages/Roadmap";
import MockInterview from "./components/communication/MockInterview";
import AIChatbot from "./components/AIChatbot";
import ProtectedRoute from "./components/ProtectedRoute";
import { ProgressProvider } from "@/contexts/ProgressContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <ProgressProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/problems" element={<Problems />} />
                <Route path="/aptitude" element={<Aptitude />} />
                <Route path="/aptitude/:id" element={<AptitudeQuestion />} />
                <Route path="/editor/:problemId" element={<Editor />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/communication" element={<MockInterview />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
            <AIChatbot />
          </BrowserRouter>
        </ProgressProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
