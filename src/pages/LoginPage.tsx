import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

const roleOptions = [
  { label: "Service Center Manager", value: "Service Center Manager" },
  { label: "Customer Support / Contact Center Agent", value: "Customer Support" },
  { label: "Manufacturing Quality Engineer", value: "Manufacturing Quality Engineer" },
  { label: "Security Analyst (UEBA)", value: "Security Analyst" }
];

const LoginPage: React.FC = () => {
  const { setEmail, setRole } = useContext(UserContext);
  const [email, setEmailLocal] = useState("");
  const [role, setRoleLocal] = useState(roleOptions[0].value);
  const navigate = useNavigate();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setEmail(email);
    setRole(role as any);


    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-primary-light to-accent">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-card p-8 flex flex-col gap-8">
        <div className="flex flex-col gap-3 text-center">
          <div className="text-3xl font-black text-primary tracking-wider">AURA</div>
          <div className="text-gray-800 font-medium text-xl">Agentic AI for Predictive Maintenance</div>
          <ul className="space-y-1 text-gray-700 text-sm mt-1">
            <li>• Agentic AI for predictive maintenance</li>
            <li>• Voice-based customer engagement</li>
            <li>• Automated RCA/CAPA insights for manufacturing</li>
          </ul>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            required
            placeholder="Email"
            autoFocus
            className="px-4 py-2 border border-primary-light rounded focus:outline-primary bg-accent"
            value={email}
            onChange={e => setEmailLocal(e.target.value)}
          />
          <select
            value={role}
            className="p-2 border border-primary-light rounded bg-accent"
            onChange={e => setRoleLocal(e.target.value as any)}
          >
            {roleOptions.map(r => (
              <option value={r.value} key={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <button 
            type="submit" 
            className="w-full py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition shadow"
          >
            Enter Portal
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
