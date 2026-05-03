import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Code2, Brain, MessageSquare, ArrowRight, Terminal, Zap, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { EvervaultCard } from "@/components/ui/evervault-card";
import { useAuth } from "@/contexts/AuthContext";

const skillCategories = [
  {
    icon: Code2,
    title: "Coding Mastery",
    description: "Practice DSA, competitive programming, and system design with AI-guided problem solving.",
    stats: "500+ Problems",
    color: "text-code-green",
    borderColor: "border-code-green/20",
    bgColor: "bg-code-green/5",
  },
  {
    icon: Brain,
    title: "Aptitude Training",
    description: "Sharpen quantitative, logical reasoning, and verbal ability for placements and exams.",
    stats: "1000+ Questions",
    color: "text-code-orange",
    borderColor: "border-code-orange/20",
    bgColor: "bg-code-orange/5",
  },
  {
    icon: MessageSquare,
    title: "Communication Skills",
    description: "AI-powered mock interviews, group discussions, and presentation practice with feedback.",
    stats: "Real-time Feedback",
    color: "text-code-purple",
    borderColor: "border-code-purple/20",
    bgColor: "bg-code-purple/5",
  },
];

const features = [
  { icon: Terminal, title: "Live Code Editor", desc: "Write, compile, and test code in 20+ languages" },
  { icon: Zap, title: "AI Feedback", desc: "Instant personalized analysis of your solutions" },
  { icon: Target, title: "Adaptive Learning", desc: "Difficulty adjusts to your skill level" },
  { icon: TrendingUp, title: "Progress Tracking", desc: "Detailed analytics on your growth" },
];

function SkillCard({ skill, index }: { skill: typeof skillCategories[0]; index: number }) {
  const Icon = skill.icon;
const isCodingMastery = skill.title === "Coding Mastery";
  const isAptitudeTraining = skill.title === "Aptitude Training";
  const isCommunicationSkills = skill.title === "Communication Skills";

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`group relative p-6 rounded-2xl border ${skill.borderColor} ${skill.bgColor} hover:border-primary/30 transition-all duration-500 cursor-pointer`}
    >
      <div className={`inline-flex p-3 rounded-xl ${skill.bgColor} mb-4`}>
        <Icon className={`w-6 h-6 ${skill.color}`} />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{skill.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{skill.description}</p>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-mono ${skill.color}`}>{skill.stats}</span>
        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </motion.div>
  );

  if (isCodingMastery) {
    return (
      <Link to="/problems">
        {cardContent}
      </Link>
    );
  }

  if (isAptitudeTraining) {
    return (
      <Link to="/aptitude">
        {cardContent}
      </Link>
    );
  }

  if (isCommunicationSkills) {
    return (
      <Link to="/communication">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}

const Index = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <BackgroundPaths title="SkillForge AI" />

      {/* Nav overlay */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground tracking-tight">SkillForge</span>
          </div>
          <div className="flex items-center gap-4">
            {currentUser ? (
              // Logged in - show Dashboard and Logout
              <>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
                  <Link to="/dashboard">
                    Dashboard
                  </Link>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              // Not logged in - show Sign In and Sign Up
              <>
                <Button variant="outline" size="sm" className="border-border text-muted-foreground hover:text-foreground hover:border-primary" asChild>
                  <Link to="/login">
                    Sign In
                  </Link>
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white" asChild>
                  <Link to="/signup">
                    Sign Up
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Skill Categories */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-mono text-sm tracking-widest uppercase">Core Modules</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 tracking-tight">
              Three Pillars of Success
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Everything a CSE student needs to crack placements, ace interviews, and build a stellar career.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((skill, i) => (
              <SkillCard key={skill.title} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Card Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-mono text-sm tracking-widest uppercase">AI-Powered</span>
                <h2 className="text-4xl font-bold text-foreground mt-4 tracking-tight">
                  Intelligent Feedback Engine
                </h2>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  Our AI analyzes your code quality, communication patterns, and aptitude responses
                  to provide hyper-personalized improvement roadmaps.
                </p>
                <div className="mt-8 space-y-4">
                  {features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <f.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-foreground">{f.title}</h4>
                        <p className="text-xs text-muted-foreground">{f.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="border border-border rounded-3xl p-1 relative max-w-sm w-full">
                <EvervaultCard text="AI" />
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between bg-background/80 backdrop-blur-sm rounded-xl p-3 border border-border">
                  <span className="text-xs text-muted-foreground">Hover to interact</span>
                  <span className="text-xs text-primary font-mono">neural.engine</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Ready to level up?
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Join thousands of CSE students building their future with AI-powered skill development.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gap-2 glow-border" asChild>
                <Link to="/dashboard">
                  Start Learning <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-muted-foreground text-sm">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span>SkillForge AI</span>
          </div>
          <span>Built for CSE Students</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
