import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Clock,
    Lightbulb,
    CheckCircle2,
    XCircle,
    Trophy,
    Zap,
    Brain,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { aptitudeQuestions } from "./Aptitude";
import { useProgress } from "@/contexts/ProgressContext";

const difficultyColors = {
    Easy: "text-green-600 bg-green-50 border-green-200",
    Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
    Hard: "text-red-600 bg-red-50 border-red-200",
};

export default function AptitudeQuestion() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const questionId = parseInt(id || "1");
    const question = aptitudeQuestions.find((q) => q.id === questionId);
    const { updateAptitudeProgress } = useProgress();

    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(question?.timeLimitSec || 60);
    const [timerActive, setTimerActive] = useState(true);
    const [showHint, setShowHint] = useState(false);
    const [hintIndex, setHintIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [xpGained, setXpGained] = useState(0);
    const [timeBonus, setTimeBonus] = useState(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const currentIndex = aptitudeQuestions.findIndex((q) => q.id === questionId);
    const prevQuestion = aptitudeQuestions[currentIndex - 1];
    const nextQuestion = aptitudeQuestions[currentIndex + 1];

    // Reset on question change
    useEffect(() => {
        setSelectedOption(null);
        setSubmitted(false);
        setTimeLeft(question?.timeLimitSec || 60);
        setTimerActive(true);
        setShowHint(false);
        setHintIndex(0);
        setXpGained(0);
        setTimeBonus(0);
    }, [questionId, question?.timeLimitSec]);

    // Countdown timer
    useEffect(() => {
        if (!timerActive || submitted) return;
        timerRef.current = setInterval(() => {
            setTimeLeft((t) => {
                if (t <= 1) {
                    clearInterval(timerRef.current!);
                    setTimerActive(false);
                    setSubmitted(true);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current!);
    }, [timerActive, submitted, questionId]);

    const handleSubmit = useCallback(() => {
        if (submitted || selectedOption === null) return;
        clearInterval(timerRef.current!);
        setTimerActive(false);
        setSubmitted(true);

        const isCorrect = selectedOption === question?.correctAnswer;
        if (isCorrect) {
            const bonus = Math.floor((timeLeft / (question?.timeLimitSec || 60)) * (question?.points || 10));
            const earned = (question?.points || 10) + bonus;
            setXpGained(earned);
            setTimeBonus(bonus);
            setScore((s) => s + earned);
            setStreak((s) => s + 1);
            if (question) {
                updateAptitudeProgress(question.topic, earned, true);
            }
        } else {
            setStreak(0);
            if (question) {
                updateAptitudeProgress(question.topic, 0, false);
            }
        }
    }, [submitted, selectedOption, question, timeLeft, updateAptitudeProgress]);

    const handleHint = () => {
        if (!question?.hints?.length) return;
        setShowHint(true);
        setHintIndex((i) => Math.min(i + 1, (question.hints?.length || 1) - 1));
    };

    if (!question) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-muted-foreground mb-4">Question not found.</p>
                    <Button onClick={() => navigate("/aptitude")}>
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Aptitude
                    </Button>
                </div>
            </div>
        );
    }

    const isCorrect = submitted && selectedOption === question.correctAnswer;
    const timedOut = submitted && selectedOption === null;
    const timePercent = (timeLeft / question.timeLimitSec) * 100;
    const timerColor = timePercent > 50 ? "bg-green-500" : timePercent > 25 ? "bg-yellow-500" : "bg-red-500";

    const optionLetters = ["A", "B", "C", "D"];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border px-6 py-4 sticky top-0 bg-background/80 backdrop-blur z-10">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/aptitude">
                            <Button variant="ghost" size="sm" className="gap-2">
                                <ArrowLeft className="w-4 h-4" /> Back
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <Brain className="w-5 h-5 text-code-orange" />
                            <span className="font-bold text-foreground">Aptitude Training</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {streak > 1 && (
                            <Badge className="bg-orange-500 text-white gap-1">
                                🔥 {streak} Streak
                            </Badge>
                        )}
                        <Badge variant="outline" className="gap-1">
                            <Zap className="w-3 h-3 text-yellow-500" />
                            {score} XP
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                            {currentIndex + 1} / {aptitudeQuestions.length}
                        </span>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Question Panel */}
                    <div className="lg:col-span-2 space-y-5">
                        {/* Question Card */}
                        <motion.div
                            key={questionId}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="surface-glass rounded-2xl p-6"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3 flex-wrap">
                                    <Badge variant="outline" className={difficultyColors[question.difficulty as keyof typeof difficultyColors]}>
                                        {question.difficulty}
                                    </Badge>
                                    <Badge variant="outline">{question.topic}</Badge>
                                    <Badge variant="outline" className="gap-1">
                                        <Zap className="w-3 h-3 text-yellow-500" />
                                        {question.points} pts
                                    </Badge>
                                </div>
                            </div>

                            <h2 className="text-lg font-semibold text-foreground leading-relaxed mb-6">
                                <span className="text-muted-foreground mr-2">Q{question.id}.</span>
                                {question.description}
                            </h2>

                            {/* Options */}
                            <div className="space-y-3">
                                {question.options.map((option, i) => {
                                    const isSelected = selectedOption === i;
                                    const isCorrectOption = i === question.correctAnswer;

                                    let optionStyle = "border-border/50 hover:border-primary/50 hover:bg-primary/5";
                                    if (submitted) {
                                        if (isCorrectOption) optionStyle = "border-green-500 bg-green-50 dark:bg-green-950/30";
                                        else if (isSelected && !isCorrectOption) optionStyle = "border-red-500 bg-red-50 dark:bg-red-950/30";
                                        else optionStyle = "border-border/30 opacity-60";
                                    } else if (isSelected) {
                                        optionStyle = "border-primary bg-primary/10";
                                    }

                                    return (
                                        <motion.button
                                            key={i}
                                            whileHover={!submitted ? { scale: 1.01 } : {}}
                                            whileTap={!submitted ? { scale: 0.99 } : {}}
                                            onClick={() => !submitted && setSelectedOption(i)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${optionStyle} ${!submitted ? "cursor-pointer" : "cursor-default"}`}
                                        >
                                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${submitted && isCorrectOption ? "bg-green-500 text-white" :
                                                    submitted && isSelected && !isCorrectOption ? "bg-red-500 text-white" :
                                                        isSelected ? "bg-primary text-primary-foreground" :
                                                            "bg-muted text-muted-foreground"
                                                }`}>
                                                {submitted && isCorrectOption ? <CheckCircle2 className="w-4 h-4" /> :
                                                    submitted && isSelected && !isCorrectOption ? <XCircle className="w-4 h-4" /> :
                                                        optionLetters[i]}
                                            </span>
                                            <span className="text-sm font-medium text-foreground">{option}</span>
                                        </motion.button>
                                    );
                                })}
                            </div>

                            {/* Action Buttons */}
                            {!submitted && (
                                <div className="flex items-center gap-3 mt-6">
                                    <Button
                                        onClick={handleSubmit}
                                        disabled={selectedOption === null}
                                        className="flex-1"
                                        size="lg"
                                    >
                                        Submit Answer
                                    </Button>
                                    {question.hints && question.hints.length > 0 && (
                                        <Button variant="outline" onClick={handleHint} className="gap-2" size="lg">
                                            <Lightbulb className="w-4 h-4 text-yellow-500" />
                                            Hint
                                        </Button>
                                    )}
                                </div>
                            )}

                            {/* Result Banner */}
                            <AnimatePresence>
                                {submitted && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`mt-5 p-4 rounded-xl border-2 ${timedOut ? "border-orange-400 bg-orange-50 dark:bg-orange-950/30" :
                                                isCorrect ? "border-green-500 bg-green-50 dark:bg-green-950/30" :
                                                    "border-red-500 bg-red-50 dark:bg-red-950/30"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            {timedOut ? (
                                                <><Clock className="w-5 h-5 text-orange-500" /><span className="font-bold text-orange-700">Time's up!</span></>
                                            ) : isCorrect ? (
                                                <><CheckCircle2 className="w-5 h-5 text-green-600" /><span className="font-bold text-green-700">Correct! 🎉</span>
                                                    {xpGained > 0 && <Badge className="bg-yellow-500 text-white ml-auto">+{xpGained} XP {timeBonus > 0 && `(+${timeBonus} speed bonus)`}</Badge>}</>
                                            ) : (
                                                <><XCircle className="w-5 h-5 text-red-600" /><span className="font-bold text-red-700">Incorrect</span></>
                                            )}
                                        </div>
                                        {!timedOut && !isCorrect && (
                                            <p className="text-sm text-red-700 mb-2">
                                                Correct answer: <strong>{optionLetters[question.correctAnswer]}. {question.options[question.correctAnswer]}</strong>
                                            </p>
                                        )}
                                        {/* Explanation */}
                                        <div className="mt-3 p-3 bg-background/60 rounded-lg border border-border/50">
                                            <div className="flex items-center gap-2 mb-1">
                                                <BookOpen className="w-4 h-4 text-primary" />
                                                <span className="text-xs font-semibold text-primary uppercase tracking-wide">Explanation</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground leading-relaxed">{question.explanation}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Hint Display */}
                        <AnimatePresence>
                            {showHint && question.hints && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="surface-glass rounded-xl p-4 border-yellow-400/50 border"
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <Lightbulb className="w-4 h-4 text-yellow-500" />
                                        <span className="text-sm font-semibold text-yellow-600">Hint {hintIndex + 1}</span>
                                    </div>
                                    <p className="text-sm text-foreground">{question.hints[hintIndex]}</p>
                                    {hintIndex < (question.hints.length - 1) && !submitted && (
                                        <Button variant="ghost" size="sm" onClick={handleHint} className="mt-2 text-yellow-600">
                                            Show next hint →
                                        </Button>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation */}
                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center justify-between gap-3"
                            >
                                <Button
                                    variant="outline"
                                    onClick={() => prevQuestion && navigate(`/aptitude/${prevQuestion.id}`)}
                                    disabled={!prevQuestion}
                                    className="gap-2"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Previous
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSelectedOption(null);
                                        setSubmitted(false);
                                        setTimeLeft(question.timeLimitSec);
                                        setTimerActive(true);
                                        setShowHint(false);
                                    }}
                                    className="gap-2"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    Retry
                                </Button>
                                <Button
                                    onClick={() => nextQuestion ? navigate(`/aptitude/${nextQuestion.id}`) : navigate("/aptitude")}
                                    className="gap-2"
                                >
                                    {nextQuestion ? "Next Question" : "Back to List"}
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </motion.div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-4">
                        {/* Timer */}
                        <motion.div
                            key={`timer-${questionId}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`surface-glass rounded-2xl p-5 text-center ${submitted ? "opacity-60" : ""}`}
                        >
                            <div className="flex items-center justify-center gap-2 mb-3">
                                <Clock className={`w-5 h-5 ${timePercent < 25 && !submitted ? "text-red-500 animate-pulse" : "text-muted-foreground"}`} />
                                <span className="text-sm font-medium text-muted-foreground">Time Remaining</span>
                            </div>
                            <motion.div
                                key={timeLeft}
                                animate={timePercent < 25 && !submitted ? { scale: [1, 1.05, 1] } : {}}
                                transition={{ duration: 0.5 }}
                                className={`text-5xl font-bold tabular-nums mb-3 ${submitted ? "text-muted-foreground" :
                                        timePercent > 50 ? "text-green-600" :
                                            timePercent > 25 ? "text-yellow-600" :
                                                "text-red-600"
                                    }`}
                            >
                                {timeLeft}s
                            </motion.div>
                            <Progress
                                value={submitted ? 0 : timePercent}
                                className="h-2"
                            />
                        </motion.div>

                        {/* Progress Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="surface-glass rounded-2xl p-4"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <Trophy className="w-4 h-4 text-yellow-500" />
                                <span className="text-sm font-semibold text-foreground">Session Stats</span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Score</span>
                                    <span className="font-bold text-foreground">{score} XP</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Streak</span>
                                    <span className="font-bold text-foreground">🔥 {streak}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Question</span>
                                    <span className="font-bold text-foreground">{currentIndex + 1} / {aptitudeQuestions.length}</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Quick Nav */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="surface-glass rounded-2xl p-4"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <ArrowRight className="w-4 h-4 text-primary" />
                                <span className="text-sm font-semibold text-foreground">Quick Jump</span>
                            </div>
                            <div className="grid grid-cols-6 gap-1.5">
                                {aptitudeQuestions.slice(0, 30).map((q) => (
                                    <button
                                        key={q.id}
                                        onClick={() => navigate(`/aptitude/${q.id}`)}
                                        className={`w-7 h-7 rounded text-xs font-bold transition-all ${q.id === questionId
                                                ? "bg-primary text-primary-foreground"
                                                : q.solved
                                                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                            }`}
                                    >
                                        {q.id}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
