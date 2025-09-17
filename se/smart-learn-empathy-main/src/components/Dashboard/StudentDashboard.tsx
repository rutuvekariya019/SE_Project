import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  PlayCircle,
  BookOpen,
  Trophy,
  Clock,
  TrendingUp,
  Brain,
  Target,
  Calendar,
  ChevronRight,
  Star,
  Heart,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  nextLesson: string;
  emotion: "happy" | "focused" | "confused" | "frustrated" | "bored";
  adaptiveScore: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  earned: boolean;
  date?: string;
}

export function StudentDashboard() {
  const courses: Course[] = [
    {
      id: "1",
      title: "Advanced Mathematics",
      instructor: "Dr. Sarah Wilson",
      progress: 68,
      nextLesson: "Calculus Integration",
      emotion: "focused",
      adaptiveScore: 85,
    },
    {
      id: "2", 
      title: "Physics Fundamentals",
      instructor: "Prof. Michael Chen",
      progress: 42,
      nextLesson: "Newton's Laws",
      emotion: "confused",
      adaptiveScore: 72,
    },
    {
      id: "3",
      title: "Computer Science",
      instructor: "Dr. Emily Rodriguez",
      progress: 89,
      nextLesson: "Data Structures",
      emotion: "happy",
      adaptiveScore: 94,
    },
  ];

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "Quick Learner",
      description: "Completed 5 lessons in a day",
      icon: Trophy,
      earned: true,
      date: "2024-01-08",
    },
    {
      id: "2",
      title: "Emotion Master",
      description: "Maintained focus for 2 hours straight",
      icon: Brain,
      earned: true,
      date: "2024-01-07",
    },
    {
      id: "3",
      title: "Streak Champion",
      description: "7-day learning streak",
      icon: Target,
      earned: false,
    },
  ];

  const getEmotionColor = (emotion: Course["emotion"]) => {
    switch (emotion) {
      case "happy": return "text-emotion-happy bg-emotion-happy/10 border-emotion-happy/20";
      case "focused": return "text-emotion-focused bg-emotion-focused/10 border-emotion-focused/20";
      case "confused": return "text-emotion-confused bg-emotion-confused/10 border-emotion-confused/20";
      case "frustrated": return "text-emotion-frustrated bg-emotion-frustrated/10 border-emotion-frustrated/20";
      case "bored": return "text-emotion-bored bg-emotion-bored/10 border-emotion-bored/20";
      default: return "text-emotion-focused bg-emotion-focused/10 border-emotion-focused/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-learning rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, Alex! 🎓</h1>
            <p className="text-blue-100 mb-4">
              Your adaptive learning system has prepared personalized content based on your emotional state and progress.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5" />
                <span className="text-sm">Currently: Focused</span>
              </div>
              <Badge className="bg-white/20 text-white hover:bg-white/30">
                Streak: 5 days
              </Badge>
            </div>
          </div>
          <Brain className="h-16 w-16 text-blue-200" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Continue Learning */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PlayCircle className="h-5 w-5 text-primary" />
                <span>Continue Learning</span>
              </CardTitle>
              <CardDescription>
                AI-optimized lessons based on your current emotional state
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border hover:shadow-card transition-all">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-primary text-white">
                        {course.title[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Progress value={course.progress} className="flex-1 max-w-[200px]" />
                        <span className="text-sm font-medium">{course.progress}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Next: {course.nextLesson}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={`capitalize ${getEmotionColor(course.emotion)}`}>
                      {course.emotion}
                    </Badge>
                    <div className="text-right">
                      <p className="text-sm font-medium">Adaptive Score</p>
                      <p className="text-lg font-bold text-primary">{course.adaptiveScore}</p>
                    </div>
                    <Button size="sm" className="ml-2">
                      <PlayCircle className="h-4 w-4 mr-1" />
                      Continue
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span>Today's Schedule</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: "9:00 AM", title: "Mathematics Review", type: "Live Session", emotion: "focused" },
                  { time: "11:00 AM", title: "Physics Lab", type: "Interactive", emotion: "happy" },
                  { time: "2:00 PM", title: "CS Project Work", type: "Self-paced", emotion: "focused" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center space-x-3">
                      <div className="text-sm font-medium text-primary">{item.time}</div>
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.type}</p>
                      </div>
                    </div>
                    <Badge className={getEmotionColor(item.emotion as Course["emotion"])}>
                      Optimized for {item.emotion}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Learning Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Study Time Today</span>
                </div>
                <span className="font-semibold">2h 45m</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm">Avg. Focus Score</span>
                </div>
                <span className="font-semibold text-success">87%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Courses Active</span>
                </div>
                <span className="font-semibold">3</span>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-warning" />
                <span>Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.slice(0, 3).map((achievement) => (
                <div key={achievement.id} className={`flex items-center space-x-3 p-3 rounded-lg ${achievement.earned ? 'bg-success/10' : 'bg-muted/50'}`}>
                  <div className={`p-2 rounded-full ${achievement.earned ? 'bg-success text-white' : 'bg-muted'}`}>
                    <achievement.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium text-sm ${achievement.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    {achievement.earned && achievement.date && (
                      <p className="text-xs text-success">{achievement.date}</p>
                    )}
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-sm">
                View All Achievements
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="ghost">
                <Brain className="h-4 w-4 mr-2" />
                Emotion Check-in
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                <Target className="h-4 w-4 mr-2" />
                Set Learning Goals
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                <Star className="h-4 w-4 mr-2" />
                Rate Last Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}