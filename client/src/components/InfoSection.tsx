import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface InfoSectionProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  variant?: "default" | "warning" | "danger" | "success";
  className?: string;
}

export function InfoSection({ icon: Icon, title, children, variant = "default", className = "" }: InfoSectionProps) {
  const variants = {
    default: "bg-white border-slate-100 shadow-sm",
    warning: "bg-amber-50/50 border-amber-100 shadow-sm",
    danger: "bg-red-50/50 border-red-100 shadow-sm",
    success: "bg-emerald-50/50 border-emerald-100 shadow-sm",
  };

  const iconColors = {
    default: "text-primary bg-primary/10",
    warning: "text-amber-600 bg-amber-100",
    danger: "text-red-600 bg-red-100",
    success: "text-emerald-600 bg-emerald-100",
  };

  return (
    <div className={`p-6 rounded-2xl border ${variants[variant]} ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2.5 rounded-xl ${iconColors[variant]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 font-display">{title}</h3>
      </div>
      <div className="text-slate-600 leading-relaxed pl-[3.25rem]">
        {children}
      </div>
    </div>
  );
}
