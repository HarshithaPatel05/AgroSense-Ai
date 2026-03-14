import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationsProvider } from "./contexts/AlertsContext";
import DashboardLayout from "./layouts/DashboardLayout";
import MainLayout from "./layouts/MainLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Lazy Pages
const LandingPage = lazy(() => import("./pages/LandingPage"));
const FarmerDashboard = lazy(() => import("./pages/FarmerDashboard/FarmerDashboard"));
const AICropAdvisor = lazy(() => import("./pages/AICopilot/AICopilot"));
const CropHealth = lazy(() => import("./pages/CropHealth/CropHealth"));
const Marketplace = lazy(() => import("./pages/Marketplace/Marketplace"));
const Finance = lazy(() => import("./pages/Finance/Finance"));
const Transport = lazy(() => import("./pages/Transport/Transport"));
const WeatherIntelligence = lazy(() => import("./pages/Analytics/Analytics"));
const Storage = lazy(() => import("./pages/Storage/Storage"));
const ProfilePage = lazy(() => import("./pages/Admin/Admin")); 
const SuperAdmin = lazy(() => import("./pages/Admin/SuperAdmin"));
const LoginPage = lazy(() => import("./pages/Auth/Login"));
const CommunityMap = lazy(() => import("./pages/Community/CommunityMap"));
const FPOPortal = lazy(() => import("./pages/FPOPortal/FPOPortal"));
const WasteManagement = lazy(() => import("./pages/WasteManagement/WasteManagement"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin"></div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
    },
  },
});

function App() {
  console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL);
  return (

    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NotificationsProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Routes */}
                <Route element={<MainLayout><Outlet /></MainLayout>}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                </Route>

                {/* Dashboard Routes (Protected) */}
                <Route element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <Outlet />
                    </DashboardLayout>
                  </ProtectedRoute>
                }>
                  <Route path="/dashboard" element={<FarmerDashboard />} />
                  <Route path="/health" element={<CropHealth />} />
                  <Route path="/ai" element={<AICropAdvisor />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/finance" element={<Finance />} />
                  <Route path="/transport" element={<Transport />} />
                  <Route path="/storage" element={<Storage />} />
                  <Route path="/weather" element={<WeatherIntelligence />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/community" element={<CommunityMap />} />
                  <Route path="/fpo" element={<FPOPortal />} />
                  <Route path="/waste" element={<WasteManagement />} />
                  <Route path="/admin" element={<SuperAdmin />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </NotificationsProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;