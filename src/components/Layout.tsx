import React, { useContext } from "react";
import { UserContext } from "../App";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/vehicles": "Vehicles & Health",
  "/appointments": "Appointments & Scheduling",
  "/voice-agent": "Voice Agent Console",
  "/rca-capa": "RCA / CAPA Insights",
  "/orchestration": "Agent Orchestration",
  "/security": "Security & UEBA",
  "/settings": "Settings / About"
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role } = useContext(UserContext);
  const location = useLocation();
  const title = pageTitles[location.pathname] || "";

  return (
    <div className="flex min-h-screen bg-accent">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} />
        <main className="flex-1 p-4 bg-[rgb(252,252,249)] min-h-0">
          <div className="mx-auto max-w-7xl h-full">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
