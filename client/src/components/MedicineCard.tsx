import { Link } from "wouter";
import { ArrowRight, Pill, AlertCircle, Users } from "lucide-react";
import { motion } from "framer-motion";
import type { MedicineResponse } from "@shared/routes";

interface MedicineCardProps {
  medicine: MedicineResponse;
  index?: number;
}

export function MedicineCard({ medicine, index = 0 }: MedicineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="h-full"
    >
      <Link href={`/medicine/${medicine.id}`} className="block h-full group no-underline">
        <div className="
          h-full bg-white rounded-2xl overflow-hidden
          border border-slate-100 shadow-sm
          hover:shadow-xl hover:-translate-y-1 hover:border-primary/20
          transition-all duration-300 ease-out
          flex flex-col
        ">
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Pill className="w-6 h-6" />
              </div>
              <div className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Rx Info
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
              {medicine.name}
            </h3>
            
            <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
              {medicine.description}
            </p>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span className="line-clamp-1">{medicine.uses}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Users className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="truncate">{medicine.ageGroups}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-50 px-6 py-3 flex items-center justify-between group-hover:bg-blue-50/50 transition-colors">
            <span className="text-sm font-medium text-slate-500 group-hover:text-primary transition-colors">View Details</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
