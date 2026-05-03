import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Code2, Brain, MessageSquare, Terminal, TrendingUp,
  Trophy, Clock, ChevronRight, BookOpen, Target, Flame,
  ArrowLeft, Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/contexts/ProgressContext";

export default function Dashboard() {
  const { codingData, aptitudeData, communicationData, stats } = useProgress();
  const [activeModule, setActiveModule] = useState("coding");
  const navigate = useNavigate();

  const modulesData = [
    { ...codingData, icon: Code2, color: "text-code-green", bgColor: "bg-code-green/10", borderColor: "border-code-green/20" },
    { ...aptitudeData, icon: Brain, color: "text-code-orange", bgColor: "bg-code-orange/10", borderColor: "border-code-orange/20" },
    { ...communicationData, icon: MessageSquare, color: "text-code-purple", bgColor: "bg-code-purple/10", borderColor: "border-code-purple/20" },
  ];

  const statsData = [
    { icon: Flame, label: "Day Streak", value: stats.streak.toString(), color: "text-code-orange" },
    { icon: Trophy, label: "Problems Solved", value: stats.problemsSolved.toString(), color: "text-primary" },
    { icon: Clock, label: "Hours Practiced", value: stats.hoursPracticed.toString(), color: "text-code-purple" },
    { icon: Target, label: "Accuracy", value: `${stats.accuracy}%`, color: "text-code-green" },
  ];

  const currentModule = modulesData.find((m) => m.id === activeModule)!;
  const ModuleIcon = currentModule.icon;

  const allTopics = [
    ...codingData.topics.map(t => ({ ...t, module: 'coding', icon: Code2, color: 'text-code-green' })),
    ...aptitudeData.topics.map(t => ({ ...t, module: 'aptitude', icon: Brain, color: 'text-code-orange' })),
    ...communicationData.topics.map(t => ({ ...t, module: 'communication', icon: MessageSquare, color: 'text-code-purple' }))
  ];

  const weakTopics = allTopics
    .filter(t => t.problems > 0)
    .sort((a, b) => (a.solved / a.problems) - (b.solved / b.problems))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
              <ArrowLeft className="w-4 h-4" /> Home
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-bold text-foreground text-sm">SkillForge</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">CS</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {statsData.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="surface-glass rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Module Tabs */}
        <div className="flex gap-2 mb-8">
          {modulesData.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? `${m.bgColor} ${m.color} border ${m.borderColor}`
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <Icon className="w-4 h-4" />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Module Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            {/* Progress Overview */}
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="surface-glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${currentModule.bgColor}`}>
                  <ModuleIcon className={`w-5 h-5 ${currentModule.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{currentModule.label}</h3>
                  <p className="text-xs text-muted-foreground">Overall Progress</p>
                </div>
              </div>

              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Completion</span>
                <span className={`font-mono font-bold ${currentModule.color}`}>
                  {currentModule.progress}%
                </span>
              </div>
              <Progress value={currentModule.progress} className="h-2 mb-6" />

              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Total Topics</span>
                  <span className="text-foreground">{currentModule.topics.length}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Total Problems</span>
                  <span className="text-foreground">
                    {currentModule.topics.reduce((s, t) => s + t.problems, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Solved</span>
                  <span className={currentModule.color}>
                    {currentModule.topics.reduce((s, t) => s + t.solved, 0)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Recommended Focus */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="surface-glass rounded-2xl p-6"
            >
               <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                 <Target className="w-4 h-4 text-primary" /> Recommended Focus
               </h3>
               <div className="space-y-3">
                 {weakTopics.map((topic, i) => {
                   const TopicIcon = topic.icon;
                   const pct = Math.round((topic.solved / topic.problems) * 100);
                   return (
                     <div 
                       key={i} 
                       className="p-3 rounded-xl border border-border bg-secondary/30 cursor-pointer hover:border-primary/50 transition-colors" 
                       onClick={() => navigate(`/${topic.module === 'coding' ? 'problems' : topic.module}`)}
                     >
                       <div className="flex items-center justify-between mb-2">
                         <div className="flex items-center gap-2">
                           <TopicIcon className={`w-3 h-3 ${topic.color}`} />
                           <span className="text-xs font-medium text-foreground">{topic.name}</span>
                         </div>
                         <span className={`text-xs font-mono ${topic.color}`}>{pct}%</span>
                       </div>
                       <Progress value={pct} className="h-1 shadow-sm" />
                     </div>
                   );
                 })}
               </div>
            </motion.div>
          </div>

          {/* Topics List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Topics
            </h3>
            {currentModule.topics.map((topic, i) => {
              const pct = Math.round((topic.solved / topic.problems) * 100);
              return (
                <motion.div
                  key={topic.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/${activeModule === 'coding' ? 'problems' : activeModule}`)}
                  className="surface-glass rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:border-primary/50 hover:shadow-[0_0_15px_-3px_rgba(var(--primary-rgb),0.3)] transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-sm font-medium text-foreground">{topic.name}</h4>
                      <span className="text-xs text-muted-foreground font-mono">
                        {topic.solved}/{topic.problems}
                      </span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                  <div className="ml-6 flex items-center gap-3">
                    <span className={`text-xs font-mono ${currentModule.color}`}>{pct}%</span>
                    <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3 h-3 mr-1" /> Practice
                    </Button>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-4">
              <Button className="gap-2">
                <TrendingUp className="w-4 h-4" /> View Detailed Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
