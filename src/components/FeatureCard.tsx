import { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  metric: string;
  index: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  metric,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -50 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      {/* Card */}
      <div className="relative h-full bg-gradient-to-b from-neutral-900 to-neutral-950 backdrop-blur-xl rounded-3xl p-16 border border-neutral-800/30 transition-all duration-500 group-hover:border-neutral-700/40 group-hover:shadow-2xl group-hover:shadow-black/30 overflow-hidden">
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/10 via-transparent to-neutral-900/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-3xl" />

        <div className="relative z-10 space-y-12">
          {/* Icon and Title Row */}
          <div className="flex items-center gap-6 mb-12">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center flex-shrink-0">
              <Icon className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-white text-4xl tracking-tight font-bold whitespace-nowrap">
              {title}
            </h3>
          </div>

          {/* Content */}
          <div className="space-y-8 flex-1 flex flex-col">
            <p className="text-slate-400 text-2xl leading-relaxed flex-1">
              {description}
            </p>

            {/* Metric */}
            <div className="pt-6">
              <p className="text-slate-300 text-xl">
                {metric}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}