import { AppMockup } from "@/app/components/AppMockup";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import pressLogos from "figma:asset/c6fdad6918ed67055199c48d84ceb252fcc39ae7.png";

export function Hero() {
  return (
    <>
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md text-white pt-[40px] px-[24px] md:px-[64px] pb-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-lg">✏️</div>
            <span className="font-medium">To-Do App</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block cursor-pointer">Features</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block cursor-pointer">Pricing</a>
            <button className="px-4 py-2 text-sm bg-[rgb(252,252,252)] text-[rgb(33,24,43)] rounded-full hover:bg-gray-200 hover:scale-105 transition-all cursor-pointer">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-black text-white py-[80px] px-[24px] md:px-12 pb-[120px]">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Capture Ideas.<br />Remember Everything.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            The AI-powered note-taking app that helps you capture thoughts instantly, organize them intelligently, and discover insights you never knew existed.
          </p>
          <motion.button 
            className="relative px-8 py-3 text-white rounded-full font-medium cursor-pointer overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_100%]"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Sparkle particles on hover */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  initial={{ 
                    x: '50%', 
                    y: '50%',
                    scale: 0,
                    opacity: 0
                  }}
                  whileHover={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>

            {/* Button content */}
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Start Taking Notes
            </span>
          </motion.button>

          {/* Press Mentions / Social Proof */}
          <motion.div 
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-gray-500 text-sm mb-6 uppercase tracking-wider">Featured In</p>
            <div className="flex justify-center">
              <img 
                src={pressLogos} 
                alt="Featured in App Store, Wall Street Journal, Fast Company, TechCrunch, The Verge, and The Tim Ferriss Show" 
                className="max-w-full h-auto opacity-60 hover:opacity-80 transition-opacity"
              />
            </div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 relative">
          <div className="max-w-5xl mx-auto">
            <AppMockup />
          </div>
        </div>
        </div>
      </section>
    </>
  );
}