import { ChefHat } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="flex items-center select-none">
      <ChefHat aria-hidden className="mr-2 text-ember-400" size={27}/><span className="font-display text-xl font-semibold tracking-tight text-white">
        GiantBite<span className="text-ember-gradient">AI</span>
      </span>
    </Link>
  );
}
