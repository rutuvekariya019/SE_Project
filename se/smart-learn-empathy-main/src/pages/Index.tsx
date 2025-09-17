import { useState } from "react";
import { Navigation } from "@/components/Layout/Navigation";
import { StudentDashboard } from "@/components/Dashboard/StudentDashboard";
import { EducatorDashboard } from "@/components/Dashboard/EducatorDashboard";
import { CoursePlayer } from "@/components/Course/CoursePlayer";
import LandingPage from "./LandingPage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Users, BookOpen, BarChart3, Eye } from "lucide-react";

type UserRole = "student" | "educator" | "admin" | "guest";
type ViewMode = "landing" | "dashboard" | "course-player";

const Index = () => {
  const [userRole, setUserRole] = useState<UserRole>("guest");
  const [viewMode, setViewMode] = useState<ViewMode>("landing");
  const [currentEmotion, setCurrentEmotion] = useState<"happy" | "focused" | "confused" | "frustrated" | "bored">("focused");

  // Mock lesson data for course player
  const mockLesson = {
    id: "1",
    title: "Introduction to Calculus",
    duration: 1800, // 30 minutes
    difficulty: "medium" as const,
    concepts: ["Limits", "Derivatives", "Integration", "Chain Rule"],
    adaptiveLevel: 3,
  };

  if (viewMode === "landing") {
    return (
      <div>
        <LandingPage />
        {/* Demo Access Panel */}
        <div className="fixed bottom-4 right-4 z-50">
          <Card className="w-80 shadow-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Eye className="h-4 w-4" />
                <span>Try the Demo</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">
                Experience Smart Education from different perspectives:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    setUserRole("student");
                    setViewMode("dashboard");
                  }}
                >
                  <Users className="h-3 w-3 mr-1" />
                  Student
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    setUserRole("educator");
                    setViewMode("dashboard");
                  }}
                >
                  <Brain className="h-3 w-3 mr-1" />
                  Educator
                </Button>
              </div>
              <Button 
                size="sm" 
                className="w-full"
                onClick={() => {
                  setUserRole("student");
                  setViewMode("course-player");
                }}
              >
                <BookOpen className="h-3 w-3 mr-1" />
                Course Player Demo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (viewMode === "course-player") {
    return (
      <div className="min-h-screen bg-background">
        <Navigation 
          userRole={userRole === "guest" ? "student" : userRole} 
          emotionState={currentEmotion}
        />
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">Advanced Mathematics Course</h1>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setViewMode("dashboard")}
                >
                  Back to Dashboard
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setViewMode("landing")}
                >
                  Exit Demo
                </Button>
              </div>
            </div>
            <CoursePlayer 
              courseTitle="Advanced Mathematics"
              currentLesson={mockLesson}
              progress={68}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        userRole={userRole === "guest" ? "student" : userRole} 
        emotionState={currentEmotion}
      />
      
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Demo Controls */}
          <Card className="mb-6 border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Badge variant="secondary">Demo Mode</Badge>
                  <span className="text-sm font-medium">Current Role:</span>
                  <Tabs value={userRole} onValueChange={(value) => setUserRole(value as UserRole)}>
                    <TabsList className="h-8">
                      <TabsTrigger value="student" className="h-6 text-xs px-3">Student</TabsTrigger>
                      <TabsTrigger value="educator" className="h-6 text-xs px-3">Educator</TabsTrigger>
                      <TabsTrigger value="admin" className="h-6 text-xs px-3">Admin</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setViewMode("course-player")}
                  >
                    <BookOpen className="h-3 w-3 mr-1" />
                    Course Player
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => {
                      setViewMode("landing");
                      setUserRole("guest");
                    }}
                  >
                    Exit Demo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Role-based Dashboard */}
          {userRole === "student" && <StudentDashboard />}
          {userRole === "educator" && <EducatorDashboard />}
          {userRole === "admin" && (
            <div className="text-center py-20">
              <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-2xl font-bold mb-2">Admin Dashboard</h2>
              <p className="text-muted-foreground mb-6">
                System-wide analytics and user management coming soon
              </p>
              <Button variant="outline">View System Stats</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
