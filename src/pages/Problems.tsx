
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Code2,
  ArrowLeft,
  Search,
  Play,
  Trophy,
  Clock,
  Target,
  ChevronRight,
  Star,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LinkCard } from "@/components/ui/card-26";

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    solved: true,
    acceptance: "45.6%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
  },
  {
    id: 2,
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Stack",
    solved: false,
    acceptance: "38.7%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
  },
  {
    id: 3,
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topic: "Linked List",
    solved: true,
    acceptance: "52.3%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Merge two sorted linked lists and return it as a sorted list.",
  },
  {
    id: 4,
    title: "Maximum Subarray",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    solved: false,
    acceptance: "46.5%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
  },
  {
    id: 5,
    title: "Climbing Stairs",
    difficulty: "Easy",
    topic: "Dynamic Programming",
    solved: true,
    acceptance: "47.8%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
  },
  {
    id: 6,
    title: "Binary Tree Inorder Traversal",
    difficulty: "Easy",
    topic: "Trees",
    solved: false,
    acceptance: "63.2%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
  },
  {
    id: 7,
    title: "Valid Palindrome",
    difficulty: "Easy",
    topic: "Strings",
    solved: true,
    acceptance: "36.7%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given a string s, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.",
  },
  {
    id: 8,
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    solved: false,
    acceptance: "48.2%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Given two strings text1 and text2, return the length of their longest common subsequence.",
  },
  {
    id: 9,
    title: "Implement Trie (Prefix Tree)",
    difficulty: "Medium",
    topic: "Trees",
    solved: false,
    acceptance: "49.4%",
    timeLimit: "1s",
    memoryLimit: "256MB",
    description:
      "Implement a trie with insert, search, and startsWith methods.",
  },
  {
    id: 10,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    topic: "Arrays",
    solved: false,
    acceptance: "29.6%",
    timeLimit: "2s",
    memoryLimit: "256MB",
    description:
      "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
  },
];

const difficultyColors = {
  Easy: "text-green-600 bg-green-50 border-green-200",
  Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Hard: "text-red-600 bg-red-50 border-red-200",
};

const topicsData = [
  {
    title: "All",
    description: "Browse all available coding problems.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Arrays",
    description: "Master array traversal and pointer manipulation.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Strings",
    description: "Learn pattern matching and text processing.",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Linked List",
    description: "Understand node traversal and dynamic data structures.",
    imageUrl: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Stack",
    description: "LIFO concepts, parsing, and balancing.",
    imageUrl: "https://images.unsplash.com/photo-1534067783305-6490656a81b2?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Trees",
    description: "Hierarchical data, recursion, and traversal.",
    imageUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Dynamic Programming",
    description: "Optimization, memoization, and complex state management.",
    imageUrl: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Problems() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const navigate = useNavigate();

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesTopic =
      selectedTopic === "All" || problem.topic === selectedTopic;
    const matchesDifficulty =
      selectedDifficulty === "All" ||
      problem.difficulty === selectedDifficulty;
    return matchesSearch && matchesTopic && matchesDifficulty;
  });

  const solvedCount = problems.filter((p) => p.solved).length;
  const totalProblems = problems.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground">Coding Problems</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Solved: {solvedCount}/{totalProblems}
            </div>
            <Progress
              value={(solvedCount / totalProblems) * 100}
              className="w-24 h-2"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalProblems}
                </p>
                <p className="text-xs text-muted-foreground">Total Problems</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {solvedCount}
                </p>
                <p className="text-xs text-muted-foreground">Solved</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">24h</p>
                <p className="text-xs text-muted-foreground">Avg. Time</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">4.8</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>
        </div>

          <div className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4">Explore by Topic</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 px-1 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {topicsData.map((topic) => (
                <div key={topic.title} className="w-72 flex-shrink-0 snap-center">
                  <LinkCard
                    title={topic.title}
                    description={topic.description}
                    imageUrl={topic.imageUrl}
                    onClick={() => setSelectedTopic(topic.title)}
                    className={`h-48 ${selectedTopic === topic.title ? "ring-2 ring-inset ring-primary bg-primary/5" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search problems..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
            {["All", "Easy", "Medium", "Hard"].map((difficulty) => (
              <Button
                key={difficulty}
                variant={
                  selectedDifficulty === difficulty ? "default" : "outline"
                }
                size="sm"
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </Button>
            ))}
          </div>
        </div>

        {/* Problems List */}
        <div className="space-y-3">
          {filteredProblems.map((problem, index) => (
            <motion.div
              key={problem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="surface-glass rounded-xl p-6 hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {problem.id}. {problem.title}
                    </h3>
                    {problem.solved && (
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-800"
                      >
                        Solved
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <Badge
                      variant="outline"
                      className={
                        difficultyColors[
                          problem.difficulty as keyof typeof difficultyColors
                        ]
                      }
                    >
                      {problem.difficulty}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {problem.topic}
                    </span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">
                      {problem.acceptance} acceptance
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {problem.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 ml-6">
                  <div className="text-right text-xs text-muted-foreground">
                    <div>{problem.timeLimit}</div>
                    <div>{problem.memoryLimit}</div>
                  </div>
                  <Button 
                    size="sm" 
                    className="gap-2"
                    onClick={() => navigate(`/editor/${problem.id}`)}
                  >
                    <Play className="w-3 h-3" />
                    Solve
                  </Button>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Load More Problems
          </Button>
        </div>
      </div>
    </div>
  );
}

