import { useMedicine } from "@/hooks/use-medicines";
import { Link, useRoute } from "wouter";
import { 
  ArrowLeft, 
  Pill, 
  Activity, 
  AlertTriangle, 
  ShieldAlert, 
  GitBranch, 
  Clock,
  Stethoscope
} from "lucide-react";
import { InfoSection } from "@/components/InfoSection";
import { motion } from "framer-motion";

export default function MedicineDetails() {
  const [, params] = useRoute("/medicine/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { data: medicine, isLoading } = useMedicine(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-200 rounded-full mb-4"></div>
          <div className="h-6 w-48 bg-slate-200 rounded mb-2"></div>
          <div className="h-4 w-32 bg-slate-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Medicine Not Found</h2>
        <p className="text-slate-500 mb-6">The medicine you are looking for does not exist.</p>
        <Link href="/" className="text-primary font-medium hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Search
        </Link>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Header Banner */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Medicines
          </Link>
          <div className="text-sm text-slate-400 hidden sm:block">Reference ID: #{medicine.id.toString().padStart(6, '0')}</div>
        </div>
      </div>

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      >
        {/* Title Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="inline-flex p-4 rounded-2xl bg-blue-100/50 text-primary mb-6 shadow-inner">
            <Pill className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">{medicine.name}</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">{medicine.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {/* Key Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <InfoSection 
                icon={Stethoscope} 
                title="Primary Uses" 
                variant="default"
                className="h-full bg-blue-50/30 border-blue-100"
              >
                {medicine.uses}
              </InfoSection>
            </motion.div>

            <motion.div variants={itemVariants}>
              <InfoSection 
                icon={Clock} 
                title="Dosage Instructions" 
                variant="default"
                className="h-full bg-emerald-50/30 border-emerald-100"
              >
                {medicine.dosage}
              </InfoSection>
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <InfoSection icon={ShieldAlert} title="Precautions & Warnings" variant="warning">
              {medicine.precautions}
            </InfoSection>
          </motion.div>

          <motion.div variants={itemVariants}>
            <InfoSection icon={Activity} title="Possible Side Effects" variant="danger">
              {medicine.sideEffects}
            </InfoSection>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <InfoSection icon={GitBranch} title="Alternatives">
                <div className="flex flex-wrap gap-2">
                  {medicine.alternatives.split(',').map((alt, i) => (
                    <span key={i} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700 border border-slate-200">
                      {alt.trim()}
                    </span>
                  ))}
                </div>
              </InfoSection>
            </motion.div>

            <motion.div variants={itemVariants}>
              <InfoSection icon={AlertTriangle} title="Age Groups">
                <div className="flex flex-wrap gap-2">
                  {medicine.ageGroups.split(',').map((age, i) => (
                    <span key={i} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {age.trim()}
                    </span>
                  ))}
                </div>
              </InfoSection>
            </motion.div>
          </div>
        </div>
      </motion.main>

      <footer className="mt-20 py-12 bg-white border-t border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-slate-400 text-sm">
            Disclaimer: This information is for educational purposes only. Always consult a healthcare professional.
          </p>
        </div>
      </footer>
    </div>
  );
}
