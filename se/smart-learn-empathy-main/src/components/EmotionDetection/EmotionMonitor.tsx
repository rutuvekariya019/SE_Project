import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  Camera,
  Mic,
  Eye,
  Heart,
  Brain,
  Activity,
  Pause,
  Play,
  Settings,
  AlertTriangle,
  CheckCircle,
  Coffee,
} from "lucide-react";
import emotionIcon from "@/assets/emotion-icon.png";

interface EmotionData {
  emotion: "happy" | "focused" | "confused" | "frustrated" | "bored";
  confidence: number;
  timestamp: Date;
  recommendations?: string[];
}

interface EmotionMonitorProps {
  isActive?: boolean;
  onEmotionChange?: (emotion: EmotionData) => void;
  className?: string;
}

export function EmotionMonitor({ isActive = false, onEmotionChange, className }: EmotionMonitorProps) {
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData>({
    emotion: "focused",
    confidence: 85,
    timestamp: new Date(),
  });
  const [isMonitoring, setIsMonitoring] = useState(isActive);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [sessionData, setSessionData] = useState({
    duration: "00:15:42",
    avgFocus: 82,
    emotionHistory: [
      { emotion: "focused", duration: "12m", percentage: 60 },
      { emotion: "happy", duration: "5m", percentage: 25 },
      { emotion: "confused", duration: "3m", percentage: 15 },
    ] as Array<{ emotion: string; duration: string; percentage: number }>,
  });
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulate emotion detection (in real implementation, this would use ML models)
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const emotions: EmotionData["emotion"][] = ["happy", "focused", "confused", "frustrated", "bored"];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
      
      const newEmotionData: EmotionData = {
        emotion: randomEmotion,
        confidence,
        timestamp: new Date(),
        recommendations: getRecommendations(randomEmotion),
      };
      
      setCurrentEmotion(newEmotionData);
      onEmotionChange?.(newEmotionData);
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [isMonitoring, onEmotionChange]);

  const getRecommendations = (emotion: EmotionData["emotion"]): string[] => {
    switch (emotion) {
      case "confused":
        return [
          "Take a 5-minute break to review previous concepts",
          "Try a different learning approach (visual/audio)",
          "Reach out to instructor for clarification",
        ];
      case "frustrated":
        return [
          "Take a 10-minute break and stretch",
          "Switch to an easier topic temporarily",
          "Use breathing exercises to reset focus",
        ];
      case "bored":
        return [
          "Increase difficulty level",
          "Try interactive exercises",
          "Set mini-challenges for engagement",
        ];
      case "happy":
        return [
          "Great job! Continue with current pace",
          "Consider challenging yourself with advanced topics",
        ];
      case "focused":
        return [
          "Excellent focus! Keep up the momentum",
          "Perfect time for complex problem-solving",
        ];
      default:
        return [];
    }
  };

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case "happy": return "text-emotion-happy bg-emotion-happy/10 border-emotion-happy/20";
      case "focused": return "text-emotion-focused bg-emotion-focused/10 border-emotion-focused/20";
      case "confused": return "text-emotion-confused bg-emotion-confused/10 border-emotion-confused/20";
      case "frustrated": return "text-emotion-frustrated bg-emotion-frustrated/10 border-emotion-frustrated/20";
      case "bored": return "text-emotion-bored bg-emotion-bored/10 border-emotion-bored/20";
      default: return "text-muted-foreground bg-muted/10 border-muted/20";
    }
  };

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case "happy": return "😊";
      case "focused": return "🎯";
      case "confused": return "🤔";
      case "frustrated": return "😤";
      case "bored": return "😑";
      default: return "😐";
    }
  };

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    if (!isMonitoring) {
      // In real implementation, start camera/mic access
      setCameraEnabled(true);
      setMicEnabled(true);
    } else {
      setCameraEnabled(false);
      setMicEnabled(false);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Main Monitor Card */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-emotion opacity-10 rounded-full -translate-y-16 translate-x-16" />
        
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <img src={emotionIcon} alt="Emotion AI" className="h-6 w-6" />
              <span>Emotion Monitor</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant={isMonitoring ? "default" : "secondary"}>
                {isMonitoring ? "Active" : "Paused"}
              </Badge>
              <Button
                size="sm"
                variant={isMonitoring ? "destructive" : "default"}
                onClick={toggleMonitoring}
              >
                {isMonitoring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <CardDescription>
            Real-time emotion detection for adaptive learning
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Current Emotion Display */}
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full text-4xl mb-4 ${getEmotionColor(currentEmotion.emotion)}`}>
              {getEmotionIcon(currentEmotion.emotion)}
            </div>
            <h3 className="text-2xl font-bold capitalize mb-2">{currentEmotion.emotion}</h3>
            <div className="flex items-center justify-center space-x-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Confidence</p>
                <p className="text-lg font-semibold">{currentEmotion.confidence}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-lg font-semibold">{sessionData.duration}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Avg. Focus</p>
                <p className="text-lg font-semibold text-emotion-focused">{sessionData.avgFocus}%</p>
              </div>
            </div>
          </div>

          {/* Sensor Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-2">
                <Camera className={`h-5 w-5 ${cameraEnabled ? 'text-success' : 'text-muted-foreground'}`} />
                <span className="text-sm font-medium">Camera</span>
              </div>
              <Switch checked={cameraEnabled} onCheckedChange={setCameraEnabled} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-2">
                <Mic className={`h-5 w-5 ${micEnabled ? 'text-success' : 'text-muted-foreground'}`} />
                <span className="text-sm font-medium">Microphone</span>
              </div>
              <Switch checked={micEnabled} onCheckedChange={setMicEnabled} />
            </div>
          </div>

          {/* Recommendations */}
          {currentEmotion.recommendations && currentEmotion.recommendations.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center space-x-2">
                <Brain className="h-4 w-4 text-primary" />
                <span>AI Recommendations</span>
              </h4>
              <div className="space-y-2">
                {currentEmotion.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-2 p-3 rounded-lg bg-muted/50">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Session Analytics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Focus Score</span>
                <span className="text-sm font-semibold">{sessionData.avgFocus}%</span>
              </div>
              <Progress value={sessionData.avgFocus} className="h-2" />
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Emotion Distribution</h4>
              {sessionData.emotionHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${getEmotionColor(item.emotion).split(' ')[1]}`} />
                    <span className="text-sm capitalize">{item.emotion}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{item.duration}</span>
                    <span className="text-sm font-medium">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="justify-start">
              <Coffee className="h-4 w-4 mr-2" />
              Take Break
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Calibrate
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <Eye className="h-4 w-4 mr-2" />
              Privacy Mode
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Report Issue
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}