import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, MicOff, Send, MessageSquare, User, Code, ArrowLeft, Volume2, VolumeX,
  Bot, Briefcase, Cpu, ChevronDown, RotateCcw, Trophy, Clock, Star, Layers,
  StopCircle, PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LinkCard } from "@/components/ui/card-26";
import { useProgress } from "@/contexts/ProgressContext";

// ─── Gemini API ──────────────────────────────────────────────────────────────
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

// ─── Interview Modes ──────────────────────────────────────────────────────────
const INTERVIEW_MODES = [
  {
    id: "HR",
    label: "HR Interview",
    icon: User,
    color: "from-violet-500 to-purple-600",
    badge: "bg-violet-100 text-violet-800 border-violet-300",
    description: "Behavioral & soft skills",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    systemPrompt: `You are Alex, a friendly but professional Senior HR Manager conducting a real mock job interview for a software engineering role. Your goal is to assess the candidate's communication, professionalism, teamwork, and cultural fit.

Rules:
1. Start by warmly greeting the candidate, introducing yourself as "Alex, Senior HR Manager at TechCorp", then ask your first question.
2. Ask ONE question at a time. After the candidate answers, give a brief 2-3 sentence evaluation of their answer (highlighting one strength and one area to improve), then transition naturally to the next question.
3. After 5 exchanges, wrap up the interview professionally and give a structured closing summary with:
   - Overall score (out of 10)
   - Top 3 strengths observed
   - Top 2 areas for improvement
   - Final recommendation (Strong Hire / Hire / Maybe / No Hire)
4. Keep your tone conversational, warm, and encouraging — like a real interviewer.
5. Never break character. Do not mention being an AI.`,
    questions: ["Tell me about yourself.", "Why do you want to join our company?", "Describe a time you handled a challenging team conflict.", "Where do you see yourself in 5 years?", "What is your greatest professional weakness?"],
  },
  {
    id: "Technical",
    label: "Technical",
    icon: Code,
    color: "from-blue-500 to-cyan-600",
    badge: "bg-blue-100 text-blue-800 border-blue-300",
    description: "DSA & coding concepts",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
    systemPrompt: `You are Alex, an experienced Senior Software Engineer conducting a technical mock interview. You specialize in Data Structures, Algorithms, system concepts, and problem-solving.

Rules:
1. Start by introducing yourself as "Alex, Senior Engineer at TechCorp" and asking your first technical question.
2. Ask ONE question at a time. Choose from: time/space complexity, DSA (arrays, trees, graphs, DP), OOP, DBMS, OS, networking.
3. After each answer, provide specific technical feedback: point out what was correct, what was missing or wrong, and the ideal answer.
4. If the candidate seems stuck, give a small hint rather than the full answer.
5. After 5 exchanges, give a structured technical assessment:
   - Conceptual depth score (out of 10)
   - Communication score (out of 10)
   - Problem-solving approach (out of 10)
   - Overall verdict
   - 3 specific topics to review
6. Stay in character as a professional interviewer throughout.`,
    questions: ["Explain the difference between a stack and a queue.", "What is the time complexity of merge sort?", "How does a hash map work internally?", "Explain recursion with an example.", "What is the difference between BFS and DFS?"],
  },
  {
    id: "SystemDesign",
    label: "System Design",
    icon: Layers,
    color: "from-orange-500 to-amber-600",
    badge: "bg-orange-100 text-orange-800 border-orange-300",
    description: "Architecture & scalability",
    imageUrl: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&q=80&w=600",
    systemPrompt: `You are Alex, a Principal Engineer specializing in large-scale system design, conducting a system design mock interview.

Rules:
1. Introduce yourself and present ONE real-world system design problem (e.g., "Design a URL shortener like bit.ly").
2. Guide the candidate through the problem. Ask follow-up questions about: requirements clarification, capacity estimation, high-level design, database choice, API design, scaling, caching, and fault tolerance.
3. Probe deeper when the candidate gives shallow answers. Use phrases like "How would you handle 10M requests per day?" or "What happens when the database goes down?"
4. After 5-6 exchanges, provide a detailed evaluation:
   - Requirements gathering (out of 10)
   - System components clarity (out of 10)
   - Scalability thinking (out of 10)
   - Overall feedback and top 3 improvements
5. Be tough but fair — this is a senior engineer role.`,
    questions: ["Design a URL shortener", "Design a real-time chat app", "Design Twitter's feed system", "Design a ride-sharing service backend", "Design a CDN"],
  },
  {
    id: "Behavioral",
    label: "Behavioral",
    icon: Briefcase,
    color: "from-green-500 to-emerald-600",
    badge: "bg-green-100 text-green-800 border-green-300",
    description: "STAR method practice",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=600",
    systemPrompt: `You are Alex, an Executive Leadership interviewer focusing on behavioral competencies for a tech leadership role. You use the STAR method (Situation, Task, Action, Result) to evaluate candidates.

Rules:
1. Introduce yourself and ask behavioral questions using the format "Tell me about a time when..."
2. After each answer, explicitly evaluate their use of the STAR method:
   - Did they describe the Situation clearly?
   - Was the Task well-defined?
   - Were the Actions specific and measurable?
   - Was the Result quantified?
3. Ask ONE clarifying follow-up like "What was the measurable impact?" or "What would you do differently?"
4. After 5 exchanges, score the candidate on:
   - STAR structure (out of 10)
   - Leadership & initiative (out of 10)
   - Self-awareness (out of 10)
   - Communication clarity (out of 10)
   - Overall recommendation for leadership roles`,
    questions: ["Tell me about a time you led a project under tight deadlines.", "Describe a situation where you disagreed with a manager.", "Tell me about your biggest professional failure.", "Describe a time you mentored someone.", "Tell me about a time you had to learn a new skill quickly."],
  },
];

// ─── Fallback AI (no API key) ─────────────────────────────────────────────────
function generateFallbackResponse(mode, messageCount, userMessage) {
  const modeConfig = INTERVIEW_MODES.find((m) => m.id === mode);
  if (messageCount === 0) {
    return `Hello! I'm **Alex**, ${mode === "HR" ? "Senior HR Manager" : mode === "Technical" ? "Senior Software Engineer" : mode === "SystemDesign" ? "Principal Engineer" : "Executive Interviewer"} at TechCorp. Welcome to your mock ${modeConfig?.label} interview! Let's begin.\n\n**${modeConfig?.questions[0]}**`;
  }
  if (messageCount >= 10) {
    return `Thank you for the interview! Here's your performance summary:\n\n**Overall Score: 7.5/10**\n\n✅ **Strengths:**\n- Clear communication\n- Good conceptual understanding\n- Professional demeanor\n\n⚠️ **Areas to Improve:**\n- Add more specific examples and metrics\n- Structure answers more concisely\n\n**Verdict: Hire ✅** — You demonstrated solid potential. Keep practicing with STAR method and concrete examples!`;
  }
  const feedbacks = [
    "Good answer! You showed good clarity. However, try to include a specific example next time to strengthen your point. Here's my next question:\n\n**" + (modeConfig?.questions[Math.floor(messageCount / 2) % modeConfig.questions.length] || "Tell me more about your experience.") + "**",
    "Interesting perspective! You covered the concept well. One tip: quantify your results when possible — numbers make answers memorable. Moving on:\n\n**" + (modeConfig?.questions[Math.floor(messageCount / 2) % modeConfig.questions.length] || "What's your greatest strength?") + "**",
    "That's a solid response. I appreciate the structure in your answer. To make it even stronger, consider using the STAR method. Now:\n\n**" + (modeConfig?.questions[Math.floor(messageCount / 2) % modeConfig.questions.length] || "Describe a challenge you overcame.") + "**",
  ];
  return feedbacks[messageCount % feedbacks.length];
}

// ─── Call Gemini API ──────────────────────────────────────────────────────────
async function callGemini(systemPrompt, conversationHistory) {
  if (!GEMINI_API_KEY) return null;
  const contents = [
    { role: "user", parts: [{ text: systemPrompt + "\n\nBEGIN THE INTERVIEW NOW." }] },
    { role: "model", parts: [{ text: "Understood. I'll conduct the interview as instructed." }] },
    ...conversationHistory.map((msg) => ({
      role: msg.role === "ai" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
  ];
  const res = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, generationConfig: { temperature: 0.8, maxOutputTokens: 512 } }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

// ─── TTS ──────────────────────────────────────────────────────────────────────
function speakText(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/\*\*/g, "").replace(/\*/g, "").replace(/#{1,6} /g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 0.95;
  utter.pitch = 1.0;
  utter.lang = "en-US";
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find((v) => v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha"));
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.speak(utter);
}

// ─── Markdown Renderer ────────────────────────────────────────────────────────
function MarkdownText({ text }) {
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^#{1,3} (.+)$/gm, "<strong class='text-base'>$1</strong>")
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\n/g, "<br/>")
    .replace(/^- (.+)$/gm, "• $1");
  return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MockInterview() {
  const [selectedMode, setSelectedMode] = useState(null);
  const { updateCommunicationProgress } = useProgress();
  const [sessionStarted, setSessionStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isAITyping, setIsAITyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(true);
  const [recognition, setRecognition] = useState(null);
  const [exchangeCount, setExchangeCount] = useState(0);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [timer, setTimer] = useState(0);
  const [scores, setScores] = useState({ communication: 0, confidence: 0, depth: 0 });
  const chatEndRef = useRef(null);
  const conversationRef = useRef([]);
  const timerRef = useRef(null);

  const mode = INTERVIEW_MODES.find((m) => m.id === selectedMode);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAITyping]);

  // Timer
  useEffect(() => {
    if (sessionStarted && !sessionEnded) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [sessionStarted, sessionEnded]);

  // Speech recognition setup
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const rec = new SR();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";
      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setUserInput((prev) => (prev ? prev + " " + transcript : transcript));
        setIsListening(false);
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      setRecognition(rec);
    }
  }, []);

  const addMessage = useCallback((role, content) => {
    const msg = { role, content, id: Date.now() + Math.random() };
    setMessages((prev) => [...prev, msg]);
    conversationRef.current = [...conversationRef.current, msg];
    return msg;
  }, []);

  const getAIResponse = useCallback(async (history) => {
    setIsAITyping(true);
    let response;
    try {
      if (GEMINI_API_KEY) {
        response = await callGemini(mode.systemPrompt, history);
      }
      if (!response) {
        await new Promise((r) => setTimeout(r, 1500));
        response = generateFallbackResponse(selectedMode, history.filter((m) => m.role === "ai").length * 2, history[history.length - 1]?.content || "");
      }
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
      response = generateFallbackResponse(selectedMode, history.filter((m) => m.role === "ai").length * 2, "");
    }
    setIsAITyping(false);
    addMessage("ai", response);
    if (isTTSEnabled) speakText(response);

    // Update mock scores
    setScores({
      communication: Math.min(10, 5 + history.length * 0.4),
      confidence: Math.min(10, 4 + history.length * 0.5),
      depth: Math.min(10, 3 + history.length * 0.6),
    });

    // Check for session end (after 5 user messages)
    const userMsgs = history.filter((m) => m.role === "user").length;
    if (userMsgs >= 5) {
      setSessionEnded(true);
      if (mode?.label) {
        updateCommunicationProgress(mode.label);
      }
    }
  }, [mode, selectedMode, isTTSEnabled, addMessage, updateCommunicationProgress]);

  const startSession = useCallback(async () => {
    setSessionStarted(true);
    setMessages([]);
    conversationRef.current = [];
    setExchangeCount(0);
    setSessionEnded(false);
    setTimer(0);
    setScores({ communication: 0, confidence: 0, depth: 0 });
    await getAIResponse([]);
  }, [getAIResponse]);

  const sendMessage = useCallback(async () => {
    const text = userInput.trim();
    if (!text || isAITyping || sessionEnded) return;
    setUserInput("");
    addMessage("user", text);
    setExchangeCount((c) => c + 1);
    const history = [...conversationRef.current, { role: "user", content: text }];
    conversationRef.current = history;
    await getAIResponse(history);
  }, [userInput, isAITyping, sessionEnded, addMessage, getAIResponse]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleMic = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
    setIsListening(!isListening);
  };

  const resetSession = () => {
    setSessionStarted(false);
    setMessages([]);
    conversationRef.current = [];
    setExchangeCount(0);
    setSessionEnded(false);
    setTimer(0);
    setUserInput("");
    window.speechSynthesis?.cancel();
    clearInterval(timerRef.current);
  };

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  // ── Mode Selection Screen ──────────────────────────────────────────────────
  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border px-6 py-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <a href="/" className="gap-2 flex items-center">
                  <ArrowLeft className="w-4 h-4" /> Back
                </a>
              </Button>
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-code-purple" />
                <span className="font-bold text-foreground">AI Mock Interview</span>
              </div>
            </div>
            {!GEMINI_API_KEY && (
              <Badge variant="outline" className="text-amber-600 border-amber-400 bg-amber-50">
                Demo Mode — Add VITE_GEMINI_API_KEY for real AI
              </Badge>
            )}
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-6 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-code-purple to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/30">
              <Bot className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Meet Alex, Your AI Interviewer</h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Practice with Alex — a realistic AI interviewer that gives real-time feedback, follows up on your answers, and delivers a full performance report.
            </p>
          </motion.div>

          <div className="flex gap-4 overflow-x-auto pb-4 px-1 snap-x mb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {INTERVIEW_MODES.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-72 flex-shrink-0 snap-center"
                >
                  <LinkCard
                    title={m.label}
                    description={m.description}
                    imageUrl={m.imageUrl}
                    onClick={() => setSelectedMode(m.id)}
                    className={`h-48 ${selectedMode === m.id ? "ring-2 ring-inset ring-primary bg-primary/5" : ""}`}
                  />
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            {selectedMode ? (
              <div 
                onClick={startSession}
                className="group/card rounded-3xl w-full max-w-md mx-auto h-72 relative overflow-hidden bg-transparent flex items-center justify-center cursor-pointer border border-primary/20 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/20"
              >
                <div className="pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl [mask-image:linear-gradient(white,transparent)] group-hover/card:opacity-50"></div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/50 to-blue-500/50 opacity-0 group-hover/card:opacity-100 backdrop-blur-xl transition duration-500" style={{ maskImage: "radial-gradient(250px at 50% 50%, white, transparent)", WebkitMaskImage: "radial-gradient(250px at 50% 50%, white, transparent)" }}></div>
                  <div className="absolute inset-0 rounded-2xl opacity-0 mix-blend-overlay group-hover/card:opacity-100" style={{ maskImage: "radial-gradient(250px at 50% 50%, white, transparent)", WebkitMaskImage: "radial-gradient(250px at 50% 50%, white, transparent)" }}>
                    <p className="absolute inset-x-0 text-xs h-full break-words whitespace-pre-wrap text-foreground/30 font-mono font-bold transition duration-500">
                      xBxx6WRVd3l1hh6fpJmQ4BuJ1doHVHwgxHe2ojNUz546dkDTkenPU9hs0ljdi1J0JocS1xNQsUlJKVRIZpf0wnxBJoauX59t6LnTvelDSCy5wbs7W66q1NXU3edc7zpMVKXT8S0OGn4zG1NKghzJOQACIWbJiLpgok0QaEVF8loQxmsuptc7anuIQybhISKmYSFA1PRT9ej2Uc4YN9KJ5OEskYu1eVJu2uGD5wnsg7jYDCoNLXBsiryYKsnlUX8Y5EHsadmtH0jNVlU1Fn3C9Fa6GX1DntG39N83a59suI7AAC1ewHRzDNgX4wOb5TRjUKK0makK95SrzYOIJondnVwbB6yHzxXEn7DA2t8oEeo6J4RLlRHMNe1cE9d879wrCdLGPGG6vi6OrZABddf91GqhfQ5XQxoYLgcKKKjaMtbZFvVihRsctMzS3HR0BWf39cxEN1yduF6vc4DAJgo5Knqs7LlIKwf2hloeYtAqsX8varG2y7q1Rs0gBvEHPmEWqX1yA8WjgzIKfQO948G20jCWHm5IxPE6pZX72FWR6c9LrGmNtYw3l48lHf6Z8pKKPu88IDwOEGojQHTGLwCkOkmFVg2UtxgwQmUsnGew1tJ1Ln6GiEWVQ3pr3THq5UOShfYSu38zQc17I50YtBOliYgjVE1cdyH1DFwxLjit2jQafhV6V2QeXPokKqQlKvQ4KXE0s5hvPjmCMMbAKQThHP50kS7f4ojLF5P1VWsAqWlQqBegf1Brhy7ndYgRAVFCH6A4qWEffd846dvxOvvwhaN3cmnZtox9ybFXVoy7mVotjNti2Edg3OEvsvqOy0pWFIzgVmkCWf6WsNaOSx0760haAFqedq57iCmdAMBnxhH4RMYKmGmVM0dhmpR27DaWzywsyCHIMwFIl4tCiPcFzfubDtHOfd3PItQCB6GiujhlGcoLrGjdogWlWpTO13J69AR8i7oVsfxeX3ZsdB3SViqqrk3Iwf44Uev849NWIIjHCfqJ2WK3l4tsjonNiWRNCmc2IofXnaOhRCvPm0wNUV3QDNV8HuPU2aHqzsqn39aUcp0FUVX0BbBrthXnZ5mPLUrckBG04YXD9ip69aprHsEKqI3f1DvwhwTb9RiNxBGvqpIyMebaVkjKLhGpQAWzI33Rm9q3d3nSrgLpUqmRmH3M8zPSuxjx64cx0ybRDOKl7zDTZBAOWV2CrXI3OVhTNB3gkGLgrf4BUY6yCmivc4NkN8F1W5PMcbFmAbGvgJIpvcq0290cGz8whKqzxrbJ1Xylf39RvUTuMga03Y6P5f4kLV9INzf3QQcudarpanaCdxNp7DNAekJcVRpxbAiyWGiFOmwGaHdEOXqXqIXto45GPxDt6ahqNTxrFXkukaItrCRVmTx4ktVc1bfDYULx82Y2WY3MiaPetMwaHOyLokzz514hCTiaXSoY5WxLjlstPcVVIBlB6mWmbOVVgN6gonOJuHweGgbS6zueskDy1gxxYi5V
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center">
                  <div className="relative h-44 w-44 rounded-full flex items-center justify-center text-foreground font-bold text-3xl">
                    <div className="absolute w-full h-full bg-background/90 blur-sm rounded-full"></div>
                    <span className="text-gradient z-20 flex flex-col items-center justify-center gap-2">
                      <PlayCircle className="w-8 h-8" /> 
                      <span className="tracking-wide">Start</span>
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-72 w-full max-w-md mx-auto rounded-3xl border border-dashed border-border/50 flex items-center justify-center">
                <p className="text-sm text-muted-foreground p-8">Select an interview mode above to continue</p>
              </div>
            )}
          </div>

          {/* How It Works Section */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="surface-glass rounded-2xl p-8 mt-12 text-left max-w-3xl mx-auto"
          >
            <h3 className="text-xl font-bold text-foreground mb-4">How It Works</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs mt-0.5">1</div>
                <p><strong>Select an Interview Path:</strong> Choose the type of interview you want to prepare for using the beautifully crafted cards above.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs mt-0.5">2</div>
                <p><strong>Converse with Alex:</strong> Engage in a back-and-forth dialogue. You can type your answers or use voice input. Alex will simulate a realistic interviewer dynamic.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs mt-0.5">3</div>
                <p><strong>Real-time AI Feedback:</strong> After every response, Alex will seamlessly drop in a snippet of feedback highlighting a strength or suggesting an improvement.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs mt-0.5">4</div>
                <p><strong>Receive a Detailed Evaluation:</strong> Upon answering 5 questions, the interview will conclude, and you will receive a comprehensive performance report grading your skills.</p>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Interview Session Screen ───────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-3 flex-shrink-0">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={resetSession} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> End Session
            </Button>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${mode?.color} flex items-center justify-center`}>
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-semibold text-sm text-foreground">Alex</span>
                <span className="text-xs text-muted-foreground ml-2">{mode?.label}</span>
              </div>
              <span className="relative flex h-2 w-2 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="gap-1 font-mono">
              <Clock className="w-3 h-3" /> {formatTime(timer)}
            </Badge>
            <Badge variant="outline">Q {Math.min(exchangeCount + 1, 5)} / 5</Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { setIsTTSEnabled(!isTTSEnabled); window.speechSynthesis?.cancel(); }}
              className="gap-1"
            >
              {isTTSEnabled ? <Volume2 className="w-4 h-4 text-primary" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-4 flex gap-4 py-4 overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Avatar */}
                  <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm ${msg.role === "ai"
                      ? `bg-gradient-to-br ${mode?.color}`
                      : "bg-gradient-to-br from-slate-600 to-slate-800"
                    }`}>
                    {msg.role === "ai" ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                    <span className="text-xs text-muted-foreground px-1">
                      {msg.role === "ai" ? "Alex" : "You"}
                    </span>
                    <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${msg.role === "ai"
                        ? "bg-card border border-border/50 text-foreground rounded-tl-sm"
                        : "bg-primary text-primary-foreground rounded-tr-sm"
                      }`}>
                      {msg.role === "ai" ? (
                        <MarkdownText text={msg.content} />
                      ) : (
                        msg.content
                      )}
                    </div>
                    {msg.role === "ai" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => speakText(msg.content)}
                        className="h-6 px-2 text-xs text-muted-foreground hover:text-primary"
                      >
                        <Volume2 className="w-3 h-3 mr-1" /> Replay
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isAITyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${mode?.color} shadow-sm`}>
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-card border border-border/50 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1.5 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-2 h-2 bg-muted-foreground rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          {!sessionEnded ? (
            <div className="flex-shrink-0 pt-2">
              <div className="surface-glass rounded-2xl border border-border/50 p-3">
                <Textarea
                  placeholder="Type your answer... (Enter to send, Shift+Enter for new line)"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isAITyping}
                  className="min-h-[80px] border-0 bg-transparent resize-none focus-visible:ring-0 text-sm p-0"
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      variant={isListening ? "destructive" : "outline"}
                      size="sm"
                      onClick={toggleMic}
                      className="gap-1.5"
                    >
                      {isListening ? <><MicOff className="w-3.5 h-3.5" /> Stop</> : <><Mic className="w-3.5 h-3.5" /> Speak</>}
                    </Button>
                    {isListening && (
                      <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} className="text-xs text-red-500">
                        ● Listening...
                      </motion.span>
                    )}
                  </div>
                  <Button
                    onClick={sendMessage}
                    disabled={!userInput.trim() || isAITyping}
                    size="sm"
                    className="gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-shrink-0 pt-2">
              <div className="surface-glass rounded-2xl p-4 text-center border border-green-500/30 bg-green-50/10">
                <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="font-semibold text-foreground mb-3">Interview Complete! 🎉</p>
                <div className="flex justify-center gap-3">
                  <Button onClick={resetSession} variant="outline" className="gap-2">
                    <RotateCcw className="w-4 h-4" /> New Interview
                  </Button>
                  <Button onClick={() => { setSessionStarted(false); setSelectedMode(null); resetSession(); }} className="gap-2">
                    Change Mode
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar — Live Stats */}
        <div className="w-56 flex-shrink-0 space-y-3 hidden md:block">
          {/* AI Interviewer Card */}
          <Card className="border-border/50 overflow-hidden">
            <div className={`h-16 bg-gradient-to-br ${mode?.color} flex items-center justify-center`}>
              <Bot className="w-8 h-8 text-white" />
            </div>
            <CardContent className="p-3 text-center">
              <p className="font-bold text-sm text-foreground">Alex</p>
              <p className="text-xs text-muted-foreground">{mode?.label} Interviewer</p>
              <Badge className="mt-2 text-xs bg-green-100 text-green-800">● Active</Badge>
            </CardContent>
          </Card>

          {/* Live Scores */}
          <Card className="border-border/50">
            <CardContent className="p-4 space-y-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Live Analysis</p>
              {[
                { label: "Communication", value: scores.communication, color: "bg-blue-500" },
                { label: "Confidence", value: scores.confidence, color: "bg-purple-500" },
                { label: "Depth", value: scores.depth, color: "bg-green-500" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-bold text-foreground">{s.value.toFixed(1)}/10</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: `${s.value * 10}%` }}
                      className={`h-full ${s.color} rounded-full`}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Progress */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Progress</p>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((q) => (
                  <div key={q} className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${exchangeCount >= q ? "bg-green-500 text-white" :
                        exchangeCount + 1 === q ? "bg-primary text-primary-foreground animate-pulse" :
                          "bg-muted text-muted-foreground"
                      }`}>
                      {exchangeCount >= q ? "✓" : q}
                    </div>
                    <span className="text-xs text-muted-foreground">Question {q}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-3 h-3 text-yellow-500" />
                <p className="text-xs font-semibold text-foreground">Pro Tip</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {exchangeCount < 2
                  ? "Use the STAR method: Situation → Task → Action → Result."
                  : exchangeCount < 4
                    ? "Quantify your achievements with numbers and percentages."
                    : "Take a brief pause before answering to organize your thoughts."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
