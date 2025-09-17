import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Brain,
  BookOpen,
  BarChart3,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  User,
  LogOut,
  Heart,
} from "lucide-react";

interface NavigationProps {
  userRole: "student" | "educator" | "admin";
  userName?: string;
  emotionState?: "happy" | "focused" | "confused" | "frustrated" | "bored";
}

export function Navigation({ userRole, userName = "Alex Johnson", emotionState = "focused" }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getEmotionColor = () => {
    switch (emotionState) {
      case "happy": return "text-emotion-happy";
      case "focused": return "text-emotion-focused";
      case "confused": return "text-emotion-confused";
      case "frustrated": return "text-emotion-frustrated";
      case "bored": return "text-emotion-bored";
      default: return "text-emotion-focused";
    }
  };

  const getNavItems = () => {
    const common = [
      { icon: BookOpen, label: "Courses", href: "/courses" },
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
    ];

    switch (userRole) {
      case "student":
        return [
          { icon: BookOpen, label: "My Learning", href: "/dashboard" },
          { icon: Brain, label: "Adaptive Path", href: "/adaptive" },
          { icon: BarChart3, label: "Progress", href: "/progress" },
        ];
      case "educator":
        return [
          { icon: BookOpen, label: "My Courses", href: "/courses" },
          { icon: Users, label: "Students", href: "/students" },
          { icon: Brain, label: "Emotion Insights", href: "/insights" },
          { icon: BarChart3, label: "Analytics", href: "/analytics" },
        ];
      case "admin":
        return [
          { icon: Users, label: "Users", href: "/users" },
          { icon: BookOpen, label: "Content", href: "/content" },
          { icon: Brain, label: "AI Models", href: "/ai-models" },
          { icon: BarChart3, label: "System Analytics", href: "/system-analytics" },
          { icon: Settings, label: "Settings", href: "/settings" },
        ];
      default:
        return common;
    }
  };

  return (
    <nav className="border-b bg-card shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Brain className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Smart Education
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:ml-8 md:flex md:space-x-4">
              {getNavItems().map((item) => (
                <Button key={item.label} variant="ghost" className="flex items-center space-x-2">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Emotion Indicator (for students) */}
            {userRole === "student" && (
              <div className="hidden sm:flex items-center space-x-2">
                <Heart className={`h-5 w-5 ${getEmotionColor()}`} />
                <Badge variant="secondary" className="capitalize">
                  {emotionState}
                </Badge>
              </div>
            )}

            {/* Search */}
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                3
              </Badge>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-avatar.jpg" alt={userName} />
                    <AvatarFallback>{userName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block text-sm font-medium">{userName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t">
              {getNavItems().map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="w-full justify-start space-x-2"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}