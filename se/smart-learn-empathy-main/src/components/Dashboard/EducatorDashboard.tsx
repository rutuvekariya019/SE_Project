import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  Users,
  BookOpen,
  Brain,
  TrendingUp,
  AlertTriangle,
  Clock,
  Target,
  Heart,
  Plus,
  Upload,
  Settings,
  Eye,
  Download,
  Filter,
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  avatar?: string;
  currentEmotion: "happy" | "focused" | "confused" | "frustrated" | "bored";
  focusScore: number;
  progress: number;
  lastActive: string;
  strugglingWith?: string;
}

interface Course {
  id: string;
  title: string;
  students: number;
  avgProgress: number;
  avgEmotionScore: number;
  lastUpdated: string;
  status: "active" | "draft" | "archived";
}

export function EducatorDashboard() {
  const students: Student[] = [
    {
      id: "1",
      name: "Alex Johnson",
      currentEmotion: "focused",
      focusScore: 87,
      progress: 68,
      lastActive: "2 min ago",
    },
    {
      id: "2",
      name: "Sarah Davis",
      currentEmotion: "confused",
      focusScore: 72,
      progress: 42,
      lastActive: "5 min ago",
      strugglingWith: "Calculus Integration",
    },
    {
      id: "3",
      name: "Michael Chen",
      currentEmotion: "happy",
      focusScore: 94,
      progress: 89,
      lastActive: "1 min ago",
    },
    {
      id: "4",
      name: "Emily Rodriguez",
      currentEmotion: "frustrated",
      focusScore: 64,
      progress: 35,
      lastActive: "8 min ago",
      strugglingWith: "Physics Laws",
    },
    {
      id: "5",
      name: "David Kim",
      currentEmotion: "bored",
      focusScore: 58,
      progress: 78,
      lastActive: "12 min ago",
    },
  ];

  const courses: Course[] = [
    {
      id: "1",
      title: "Advanced Mathematics",
      students: 24,
      avgProgress: 67,
      avgEmotionScore: 82,
      lastUpdated: "2 hours ago",
      status: "active",
    },
    {
      id: "2",
      title: "Physics Fundamentals", 
      students: 18,
      avgProgress: 54,
      avgEmotionScore: 76,
      lastUpdated: "1 day ago",
      status: "active",
    },
    {
      id: "3",
      title: "Computer Science Intro",
      students: 31,
      avgProgress: 78,
      avgEmotionScore: 88,
      lastUpdated: "3 hours ago",
      status: "active",
    },
  ];

  const getEmotionColor = (emotion: Student["currentEmotion"]) => {
    switch (emotion) {
      case "happy": return "text-emotion-happy bg-emotion-happy/10 border-emotion-happy/20";
      case "focused": return "text-emotion-focused bg-emotion-focused/10 border-emotion-focused/20";
      case "confused": return "text-emotion-confused bg-emotion-confused/10 border-emotion-confused/20";
      case "frustrated": return "text-emotion-frustrated bg-emotion-frustrated/10 border-emotion-frustrated/20";
      case "bored": return "text-emotion-bored bg-emotion-bored/10 border-emotion-bored/20";
      default: return "text-muted-foreground bg-muted/10 border-muted/20";
    }
  };

  const getEmotionIcon = (emotion: Student["currentEmotion"]) => {
    switch (emotion) {
      case "happy": return "😊";
      case "focused": return "🎯";
      case "confused": return "🤔";
      case "frustrated": return "😤";
      case "bored": return "😑";
      default: return "😐";
    }
  };

  const needsAttentionStudents = students.filter(s => 
    s.currentEmotion === "confused" || 
    s.currentEmotion === "frustrated" || 
    s.focusScore < 70
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Educator Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor student engagement and emotional states in real-time
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">73</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">82%</div>
            <p className="text-xs text-muted-foreground">
              +5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Course Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">66%</div>
            <p className="text-xs text-muted-foreground">
              Average across all courses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Need Attention</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{needsAttentionStudents.length}</div>
            <p className="text-xs text-muted-foreground">
              Students requiring support
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="space-y-6">
        <TabsList>
          <TabsTrigger value="students">Real-time Students</TabsTrigger>
          <TabsTrigger value="courses">My Courses</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="content">Content Management</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-6">
          {/* Students Needing Attention */}
          {needsAttentionStudents.length > 0 && (
            <Card className="border-warning/20 bg-warning/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-warning">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Students Need Attention</span>
                </CardTitle>
                <CardDescription>
                  Students showing signs of confusion, frustration, or low engagement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {needsAttentionStudents.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <div className="flex items-center space-x-2">
                            <Badge className={`text-xs ${getEmotionColor(student.currentEmotion)}`}>
                              {getEmotionIcon(student.currentEmotion)} {student.currentEmotion}
                            </Badge>
                            <span className="text-xs text-muted-foreground">Focus: {student.focusScore}%</span>
                          </div>
                          {student.strugglingWith && (
                            <p className="text-xs text-destructive">Struggling with: {student.strugglingWith}</p>
                          )}
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* All Students */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Student Status</span>
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
              <CardDescription>Real-time monitoring of all students</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 rounded-lg border hover:shadow-card transition-all">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={student.avatar} />
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium">{student.name}</p>
                          <Badge className={`text-xs ${getEmotionColor(student.currentEmotion)}`}>
                            {getEmotionIcon(student.currentEmotion)} {student.currentEmotion}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-2">
                            <Heart className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Focus: {student.focusScore}%</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Target className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Progress: {student.progress}%</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{student.lastActive}</span>
                          </div>
                        </div>
                        {student.strugglingWith && (
                          <p className="text-sm text-destructive mt-1">
                            Issue: {student.strugglingWith}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={student.focusScore} className="w-20" />
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>My Courses</span>
                </CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Course
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="hover:shadow-elevated transition-all cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <Badge variant={course.status === "active" ? "default" : "secondary"}>
                          {course.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Students</span>
                        <span className="font-medium">{course.students}</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Avg. Progress</span>
                          <span className="font-medium">{course.avgProgress}%</span>
                        </div>
                        <Progress value={course.avgProgress} />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Emotion Score</span>
                          <span className="font-medium text-success">{course.avgEmotionScore}%</span>
                        </div>
                        <Progress value={course.avgEmotionScore} className="[&>div]:bg-success" />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-muted-foreground">
                          Updated {course.lastUpdated}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Button size="sm" variant="ghost">
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <BarChart3 className="h-4 w-4" />
                          </Button>
                          <Button size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Engagement Trends</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg">
                  <p className="text-muted-foreground">Engagement chart would go here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>Emotion Distribution</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg">
                  <p className="text-muted-foreground">Emotion pie chart would go here</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Content Management</span>
              </CardTitle>
              <CardDescription>
                Upload and manage your course materials
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-32 border-2 border-dashed" variant="outline">
                  <div className="text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Upload Video</p>
                    <p className="text-xs text-muted-foreground">MP4, MOV up to 500MB</p>
                  </div>
                </Button>
                
                <Button className="h-32 border-2 border-dashed" variant="outline">
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Add Document</p>
                    <p className="text-xs text-muted-foreground">PDF, DOCX up to 10MB</p>
                  </div>
                </Button>
                
                <Button className="h-32 border-2 border-dashed" variant="outline">
                  <div className="text-center">
                    <Brain className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Create Quiz</p>
                    <p className="text-xs text-muted-foreground">Interactive assessment</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}