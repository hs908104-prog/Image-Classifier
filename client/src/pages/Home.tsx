import { useState } from "react";
import { useMedicines } from "@/hooks/use-medicines";
import { MedicineCard } from "@/components/MedicineCard";
import { SearchHeader } from "@/components/SearchHeader";
import { Stethoscope, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDebounce } from "@/hooks/use-debounce"; // We'll implement this hook locally if not needed often, but let's just use standard timeout for now or rely on fast backend

export default function Home() {
  const [query, setQuery] = useState("");
  const [ageGroup, setAgeGroup] = useState("all");
  
  // Simple debounce implementation or just pass directly if backend is fast. 
  // For a real app, I'd create a useDebounce hook, but let's keep it simple and responsive.
  const { data: medicines, isLoading, error } = useMedicines({ q: query, ageGroup: ageGroup === "all" ? undefined : ageGroup });

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <SearchHeader 
        query={query} 
        setQuery={setQuery} 
        ageGroup={ageGroup} 
        setAgeGroup={setAgeGroup} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-slate-500 font-medium">Searching medical database...</p>
            </motion.div>
          ) : error ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-red-50 rounded-3xl border border-red-100"
            >
              <p className="text-red-600 font-medium">Error loading medicines. Please try again.</p>
            </motion.div>
          ) : medicines?.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">No medicines found</h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                We couldn't find any medicines matching "{query}" {ageGroup !== 'all' ? `for ${ageGroup}s` : ''}. 
                Try checking the spelling or removing filters.
              </p>
              <button 
                onClick={() => { setQuery(""); setAgeGroup("all"); }}
                className="mt-6 px-6 py-2 bg-white border border-slate-300 rounded-full text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {medicines?.map((medicine, index) => (
                <MedicineCard key={medicine.id} medicine={medicine} index={index} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
