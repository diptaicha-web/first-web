import { Sparkles, Zap, Brain, Star } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description: "Automatically surface connections and insights from your notes"
    },
    {
      icon: Sparkles,
      title: "Smart Organization",
      description: "AI categorizes and tags your notes without any manual work"
    },
    {
      icon: Zap,
      title: "Instant Capture",
      description: "Save ideas in seconds with our lightning-fast interface"
    },
    {
      icon: Star,
      title: "Intelligent Search",
      description: "Find any note instantly with natural language search"
    }
  ];

  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 pt-[96px] pr-[48px] pb-[200px] pl-[48px]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your second brain, powered by AI
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to capture ideas, organize knowledge, and unlock insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-300 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}