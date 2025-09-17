import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Maximize,
  Settings,
  BookOpen,
  Brain,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { EmotionMonitor } from "@/components/EmotionDetection/EmotionMonitor";

interface Lesson {
  id: string;
  title: string;
  duration: number;
  difficulty: "easy" | "medium" | "hard";
  concepts: string[];
  adaptiveLevel: number;
}

interface CoursePlayerProps {
  courseTitle: string;
  currentLesson: Lesson;
  progress: number;
  className?: string;
}

export function CoursePlayer({ 
  courseTitle, 
  currentLesson, 
  progress,
  className 
}: CoursePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState([80]);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showEmotionMonitor, setShowEmotionMonitor] = useState(true);
  const [currentEmotion, setCurrentEmotion] = useState<"happy" | "focused" | "confused" | "frustrated" | "bored">("focused");
  const [adaptiveMode, setAdaptiveMode] = useState(true);
  const [difficultyAdjustments, setDifficultyAdjustments] = useState(0);

  // Simulate video progress
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTime(prev => {
        if (prev >= currentLesson.duration) {
          setIsPlaying(false);
          return currentLesson.duration;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentLesson.duration]);

  // Adaptive learning based on emotion
  useEffect(() => {
    if (!adaptiveMode) return;

    if (currentEmotion === "confused" || currentEmotion === "frustrated") {
      // Suggest easier content or provide hints
      if (difficultyAdjustments < 2) {
        setDifficultyAdjustments(prev => prev + 1);
      }
    } else if (currentEmotion === "bored" && difficultyAdjustments > -2) {
      // Increase difficulty
      setDifficultyAdjustments(prev => prev - 1);
    }
  }, [currentEmotion, adaptiveMode, difficultyAdjustments]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-success text-success-foreground";
      case "medium": return "bg-warning text-warning-foreground";
      case "hard": return "bg-destructive text-destructive-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getAdaptiveMessage = () => {
    if (difficultyAdjustments > 0) {
      return {
        message: `Content simplified based on your ${currentEmotion} state`,
        icon: Lightbulb,
        color: "text-warning"
      };
    } else if (difficultyAdjustments < 0) {
      return {
        message: `Challenge level increased - you're doing great!`,
        icon: Target,
        color: "text-success"
      };
    }
    return null;
  };

  const adaptiveMessage = getAdaptiveMessage();

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Course Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{courseTitle}</h1>
          <p className="text-muted-foreground">{currentLesson.title}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={getDifficultyColor(currentLesson.difficulty)}>
            {currentLesson.difficulty}
          </Badge>
          <Badge variant="secondary">
            Level {currentLesson.adaptiveLevel + difficultyAdjustments}
          </Badge>
        </div>
      </div>

      {/* Adaptive Learning Alert */}
      {adaptiveMessage && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-primary" />
              <adaptiveMessage.icon className={`h-4 w-4 ${adaptiveMessage.color}`} />
              <span className="text-sm font-medium">{adaptiveMessage.message}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Video Player */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardContent className="p-0">
              {/* Video Area */}
              <div className="relative aspect-video bg-black rounded-t-lg flex items-center justify-center">
                <div className="text-white text-center">
                  {/* Placeholder for video content */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center">
                      <BookOpen className="h-16 w-16 mx-auto mb-4 text-white/80" />
                      <h3 className="text-lg font-semibold mb-2">Interactive Learning Content</h3>
                      <p className="text-white/70">Adaptive multimedia lesson based on your learning style</p>
                    </div>
                  </div>
                  
                  {/* Play/Pause Button Overlay */}
                  <Button
                    size="lg"
                    variant="secondary"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full w-16 h-16"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                  </Button>
                </div>
              </div>

              {/* Controls */}
              <div className="p-4 space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(currentLesson.duration)}</span>
                  </div>
                  <Progress 
                    value={(currentTime / currentLesson.duration) * 100} 
                    className="w-full cursor-pointer"
                  />
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="ghost">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="ghost">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4">
                    {/* Volume */}
                    <div className="flex items-center space-x-2">
                      <Volume2 className="h-4 w-4" />
                      <Slider
                        value={volume}
                        onValueChange={setVolume}
                        max={100}
                        step={1}
                        className="w-20"
                      />
                    </div>

                    {/* Speed */}
                    <Badge variant="outline" className="cursor-pointer">
                      {playbackSpeed}x
                    </Badge>

                    <Button size="sm" variant="ghost">
                      <Settings className="h-4 w-4" />
                    </Button>
                    
                    <Button size="sm" variant="ghost">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lesson Content */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Key Concepts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentLesson.concepts.map((concept, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="text-sm">{concept}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Elements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span>Learning Objectives</span>
                </h4>
                <div className="space-y-2">
                  {[
                    "Understand core mathematical principles",
                    "Apply concepts to real-world problems",
                    "Master problem-solving techniques"
                  ].map((objective, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm">{objective}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Study Tips</span>
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="h-4 w-4 text-warning mt-0.5" />
                    <span className="text-sm">Take notes while watching</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-destructive mt-0.5" />
                    <span className="text-sm">Pause if concepts feel unclear</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emotion Monitor Sidebar */}
        <div className="lg:col-span-1">
          {showEmotionMonitor && (
            <EmotionMonitor
              isActive={isPlaying}
              onEmotionChange={(emotionData) => setCurrentEmotion(emotionData.emotion)}
              className="sticky top-4"
            />
          )}
        </div>
      </div>
    </div>
  );
}