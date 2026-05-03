import React, { createContext, useContext, useState, ReactNode } from "react";

interface TopicProgress {
  name: string;
  problems: number;
  solved: number;
}

interface ModuleProgress {
  id: string;
  label: string;
  progress: number;
  topics: TopicProgress[];
}

interface Stats {
  streak: number;
  problemsSolved: number;
  hoursPracticed: number;
  accuracy: number; // percentage
}

interface ProgressContextType {
  codingData: ModuleProgress;
  aptitudeData: ModuleProgress;
  communicationData: ModuleProgress;
  stats: Stats;
  updateCodingProgress: (topicName: string) => void;
  updateAptitudeProgress: (topicName: string, earnedXp: number, isCorrect: boolean) => void;
  updateCommunicationProgress: (topicName: string) => void;
}

const defaultCoding: ModuleProgress = {
  id: "coding",
  label: "Coding",
  progress: 0,
  topics: [
    { name: "Arrays", problems: 1, solved: 0 },
    { name: "Linked List", problems: 1, solved: 0 },
    { name: "Stack", problems: 1, solved: 0 },
    { name: "Dynamic Programming", problems: 2, solved: 0 },
  ],
};

const defaultAptitude: ModuleProgress = {
  id: "aptitude",
  label: "Aptitude",
  progress: 0,
  topics: [
    { name: "Quantitative Ability", problems: 13, solved: 0 },
    { name: "Logical Reasoning", problems: 12, solved: 0 },
    { name: "Data Interpretation", problems: 5, solved: 0 },
    { name: "Verbal Ability", problems: 7, solved: 0 },
    { name: "Coding Aptitude", problems: 15, solved: 0 },
  ],
};

const defaultCommunication: ModuleProgress = {
  id: "communication",
  label: "Communication",
  progress: 0,
  topics: [
    { name: "HR Interview", problems: 1, solved: 0 },
    { name: "Technical", problems: 1, solved: 0 },
    { name: "System Design", problems: 1, solved: 0 },
    { name: "Behavioral", problems: 1, solved: 0 },
  ],
};

const defaultStats: Stats = {
  streak: 0,
  problemsSolved: 0,
  hoursPracticed: 0,
  accuracy: 100,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [codingData, setCodingData] = useState<ModuleProgress>(defaultCoding);
  const [aptitudeData, setAptitudeData] = useState<ModuleProgress>(defaultAptitude);
  const [communicationData, setCommunicationData] = useState<ModuleProgress>(defaultCommunication);
  const [stats, setStats] = useState<Stats>(defaultStats);

  // Helper to recalculate overall module progress based on topics
  const recalculateProgress = (moduleData: ModuleProgress) => {
    let totalSolved = 0;
    let totalProblems = 0;
    moduleData.topics.forEach((t) => {
      totalSolved += t.solved;
      totalProblems += t.problems;
    });
    return totalProblems === 0 ? 0 : Math.round((totalSolved / totalProblems) * 100);
  };

  const updateCodingProgress = (topicName: string) => {
    setCodingData((prev) => {
      const newTopics = prev.topics.map((t) =>
        t.name === topicName ? { ...t, solved: Math.min(t.solved + 1, t.problems) } : t
      );
      // If the topic doesn't exist, we could optionally add it, but here we just ignore
      const updated = { ...prev, topics: newTopics };
      updated.progress = recalculateProgress(updated);
      return updated;
    });

    setStats((prev) => ({
      ...prev,
      problemsSolved: prev.problemsSolved + 1,
      // For a real app, accuracy might be tracked differently (e.g., successful vs failed runs)
    }));
  };

  const updateAptitudeProgress = (topicName: string, earnedXp: number, isCorrect: boolean) => {
    if (isCorrect) {
      setAptitudeData((prev) => {
        const newTopics = prev.topics.map((t) =>
          t.name.includes(topicName) || topicName.includes(t.name) ? { ...t, solved: Math.min(t.solved + 1, t.problems) } : t
        );
        const updated = { ...prev, topics: newTopics };
        updated.progress = recalculateProgress(updated);
        return updated;
      });

      setStats((prev) => ({
        ...prev,
        problemsSolved: prev.problemsSolved + 1,
      }));
    }
    // We could adjust accuracy here based on isCorrect, or streak
  };

  const updateCommunicationProgress = (topicName: string) => {
    setCommunicationData((prev) => {
      const newTopics = prev.topics.map((t) =>
        t.name === topicName ? { ...t, solved: Math.min(t.solved + 1, t.problems) } : t
      );
      const updated = { ...prev, topics: newTopics };
      updated.progress = recalculateProgress(updated);
      return updated;
    });
  };

  return (
    <ProgressContext.Provider
      value={{
        codingData,
        aptitudeData,
        communicationData,
        stats,
        updateCodingProgress,
        updateAptitudeProgress,
        updateCommunicationProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};
