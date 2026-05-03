import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function FeedbackCard({ feedback }) {
  const getScoreColor = (score) => {
    if (score > 75) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getProgressColor = (score) => {
    if (score > 75) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const scores = [
    { label: "Confidence", value: feedback.confidenceScore },
    { label: "Fluency", value: feedback.fluencyScore },
    { label: "Clarity", value: feedback.clarityScore },
    { label: "Grammar", value: feedback.grammarScore },
    { label: "Overall", value: feedback.overallScore },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="shadow-lg border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <span>AI Feedback</span>
            <Badge variant="outline" className="bg-primary/10 text-primary">
              {feedback.overallScore}/100
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Scores */}
          <div className="space-y-4">
            {scores.map((score, index) => (
              <motion.div
                key={score.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{score.label}</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.value)}`}>
                    {score.value}%
                  </span>
                </div>
                <div className="relative">
                  <Progress
                    value={score.value}
                    className="h-3"
                    style={{
                      background: '#e5e7eb'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Improvement Suggestions */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold">Improvement Suggestions</h4>
            <ul className="space-y-2">
              {feedback.suggestions.map((suggestion, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary mt-0.5">•</span>
                  {suggestion}
                </motion.li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
