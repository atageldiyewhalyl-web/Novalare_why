import { FeatureCard } from "./components/FeatureCard";
import { TrendingDown, Clock, Users, Target } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";

export default function App() {
  const features = [
    {
      icon: TrendingDown,
      title: "40-70% Cost Reduction",
      description: "Significantly reduce operational costs by automating routine tasks and improving efficiency.",
      metric: "Average 60% savings in first year",
    },
    {
      icon: Clock,
      title: "24/7 Operations",
      description: "AI systems work around the clock, providing continuous service without breaks or downtime.",
      metric: "100% uptime guaranteed",
    },
    {
      icon: Users,
      title: "Enhanced Customer Experience",
      description: "Faster response times and personalized interactions lead to higher customer satisfaction.",
      metric: "85% improvement in satisfaction scores",
    },
    {
      icon: Target,
      title: "Instant Time Savings",
      description: "Eliminate data entry, sorting, and manual document handling.",
      metric: "Recover 5-10 hours per employee every week.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Show each card for 4 seconds, then move to next
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [features.length]);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent" />
        <div className="relative max-w-[1120px] mx-auto px-8 py-32 sm:py-40">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white whitespace-nowrap">
              Why choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-500 to-pink-400 gradient-animate" style={{textShadow: '0 0 20px rgba(236, 72, 153, 0.3), 0 0 40px rgba(168, 85, 247, 0.2)'}}>Novalare</span>?
            </h1>
            <p className="text-2xl sm:text-3xl text-slate-400 max-w-3xl mx-auto tracking-tight">
              Your processes, rebuilt for speed and clarity..
            </p>
          </div>
        </div>
      </div>

      {/* Centered Card Carousel */}
      <div className="max-w-[1200px] mx-auto px-8 pb-32 flex items-center justify-center min-h-[500px]">
        <div className="w-full max-w-[900px]">
          <AnimatePresence mode="wait">
            {features.map((feature, index) => (
              currentIndex === index && (
                <FeatureCard key={index} {...feature} index={index} />
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}