import React, { useContext } from "react";
import { UserContext } from "../App";
import { UserCircleIcon } from "@heroicons/react/24/solid";

const roleOptions = [
  "Service Center Manager",
  "Customer Support",
  "Manufacturing Quality Engineer",
  "Security Analyst"
];

const TopBar: React.FC<{ title: string }> = ({ title }) => {
  const { role, setRole, email } = useContext(UserContext);

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white shadow-card z-10">
      <div className="font-semibold text-xl tracking-tight text-primary">
        {title}
      </div>
      <div className="flex items-center gap-4">
        <select
          className="bg-accent px-3 py-1.5 rounded-lg border border-primary text-primary font-medium"
          value={role}
          onChange={e => setRole(e.target.value as any)}
        >
          {roleOptions.map(r => (
            <option value={r} key={r}>
              {r}
            </option>
          ))}
        </select>
        <div title={email}>
          <UserCircleIcon className="w-8 h-8 text-primary" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
