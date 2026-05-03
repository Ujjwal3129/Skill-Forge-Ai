import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

interface RoadmapStep {
  title: string;
  description: string;
  focusTopics: string[];
}

// Mock fallback function if AI fails or is not configured
function getFallbackRoadmap(goal: string, level: string): RoadmapStep[] {
  const baseRoadmap = [
    {
      title: "Step 1: Learn Fundamentals",
      description: "Understand the core concepts underlying your goal. Build a strong foundation before writing code.",
      focusTopics: ["Core Concepts", "Syntax Basics", "Design Principles"]
    },
    {
      title: "Step 2: Practice Projects",
      description: "Apply your newly acquired knowledge by building small, functional projects to solidify concepts.",
      focusTopics: ["Hands-on Coding", "Debugging", "Problem Solving"]
    },
    {
      title: "Step 3: Advanced Concepts",
      description: "Dive deeper into complex architectures, performance optimizations, and domain-specific challenges.",
      focusTopics: ["Architecture", "Optimization", "Advanced Tools"]
    },
    {
      title: "Step 4: Mock Interviews",
      description: "Simulate real-world challenges or interview scenarios to test your readiness under pressure.",
      focusTopics: ["Communication", "Whiteboarding", "Time Management"]
    },
    {
      title: "Step 5: Build Portfolio",
      description: "Compile your best work into a professional portfolio to showcase your skills to the world.",
      focusTopics: ["Personal Branding", "Documentation", "Deployment"]
    }
  ];

  if (level === "beginner") {
    return [
      {
        title: "Step 1: Understand Basic Concepts & Theory",
        description: "Focus on understanding what things are rather than just how to do them. Read documentation and watch beginner guides.",
        focusTopics: ["Theory", "Reading Docs", "Basic Setup"]
      },
      {
        title: "Step 2: Start with Simple Practice Problems",
        description: "Solve basic algorithm or logic puzzles to train your brain to think like a developer.",
        focusTopics: ["Logic", "Basic Syntax", "Algorithms"]
      },
      {
        title: "Step 3: Build Small Mini Projects",
        description: "Create tiny, single-feature apps (like calculators or to-do lists) to see your code in action.",
        focusTopics: ["DOM Manipulation", "State", "Events"]
      },
      {
        title: "Step 4: Learn Version Control (Git)",
        description: "Learn how to save your progress, branch out, and collaborate using Git and GitHub.",
        focusTopics: ["Git", "GitHub", "Commits"]
      },
      {
        title: "Step 5: Create Your First Portfolio Piece",
        description: "Combine everything you've learned into one cohesive project you can show others.",
        focusTopics: ["Integration", "Styling", "Showcase"]
      }
    ];
  } else if (level === "intermediate") {
    return baseRoadmap;
  } else {
    return [
      {
        title: "Step 1: Master Advanced Data Structures",
        description: "Go beyond arrays and objects. Master trees, graphs, and complex algorithmic techniques.",
        focusTopics: ["Trees", "Graphs", "Dynamic Programming"]
      },
      {
        title: "Step 2: System Design Fundamentals",
        description: "Learn how to design scalable, highly available systems that can handle massive traffic.",
        focusTopics: ["Scalability", "Microservices", "Databases"]
      },
      {
        title: "Step 3: Build Complex Distributed Systems",
        description: "Apply system design in practice by building and orchestrating microservices and APIs.",
        focusTopics: ["Cloud", "Docker", "Kubernetes"]
      },
      {
        title: "Step 4: Contribute to Open Source",
        description: "Read complex codebases and contribute meaningful features to large open-source projects.",
        focusTopics: ["Collaboration", "Code Review", "Best Practices"]
      },
      {
        title: "Step 5: Prepare for FAANG Interviews",
        description: "Practice rigorous behavioral and technical interviews emphasizing both algorithms and system design.",
        focusTopics: ["Whiteboarding", "Behavioral", "Mock Interviews"]
      }
    ];
  }
}

async function generateRoadmapAI(goal: string, level: string): Promise<RoadmapStep[]> {
  if (!GEMINI_API_KEY) {
    // Artificial delay to simulate processing when using fallback
    await new Promise(resolve => setTimeout(resolve, 1500));
    return getFallbackRoadmap(goal, level);
  }

  try {
    const prompt = `You are an expert career counselor and senior developer. The user is currently at a '${level}' skill level and their goal is to '${goal}'. Create a highly optimized, ordered 5 to 7 step learning roadmap to help them achieve this efficiently. Return ONLY a valid JSON array of objects. Each object MUST match this exact interface: { title: string, description: string, focusTopics: string[] }. The description should be elaborate and explain exactly how to achieve the step. focusTopics should be an array of 3 or 4 short key concept tags. Do not include markdown formatting like \`\`\`json. Only return the raw JSON array.`;
    
    const res = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!res.ok) throw new Error("API responded with an error");

    const data = await res.json();
    const textResp = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (textResp) {
      // Clean up the text response in case the model added markdown blocks
      const cleaned = textResp.replace(/```json/gi, "").replace(/```/g, "").trim();
      const roadmapData = JSON.parse(cleaned);
      if (Array.isArray(roadmapData) && roadmapData.length > 0 && roadmapData[0].title) {
        return roadmapData as RoadmapStep[];
      }
    }
  } catch (error) {
    console.error("AI Generation failed, using fallback:", error);
  }

  // Fallback if AI fails or returns malformed data
  return getFallbackRoadmap(goal, level);
}

const Roadmap = () => {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [roadmap, setRoadmap] = useState<RoadmapStep[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!goal || !level) return;

    setIsGenerating(true);
    const generatedRoadmap = await generateRoadmapAI(goal, level);
    setRoadmap(generatedRoadmap);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Create Your Personalized Roadmap
            </h1>
            <p className="text-muted-foreground mt-4 text-lg">
              Tell us about your goal, and we&apos;ll generate a customized learning path powered by AI.
            </p>
          </motion.div>

          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Generate Your Roadmap
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Goal Input */}
                <div className="space-y-2">
                  <Label htmlFor="goal">Enter your goal</Label>
                  <Input
                    id="goal"
                    placeholder="e.g., Become Full Stack Developer"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="h-12"
                  />
                </div>

                {/* Skill Level Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="level">Skill Level</Label>
                  <Select value={level} onValueChange={setLevel}>
                    <SelectTrigger id="level" className="h-12">
                      <SelectValue placeholder="Select your current level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={!goal || !level || isGenerating}
                  className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                      Generating Roadmap...
                    </>
                  ) : (
                    "Generate Roadmap"
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Roadmap Display */}
          {roadmap && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <Card className="border-border/50 shadow-lg overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-600/10 to-cyan-500/10">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    Your Personalized Roadmap
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {roadmap.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                          <span className="text-sm font-bold text-primary">
                            {index + 1}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-foreground font-semibold text-lg">{step.title}</h3>
                          <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                            {step.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {step.focusTopics.map((topic, i) => (
                              <span key={i} className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-center">
                    <Button
                      onClick={() => setRoadmap(null)}
                      variant="outline"
                      className="gap-2"
                    >
                      Generate New Roadmap
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Roadmap;

