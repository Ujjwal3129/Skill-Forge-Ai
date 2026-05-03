import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

// Context-aware responses based on page/feature
const responseDatabase = {
  // Home page
  home: {
    greeting: "Hello! I'm your AI assistant on SkillForge. How can I help you today?",
    responses: {
      "what is": "SkillForge AI is a comprehensive learning platform designed for CSE students. It includes three main modules: Coding Mastery (DSA & problem solving), Aptitude Training, and Communication Skills. Each module provides AI-powered practice and feedback.",
      "features": "SkillForge offers:\n• 500+ coding problems with live editor\n• AI-powered code analysis\n• Aptitude training with 1000+ questions\n• Mock interviews with real-time feedback\n• Progress tracking and analytics",
      "how to use": "Getting started is easy:\n1. Choose a module from the home page\n2. Start practicing problems/questions\n3. Get instant AI feedback\n4. Track your progress on the dashboard",
      "pricing": "SkillForge is currently free for all users! We're in beta and offering full access to all features.",
      "contact": "You can reach us through the help section or email us at support@skillforge.ai",
      "default": "I'm here to help! You can ask me about:\n• How to use the platform\n• Features and capabilities\n• Coding problems\n• Aptitude questions\n• Interview preparation\n\nWhat would you like to know?"
    }
  },
  // Coding/Problems
  coding: {
    greeting: "Hi! Need help with coding? I'm here to assist you with DSA, algorithms, and problem-solving!",
    responses: {
      "array": "Arrays are linear data structures storing elements in contiguous memory. Key operations: O(1) access, O(n) search. Use cases: quick lookup, iteration. Common problems: sliding window, two pointers, merge intervals.",
      "linked list": "Linked lists store elements in nodes with pointers. Types: singly, doubly, circular. Time: O(n) access, O(1) insert/delete at head. Great for dynamic memory allocation.",
      "tree": "Trees are hierarchical structures with nodes. Types: binary, BST, AVL, B-tree. Operations: traversal (in/pre/post-order), search, insert, delete. Use in: file systems, DOM, databases.",
      "graph": "Graphs represent connections between nodes. Types: directed/undirected, weighted/unweighted. Algorithms: BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall. Applications: social networks, routing.",
      "sorting": "Common sorting algorithms:\n• Bubble/Selection/Insertion: O(n²)\n• Merge/Quick Sort: O(n log n)\n• Counting/Radix: O(n+k)\n\nQuick sort is popular; merge sort is stable.",
      "dynamic programming": "DP solves problems by breaking into overlapping subproblems. Steps:\n1. Define state\n2. Find recurrence relation\n3. Build bottom-up/tabulation\n4. Optimize with space\n\nCommon: fibonacci, knapsack, LIS, LCS.",
      "time complexity": "Big-O notations:\n• O(1): Constant\n• O(log n): Logarithmic\n• O(n): Linear\n• O(n log n): Linearithmic\n• O(n²): Quadratic\n• O(2^n): Exponential",
      "space complexity": "Space complexity measures extra memory used:\n• In-place algorithms: O(1) extra space\n• Recursive: O(n) stack space\n• DP: O(n) or O(n²) for table",
      "recursion": "Recursion breaks problems into smaller subproblems. Key parts:\n• Base case (stop condition)\n• Recursive call\n• Stack overflow risk\n\nExample: Factorial, Fibonacci, Tree traversal.",
      "default": "I can help you with:\n• Data structures (arrays, linked lists, trees, graphs)\n• Algorithms (sorting, searching, DP)\n• Time & space complexity\n• Problem-solving strategies\n• Code optimization tips\n\nWhat topic interests you?"
    }
  },
  // Aptitude
  aptitude: {
    greeting: "Welcome to Aptitude Training! I can help you with quantitative, logical, and verbal skills.",
    responses: {
      "percentage": "Percentage formulas:\n• % = (Value/Total) × 100\n• Increase = ((New-Old)/Old) × 100\n• Decrease = ((Old-New)/Old) × 100\n\nTip: For 25% off, multiply by 0.75",
      "profit loss": "Profit/Loss formulas:\n• Profit = SP - CP\n• Loss = CP - SP\n• Profit% = (Profit/CP) × 100\n• Loss% = (Loss/CP) × 100",
      "simple interest": "Simple Interest formula:\nSI = (P × R × T) / 100\n\nAmount = P + SI\nWhere P=Principal, R=Rate, T=Time",
      "compound interest": "Compound Interest:\nA = P(1 + r/n)^(nt)\n\nFor annually: A = P(1 + r)^t\nCI = A - P",
      "ratio": "Ratio compares two quantities:\na:b = a/b\n\nTypes: duplicate, triplicate, sub-duplicate. Key: multiply/divide both terms by same number.",
      "number series": "Common patterns:\n• Arithmetic: +constant\n• Geometric: ×constant\n• Squares/Cubes\n• Prime numbers\n• Mixed patterns\n\nPractice identifying differences first!",
      "blood relation": "Blood relation tips:\n• Paternal/Maternal side\n• Generation gaps\n• Use family tree diagram\n• Key words: sibling, cousin, uncle, nephew\n\nDraw diagram for complex relations.",
      "syllogism": "Syllogism rules:\n• All → Some → None\n• Some → Some → No conclusion\n• No → All → Some not reversed\n\nUse Venn diagrams for visualization.",
      "data interpretation": "DI tips:\n• Read axes labels carefully\n• Note units and scale\n• Calculate only needed values\n• Use approximation for large numbers\n• Check for hidden data",
      "default": "I can help with:\n• Quantitative: percentage, profit-loss, time-work, SI-CI\n• Logical: coding-decoding, series, blood relations\n• Verbal: synonyms, antonyms, comprehension\n\nWhat topic would you like to practice?"
    }
  },
  // Communication/Interview
  communication: {
    greeting: "Welcome to Communication Skills! I'm here to help you ace your interviews.",
    responses: {
      "tell me about yourself": "Use the STAR method:\n• S - Situation: Brief context\n• T - Task: Your responsibility\n• A - Action: What you did\n• R - Result: Outcome (use numbers!)\n\nKeep it 2-3 minutes, professional to personal.",
      "strength": "Best approach:\n1. State your strength\n2. Give an example\n3. Connect to the job\n\nTip: Pick strengths relevant to the role!",
      "weakness": "Framework:\n1. Acknowledge a real weakness\n2. Show what you're doing to improve\n3. Turn it into a positive\n\nGood answer: 'I used to struggle with public speaking, but I joined a Toastmasters group and now lead meetings.'",
      "why this company": "Research + Fit approach:\n• Company values/mission\n• Recent achievements\n• Growth opportunities\n• How you align\n\nTip: Be specific! Mention products, culture, or projects.",
      "salary": "Best strategy:\n• Delay: 'I'd like to learn more about the role first'\n• Research: Use Glassdoor, levels.fyi\n• Range: Give a range based on research\n• Flexible: 'It's about the opportunity'",
      "star method": "STAR Method for behavioral questions:\n• S - Situation: Set the scene\n• T - Task: Explain your responsibility\n• A - Action: What you specifically did\n• R - Result: Quantify the outcome!\n\nUse numbers whenever possible!",
      "body language": "Key tips:\n• Eye contact: 50-70% of time\n• Posture: Sit straight, lean slightly forward\n• Hand gestures: Natural, not repetitive\n• Smile: Genuine, at appropriate times\n• Avoid: Crossing arms, looking away",
      "filler words": "Common fillers: um, uh, like, basically, you know, actually\n\nHow to reduce:\n• Pause instead\n• Practice speaking slowly\n• Record yourself\n• Breath deeply before answering",
      "telephone interview": "Tips:\n• Stand while speaking (more energy)\n• Have notes nearby\n• Close other apps\n• Use headset\n• Keep water handy\n• Have your resume ready",
      "default": "I can help you with:\n• Interview preparation tips\n• STAR method answers\n• Body language guidance\n• Common interview questions\n• Handling difficult questions\n• Mock practice scenarios\n\nWhat would you like to prepare for?"
    }
  },
  // General/Default
  default: {
    greeting: "Hello! I'm your SkillForge AI Assistant. How can I help you today?",
    responses: {
      "hello": "Hi there! 👋 How can I assist you today?",
      "hi": "Hello! What would you like to learn about?",
      "hey": "Hey! I'm here to help. What do you need?",
      "help": "I can help you with:\n• Platform features & navigation\n• Coding concepts & problems\n• Aptitude preparation\n• Interview tips\n• General questions\n\nJust ask!",
      "thanks": "You're welcome! 😊 Feel free to ask if you need anything else!",
      "thank you": "You're welcome! Happy to help!",
      "bye": "Goodbye! 👋 Good luck with your preparation!",
      "default": "I'm your SkillForge AI assistant! I can help with:\n\n📚 **Learning**\n- Coding problems & algorithms\n- Aptitude topics\n- Interview preparation\n\n🎯 **Platform**\n- How to use features\n- Track progress\n- Best practices\n\n❓ **General**\n- Any questions about skills\n\nWhat would you like to know?"
    }
  }
};

// Get contextual responses
function getAIResponse(message, context = "default") {
  const lowerMessage = message.toLowerCase();
  const contextData = responseDatabase[context] || responseDatabase.default;

  // Check context-specific responses first
  for (const [key, value] of Object.entries(contextData.responses)) {
    if (lowerMessage.includes(key)) {
      return value;
    }
  }

  // Fall back to default
  return responseDatabase.default.responses.default;
}

// Detect context based on message
function detectContext(message) {
  const lower = message.toLowerCase();

  // Coding keywords
  const codingKeywords = ['algorithm', 'code', 'programming', 'dsa', 'data structure', 'array', 'linked list', 'tree', 'graph', 'sorting', 'search', 'dynamic', 'recursion', 'complexity', 'binary', 'heap', 'stack', 'queue', 'hash', 'matrix'];
  if (codingKeywords.some(kw => lower.includes(kw))) return "coding";

  // Aptitude keywords
  const aptitudeKeywords = ['aptitude', 'quantitative', 'percentage', 'profit', 'loss', 'interest', 'ratio', 'series', 'profit', 'loss', 'time work', 'distance', 'blood relation', 'syllogism', 'coding decoding', 'data interpretation', 'reasoning'];
  if (aptitudeKeywords.some(kw => lower.includes(kw))) return "aptitude";

  // Communication keywords
  const commKeywords = ['interview', 'resume', 'cv', 'strength', 'weakness', 'salary', 'behavioral', 'tell me about yourself', 'why', 'star method', 'body language', 'filler', 'telephone', 'video call', 'communication'];
  if (commKeywords.some(kw => lower.includes(kw))) return "communication";

  return "default";
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: "assistant", content: "Hello! 👋 I'm your SkillForge AI Assistant. I can help you with:\n\n• Coding concepts & algorithms\n• Aptitude preparation\n• Interview tips\n• Platform features\n\nHow can I assist you today?", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentContext, setCurrentContext] = useState("default");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const fetchGeminiResponse = async (userMessageContent: string, currentMessages: any[]) => {
    if (!GEMINI_API_KEY) {
      const detectedContext = detectContext(userMessageContent);
      setCurrentContext(detectedContext);
      return getAIResponse(userMessageContent, detectedContext);
    }

    try {
      const history = currentMessages.map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));

      history.push({
        role: "user",
        parts: [{ text: userMessageContent }]
      });

      const response = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: "You are 'SkillForge AI', an expert AI assistant on a learning platform named SkillForge. You help CSE students master coding, aptitude, and interview communication. Be extremely helpful, concise, well-formatted, and encouraging. Never break character. Answer questions accurately based on modern tech standards." }]
          },
          contents: history
        }),
      });

      if (!response.ok) throw new Error("API responded with an error");

      const data = await response.json();
      const textResp = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (textResp) return textResp;
    } catch (error) {
      console.error("AI Generation failed, using fallback:", error);
    }

    const detectedContext = detectContext(userMessageContent);
    setCurrentContext(detectedContext);
    return getAIResponse(userMessageContent, detectedContext);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userContent = inputValue;
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: userContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    const responseContent = await fetchGeminiResponse(userContent, messages);

    const aiMessage = {
      id: Date.now() + 1,
      role: "assistant",
      content: responseContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: "Start Coding", prompt: "Help me with arrays and array problems" },
    { label: "Aptitude Prep", prompt: "Give me percentage problems to practice" },
    { label: "Interview Tips", prompt: "Help me prepare for interview" },
    { label: "Platform Help", prompt: "How to use this platform" }
  ];

  const handleQuickAction = (prompt) => {
    setInputValue(prompt);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-14 h-14 rounded-full shadow-lg ${
              isOpen
                ? "bg-red-500 hover:bg-red-600"
                : "bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
            }`}
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <MessageCircle className="w-6 h-6" />
            )}
          </Button>
        </motion.div>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={`fixed right-6 bottom-24 z-50 ${isMinimized ? 'w-80' : 'w-96'} max-w-[calc(100vw-3rem)]`}
        >
          <Card className="shadow-2xl border-border/50 overflow-hidden bg-background/95 backdrop-blur-sm">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 p-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground flex items-center gap-1">
                      SkillForge AI
                      <Badge variant="outline" className="text-xs h-4 bg-green-50 text-green-700 border-green-200">Online</Badge>
                    </h3>
                    <p className="text-xs text-muted-foreground">Your learning assistant</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setIsMinimized(!isMinimized)}
                  >
                    {isMinimized ? (
                      <Maximize2 className="w-4 h-4" />
                    ) : (
                      <Minimize2 className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {!isMinimized && (
              <div className="px-4 py-3 bg-muted/30 border-b">
                <p className="text-xs text-muted-foreground mb-2">Quick actions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-7"
                      onClick={() => handleQuickAction(action.prompt)}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {!isMinimized && (
              <>
                <ScrollArea className="h-80 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex gap-2 max-w-[85%] ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === "user"
                              ? "bg-primary"
                              : "bg-gradient-to-r from-primary to-purple-600"
                          }`}>
                            {message.role === "user" ? (
                              <User className="w-4 h-4 text-white" />
                            ) : (
                              <Bot className="w-4 h-4 text-white" />
                            )}
                          </div>
                          <div className={`rounded-2xl px-4 py-2 ${
                            message.role === "user"
                              ? "bg-primary text-white"
                              : "bg-muted text-foreground"
                          }`}>
                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                            <p className={`text-xs mt-1 ${
                              message.role === "user" ? "text-white/70" : "text-muted-foreground"
                            }`}>
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="flex gap-2 max-w-[85%]">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                          <div className="bg-muted rounded-2xl px-4 py-3">
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="p-4 border-t bg-background">
                  <div className="flex gap-2">
                    <Input
                      ref={inputRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask me anything..."
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!inputValue.trim() || isTyping}
                      size="icon"
                      className="bg-primary hover:bg-primary/90"
                    >
                      {isTyping ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Press Enter to send • {GEMINI_API_KEY ? "Powered by Gemini AI" : "AI responses are simulated"}
                  </p>
                </div>
              </>
            )}
          </Card>
        </motion.div>
      )}
    </>
  );
}

