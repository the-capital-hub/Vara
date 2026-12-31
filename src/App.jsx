
import React from "react";
import { Route, Routes } from "react-router-dom";

// Public Website Components
import Navbar from "./components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import Footer from "./components/Footer/Footer";
import VaraIntro from "./components/VaraIntro/VaraIntro";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

// Public Pages
import About from "./Pages/About/About";
import Services from "./Pages/Services/Services";
import Contact from "./Pages/Contact/Contact";
import DiscussProject from "./Pages/DiscussProject/DiscussProject";
import Projects from "./Pages/Projects/Projects";

// Project Detail Pages
import ArunResidence from "./Pages/Projects/ArunResidence/ArunResidence";
import KavithaResidence from "./Pages/Projects/KavithaResidence/KavithaResidence";
import SharmaResidence from "./Pages/Projects/SharmaResidence/SharmaResidence";
import MohanrajResidence from "./Pages/Projects/MohanrajResidence/MohanrajResidence";
import RamkumarResidence from "./Pages/Projects/RamkumarResidence/RamkumarResidence";
import SivachandranResidence from "./Pages/Projects/SivachandranResidence/SivachandranResidence";
import EaswaranFoodCourt from "./Pages/Projects/EaswaranFoodCourt/EaswaranFoodCourt";

// Authentication
import Login from "./Pages/Auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

// Dashboard
import PortalHome from "./dashboard/PortalHome";
import AdminDashboard from "./dashboard/admin/AdminDashboard";
import ManagementPage from "./dashboard/admin/ManagementPage";
import ProjectManagementPage from "./dashboard/admin/ProjectManagementPage";
import TaskCalendarPage from "./dashboard/admin/TaskCalendarPage";

// Admin Documents Management
import Documents from "./dashboard/admin/Documents";

// Shared Documents Page
import DocumentsPage from "./dashboard/shared/DocumentsPage";

// Public Website Layout
function PublicLayout() {
  return (
    <VaraIntro>
      <Navbar />

      <ScrollToTop />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/projects" element={<Projects />} />

          {/* Project Detail Pages */}
          <Route
            path="/projects/arun-residence"
            element={<ArunResidence />}
          />

          <Route
            path="/projects/kavitha-residence"
            element={<KavithaResidence />}
          />

          <Route
            path="/projects/sharma-residence"
            element={<SharmaResidence />}
          />

          <Route
            path="/projects/mohanraj-residence"
            element={<MohanrajResidence />}
          />

          <Route
            path="/projects/ramkumar-residence"
            element={<RamkumarResidence />}
          />

          <Route
            path="/projects/sivachandran-residence"
            element={<SivachandranResidence />}
          />

          <Route
            path="/projects/easwaran-kovil-bridge-food-court"
            element={<EaswaranFoodCourt />}
          />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/discuss-project"
            element={<DiscussProject />}
          />
        </Routes>

        <WhatsAppButton />
      </main>

      <Footer />
    </VaraIntro>
  );
}

// Login Route
function LoginRoute() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="vara-auth-loading">
        Checking your session…
      </div>
    );
  }

  return <Login />;
}

// Main App
export default function App() {
  return (
    <Routes>

      {/* Authentication */}
      <Route
        path="/login"
        element={<LoginRoute />}
      />

      {/* Admin Dashboard */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["super_admin", "admin"]}
          />
        }
      >
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* Client Management */}
        <Route
          path="/admin/clients"
          element={<ManagementPage type="clients" />}
        />

        {/* Team Management */}
        <Route
          path="/admin/team"
          element={<ManagementPage type="team" />}
        />

        {/* Project Management */}
        <Route
          path="/admin/projects"
          element={<ProjectManagementPage />}
        />

        {/* Task Management */}
        <Route
          path="/admin/tasks"
          element={<TaskCalendarPage />}
        />

        {/* Calendar */}
        <Route
          path="/admin/calendar"
          element={<TaskCalendarPage />}
        />

        {/* Admin Documents and Media */}
        <Route
          path="/admin/documents"
          element={<Documents />}
        />
      </Route>

      {/* Team Portal */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["team"]}
          />
        }
      >
        <Route
          path="/team"
          element={
            <PortalHome title="Team Workspace" />
          }
        />

        {/* Existing Team Documents */}
        <Route
          path="/team/documents"
          element={<DocumentsPage />}
        />
      </Route>

      {/* Client Portal */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["client"]}
          />
        }
      >
        <Route
          path="/client"
          element={
            <PortalHome title="Client Portal" />
          }
        />

        {/* Existing Client Documents */}
        <Route
          path="/client/documents"
          element={<DocumentsPage />}
        />
      </Route>

      {/* Public Website */}
      <Route
        path="/*"
        element={<PublicLayout />}
      />

    </Routes>
  );
}
