import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { UserContext } from "../App";
import {
  HomeIcon,
  WrenchScrewdriverIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  MicrophoneIcon,
  LightBulbIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
  Cog8ToothIcon,
} from "@heroicons/react/24/outline";
import classNames from "classnames";

const LINKS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: HomeIcon,
    roles: ["Service Center Manager", "Customer Support", "Manufacturing Quality Engineer", "Security Analyst"]
  },
  {
    to: "/vehicles",
    label: "Vehicles & Health",
    icon: WrenchScrewdriverIcon,
    roles: ["Service Center Manager", "Customer Support"]
  },
  {
    to: "/appointments",
    label: "Appointments & Scheduling",
    icon: CalendarDaysIcon,
    roles: ["Service Center Manager", "Customer Support"]
  },
  {
    to: "/voice-agent",
    label: "Voice Agent Console",
    icon: MicrophoneIcon,
    roles: ["Customer Support"]
  },
  {
    to: "/rca-capa",
    label: "RCA / CAPA Insights",
    icon: LightBulbIcon,
    roles: ["Manufacturing Quality Engineer"]
  },
  {
    to: "/agent-orchestration",
    label: "Agent Orchestration",
    icon: ArrowPathIcon,
    roles: ["Service Center Manager"]
  },
  {
    to: "/security-ueba",
    label: "Security & UEBA",
    icon: ShieldCheckIcon,
    roles: ["Security Analyst"]
  },
  {
    to: "/settings",
    label: "Settings / About",
    icon: Cog8ToothIcon,
    roles: ["Service Center Manager", "Customer Support", "Manufacturing Quality Engineer", "Security Analyst"]
  }
];

const Sidebar: React.FC = () => {
  const { role } = useContext(UserContext);
  if (!role) return null;

  return (
    <aside className="hidden md:flex h-screen flex-col w-64 shrink-0 bg-white shadow-card z-30">
      <div className="flex items-center h-16 px-6 font-bold text-xl text-primary">
        <span className="font-extrabold tracking-wide">AURA</span>
      </div>
      <nav className="flex-1 flex flex-col gap-1 py-4">
        {LINKS.filter(l => l.roles.includes(role)).map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              classNames(
                "flex items-center px-6 py-3 rounded-l-lg gap-3 font-medium text-base hover:bg-accent transition",
                { "bg-accent text-primary": isActive, "text-gray-700": !isActive }
              )
            }
          >
            <link.icon className="w-5 h-5" />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
