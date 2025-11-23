import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Briefcase,
  Users,
  Settings,
  BarChart3,
  FileText,
  Info,
  Sparkles,
} from "lucide-react";
import sai_logo from "../assets/sai_logo.png";

export default function Sidebar() {
  const { pathname } = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={18} color="white" /> },
    // {
    //   name: "Jobs",
    //   path: "/jobs",
    //   icon: <Briefcase size={18} color="white" />,
    // },
    // {
    //   name: "Candidates",
    //   path: "/candidates",
    //   icon: <Users size={18} color="white" />,
    // },
    // { name: "Recruitment Setup", path: "/setup", icon: "⚙️" },
    // { name: "Analytics", path: "/analytics", icon: "📊" },
    {
      name: "Generate JD",
      path: "/generateJD",
      icon: <Sparkles size={18} color="white" />,
    },
    { name: "About", path: "/about", icon: <Info size={18} color="white" /> },
  ];

  return (
    <div className="w-32 h-screen bg-blue-600 text-white p-2 fixed left-0 top-0">
      {/* <div className="text-xl font-bold mb-8 tracking-wide">Selecta AI</div> */}
        <img src={sai_logo} alt="Logo" className="w-28 h-28 mt-[-25px]" />

      <ul className="space-y-1">
        {navItems.map((item) => (
          <li key={item.path} className="mb-4">
            <Link
              to={item.path}
              className={`flex flex-col items-center p-3 rounded-lg transition
                ${pathname === item.path ? "bg-blue-900" : "hover:bg-blue-800"}
              `}
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
