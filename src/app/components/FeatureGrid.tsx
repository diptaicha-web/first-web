import { BookOpen, Lightbulb, Tags, MessageSquare, Share2, Clock, Search, FileText, Brain } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const easeOutSoft = [0.22, 1, 0.36, 1] as const;

export function FeatureGrid() {
  const prefersReducedMotion = useReducedMotion();

  const features = [
    { icon: Brain, title: "Smart Summaries", description: "AI-generated summaries of your notes" },
    { icon: Lightbulb, title: "Idea Linking", description: "Automatically discover connections between notes" },
    { icon: Tags, title: "Auto-Tagging", description: "Organize automatically with intelligent tags" },
    { icon: MessageSquare, title: "Voice Notes", description: "Transcribe and organize voice memos instantly" },
    { icon: Share2, title: "Team Collaboration", description: "Share and collaborate on notes seamlessly" },
    { icon: Clock, title: "Daily Digest", description: "Get AI-curated summaries of your knowledge" },
    { icon: Search, title: "Semantic Search", description: "Find notes by meaning, not just keywords" },
    { icon: FileText, title: "Export Anywhere", description: "Export to PDF, Markdown, or your favorite tools" },
  ];

  const hidden = prefersReducedMotion
    ? { opacity: 0, y: 12 }
    : { opacity: 0, y: 18, filter: "blur(4px)" };

  const visible = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <section className="bg-white text-black py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
              initial={hidden}
              whileInView={visible}
              viewport={{ once: true, amount: 0.18, margin: "0px 0px -48px 0px" }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.52,
                delay: index * 0.12,
                ease: easeOutSoft,
              }}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <feature.icon className="w-6 h-6 text-fuchsia-400" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
