import { Search, X } from "lucide-react";

interface SearchHeaderProps {
  query: string;
  setQuery: (q: string) => void;
  ageGroup: string;
  setAgeGroup: (g: string) => void;
}

export function SearchHeader({ query, setQuery, ageGroup, setAgeGroup }: SearchHeaderProps) {
  return (
    <div className="relative py-16 md:py-24 overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[120%] bg-gradient-to-tr from-blue-100/30 to-transparent rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[100%] bg-gradient-to-bl from-cyan-100/30 to-transparent rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
          Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Medicine</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Reliable, up-to-date information on dosages, side effects, and precautions for thousands of medicines.
        </p>

        <div className="bg-white p-4 rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-200/60 max-w-3xl mx-auto backdrop-blur-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by medicine name (e.g. Paracetamol)..."
                className="w-full pl-12 pr-10 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium text-slate-900 placeholder:text-slate-400"
              />
              {query && (
                <button 
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="md:w-48">
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border-r-[16px] border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium text-slate-600 cursor-pointer appearance-none"
                style={{ backgroundImage: 'none' }} 
              >
                <option value="all">All Ages</option>
                <option value="Child">Child</option>
                <option value="Adult">Adult</option>
                <option value="Elderly">Elderly</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
