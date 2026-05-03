import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Play,
  CheckCircle,
  XCircle,
  Clock,
  MemoryStick,
  ChevronDown,
  Copy,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/contexts/ProgressContext";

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
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    starterCode: {
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Write your code here
        pass`,
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    // Write your code here
    
};`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your code here
        
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your code here
        
    }
};`,
    },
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
    examples: [
      {
        input: 's = "()"',
        output: "true",
        explanation: "The input string has valid parenthesis structure.",
      },
      {
        input: 's = "()[]{}"',
        output: "true",
        explanation: "All brackets are properly closed.",
      },
      {
        input: 's = "(]"',
        output: "false",
        explanation: "The closing bracket doesn't match the opening.",
      },
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    starterCode: {
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        # Write your code here
        pass`,
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    // Write your code here
    
};`,
      java: `class Solution {
    public boolean isValid(String s) {
        // Write your code here
        
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        // Write your code here
        
    }
};`,
    },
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
    examples: [
      {
        input: "list1 = [1,2,4], list2 = [1,3,4]",
        output: "[1,1,2,3,4,4]",
        explanation: "The merged list contains all elements from both lists in sorted order.",
      },
      {
        input: "list1 = [], list2 = []",
        output: "[]",
        explanation: "Both lists are empty, so the result is empty.",
      },
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100",
      "Both list1 and list2 are sorted in non-decreasing order.",
    ],
    starterCode: {
      python: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        # Write your code here
        pass`,
      javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    // Write your code here
    
};`,
      java: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your code here
        
    }
}`,
      cpp: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        // Write your code here
        
    }
};`,
    },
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
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
      },
      {
        input: "nums = [1]",
        output: "1",
        explanation: "The subarray [1] has the largest sum 1.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    starterCode: {
      python: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        # Write your code here
        pass`,
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    // Write your code here
    
};`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        // Write your code here
        
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        // Write your code here
        
    }
};`,
    },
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
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "There are two ways to climb to the top: 1+1 and 2.",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "There are three ways: 1+1+1, 1+2, and 2+1.",
      },
    ],
    constraints: ["1 <= n <= 45"],
    starterCode: {
      python: `class Solution:
    def climbStairs(self, n: int) -> int:
        # Write your code here
        pass`,
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    // Write your code here
    
};`,
      java: `class Solution {
    public int climbStairs(int n) {
        // Write your code here
        
    }
}`,
      cpp: `class Solution {
public:
    int climbStairs(int n) {
        // Write your code here
        
    }
};`,
    },
  },
];

const difficultyColors = {
  Easy: "text-green-600 bg-green-50 border-green-200",
  Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Hard: "text-red-600 bg-red-50 border-red-200",
};

const languages = [
  { id: "python", name: "Python" },
  { id: "javascript", name: "JavaScript" },
  { id: "java", name: "Java" },
  { id: "cpp", name: "C++" },
];

export default function Editor() {
  const { problemId } = useParams<{ problemId: string }>();
  const { updateCodingProgress } = useProgress();
  const [selectedLanguage, setSelectedLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);

  const problem = problems.find((p) => p.id === Number(problemId));

  useEffect(() => {
    if (problem) {
      setCode(
        problem.starterCode[selectedLanguage as keyof typeof problem.starterCode] || ""
      );
    }
  }, [problem, selectedLanguage]);

  if (!problem) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Problem not found</h2>
          <Link to="/problems">
            <Button className="mt-4">Back to Problems</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleRunCode = async () => {
    setIsRunning(true);
    setShowOutput(true);
    setOutput("Running code...\n");

    // Simulate code execution
    setTimeout(() => {
      // For demo purposes, we'll just show a success message
      // In a real app, this would send the code to a backend for execution
      const mockOutput = `> Running ${selectedLanguage} solution...\n\n> Test Case 1: [2,7,11,15], target = 9\n> Output: [0, 1]\n> Expected: [0, 1]\n> Status: ✓ Passed\n\n> Test Case 2: [3,2,4], target = 6\n> Output: [1, 2]\n> Expected: [1, 2]\n> Status: ✓ Passed\n\n> All test cases passed!`;
      
      setOutput(mockOutput);
      setIsRunning(false);
      setTestResults([
        { case: 1, status: "passed" },
        { case: 2, status: "passed" },
      ]);
    }, 1500);
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    setShowOutput(true);
    setOutput("Submitting solution...\n");

    setTimeout(() => {
      const mockOutput = `> Running ${selectedLanguage} solution...\n\n> Test Case 1: [2,7,11,15], target = 9\n> Output: [0, 1]\n> Expected: [0, 1]\n> Status: ✓ Passed\n\n> Test Case 2: [3,2,4], target = 6\n> Output: [1, 2]\n> Expected: [1, 2]\n> Status: ✓ Passed\n\n> Test Case 3: [3,3], target = 6\n> Output: [0, 1]\n> Expected: [0, 1]\n> Status: ✓ Passed\n\n> All test cases passed!\n> Runtime: 42ms\n> Memory: 13.4MB\n> Congratulations! Solution accepted.`;
      
      setOutput(mockOutput);
      setIsRunning(false);
      setTestResults([
        { case: 1, status: "passed" },
        { case: 2, status: "passed" },
        { case: 3, status: "passed" },
      ]);
      if (problem) {
        updateCodingProgress(problem.topic);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-4 py-3 flex items-center justify-between bg-surface-dark">
        <div className="flex items-center gap-4">
          <Link to="/problems">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Problem {problem.id}.</span>
            <h1 className="font-semibold text-foreground">{problem.title}</h1>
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
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{problem.timeLimit}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MemoryStick className="w-3 h-3" />
            <span>{problem.memoryLimit}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Panel - Problem Description */}
        <div className="w-1/2 border-r border-border flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-3">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3">Examples</h3>
              <div className="space-y-4">
                {problem.examples.map((example, index) => (
                  <div
                    key={index}
                    className="bg-surface-dark rounded-lg p-4 border border-border"
                  >
                    <div className="mb-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        Input:
                      </span>
                      <code className="ml-2 text-sm text-foreground">
                        {example.input}
                      </code>
                    </div>
                    <div className="mb-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        Output:
                      </span>
                      <code className="ml-2 text-sm text-foreground">
                        {example.output}
                      </code>
                    </div>
                    {example.explanation && (
                      <div className="text-xs text-muted-foreground mt-2">
                        Explanation: {example.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Constraints</h3>
              <ul className="space-y-1">
                {problem.constraints.map((constraint, index) => (
                  <li
                    key={index}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-primary">•</span>
                    <code>{constraint}</code>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="w-1/2 flex flex-col">
          {/* Editor Toolbar */}
          <div className="border-b border-border px-4 py-2 flex items-center justify-between">
            <div className="relative">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="appearance-none bg-primary/10 border border-primary/30 rounded-md px-4 py-1.5 pr-8 text-sm font-semibold text-primary focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer hover:bg-primary/20 transition-all shadow-sm shadow-primary/10"
              >
                {languages.map((lang) => (
                  <option key={lang.id} value={lang.id} className="bg-background text-foreground">
                    {lang.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1"
                onClick={() => navigator.clipboard.writeText(code)}
              >
                <Copy className="w-3 h-3" />
                Copy
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1"
                onClick={() =>
                  setCode(
                    problem.starterCode[
                      selectedLanguage as keyof typeof problem.starterCode
                    ] || ""
                  )
                }
              >
                <RefreshCw className="w-3 h-3" />
                Reset
              </Button>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 bg-surface-dark p-4 overflow-auto">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full bg-transparent text-foreground font-mono text-sm resize-none focus:outline-none"
              placeholder="Write your code here..."
              spellCheck={false}
            />
          </div>

          {/* Output Panel */}
          <div className="border-t border-border">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">Output</span>
                {testResults.length > 0 && (
                  <div className="flex items-center gap-1">
                    {testResults.every((r) => r.status === "passed") ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowOutput(!showOutput)}
              >
                {showOutput ? "Hide" : "Show"}
              </Button>
            </div>
            {showOutput && (
              <div className="p-4 bg-black text-green-400 font-mono text-sm max-h-48 overflow-auto">
                <pre className="whitespace-pre-wrap">{output || "Run your code to see output..."}</pre>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="border-t border-border px-4 py-3 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleRunCode}
              disabled={isRunning}
            >
              <Play className="w-3 h-3" />
              {isRunning ? "Running..." : "Run Code"}
            </Button>
            <Button className="gap-2" onClick={handleSubmit} disabled={isRunning}>
              <CheckCircle className="w-3 h-3" />
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

