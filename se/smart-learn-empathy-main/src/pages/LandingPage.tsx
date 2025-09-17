import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Users,
  BarChart3,
  Heart,
  Target,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
  PlayCircle,
  BookOpen,
} from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Emotion Detection",
      description: "Advanced facial and voice analysis to understand student engagement and emotional state in real-time.",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Target,
      title: "Adaptive Learning Paths",
      description: "Personalized content delivery that adjusts based on student performance and emotional feedback.",
      color: "text-accent bg-accent/10",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive insights into learning progress, engagement metrics, and emotional well-being.",
      color: "text-success bg-success/10",
    },
    {
      icon: Users,
      title: "Multi-Role Support",
      description: "Tailored dashboards for students, educators, parents, and administrators.",
      color: "text-warning bg-warning/10",
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "GDPR and FERPA compliant with end-to-end encryption and secure data handling.",
      color: "text-destructive bg-destructive/10",
    },
    {
      icon: Globe,
      title: "Seamless Integration",
      description: "Connect with existing LMS, video conferencing, and educational tools.",
      color: "text-primary bg-primary/10",
    },
  ];

  const stats = [
    { number: "500K+", label: "Active Students" },
    { number: "95%", label: "Engagement Increase" },
    { number: "40%", label: "Faster Learning" },
    { number: "99.9%", label: "Uptime" },
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Wilson",
      role: "Mathematics Professor, Stanford University",
      avatar: "SW",
      content: "Smart Education has revolutionized how I understand my students. The emotion detection helps me identify struggling students before they fall behind.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "High School Student",
      avatar: "MC",
      content: "The adaptive learning system actually makes studying fun. It knows when I'm confused and automatically provides extra help.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "School Administrator",
      avatar: "ER",
      content: "The analytics dashboard gives us incredible insights into student well-being and learning effectiveness across our entire district.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Brain className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Smart Education
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Button variant="ghost">Features</Button>
              <Button variant="ghost">Pricing</Button>
              <Button variant="ghost">About</Button>
              <Button variant="outline">Sign In</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-learning opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Zap className="h-3 w-3 mr-1" />
                  Emotion-Aware Learning Platform
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Transform Learning with{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    AI Emotions
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  The world's first Learning Management System that understands student emotions, 
                  adapts content in real-time, and maximizes engagement through personalized AI-driven experiences.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-white">
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Watch Demo
                </Button>
                <Button size="lg" variant="outline">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Try Free Trial
                </Button>
              </div>

              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-primary border-2 border-background" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">500K+ students learning</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">4.9/5 rating</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-emotion rounded-2xl blur-3xl opacity-20" />
              <img 
                src={heroImage} 
                alt="Students using Smart Education platform" 
                className="relative rounded-2xl shadow-elevated w-full"
              />
              
              {/* Floating emotion indicators */}
              <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg p-3 shadow-elevated">
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-emotion-happy" />
                  <span className="text-sm font-medium">92% Engaged</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm rounded-lg p-3 shadow-elevated">
                <div className="flex items-center space-x-2">
                  <Brain className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">AI Adapting Content</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-accent/10 text-accent hover:bg-accent/20 mb-4">
              Intelligent Features
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Next-Generation Learning Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Powered by advanced AI and emotion recognition technology to create 
              the most engaging and effective learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-elevated transition-all group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-success/10 text-success hover:bg-success/20 mb-4">
              What Users Say
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Loved by Educators & Students
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-elevated transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <blockquote className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary text-white flex items-center justify-center text-sm font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-learning text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Transform Education?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of educators and students already using Smart Education 
            to create more engaging and effective learning experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Start Free Trial
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Brain className="h-6 w-6 text-primary mr-2" />
              <span className="font-bold">Smart Education</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Contact</span>
              <span>© 2024 Smart Education. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}