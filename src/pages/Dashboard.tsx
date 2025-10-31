import Navbar from "@/components/Navbar";
import ProgressCircle from "@/components/ProgressCircle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Clock, Award, TrendingUp, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const enrolledCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp 2024",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      progress: 65,
      lastAccessed: "2 hours ago",
      nextLesson: "Building RESTful APIs",
    },
    {
      id: 2,
      title: "Machine Learning A-Z: AI, Python & R",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
      progress: 32,
      lastAccessed: "1 day ago",
      nextLesson: "Neural Networks Basics",
    },
    {
      id: 3,
      title: "UI/UX Design Masterclass",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      progress: 89,
      lastAccessed: "3 hours ago",
      nextLesson: "Final Project Review",
    },
  ];

  const completedCourses = [
    {
      id: 4,
      title: "JavaScript Fundamentals",
      completedDate: "March 15, 2024",
      certificateUrl: "#",
    },
    {
      id: 5,
      title: "CSS Advanced Techniques",
      completedDate: "February 28, 2024",
      certificateUrl: "#",
    },
  ];

  const recentActivity = [
    { activity: "Completed lesson: React Hooks Deep Dive", time: "2 hours ago" },
    { activity: "Earned certificate in JavaScript Fundamentals", time: "3 days ago" },
    { activity: "Started new course: Machine Learning A-Z", time: "5 days ago" },
    { activity: "Completed quiz with 95% score", time: "1 week ago" },
  ];

  const stats = [
    { label: "Courses Enrolled", value: "8", icon: BookOpen, color: "text-primary" },
    { label: "Hours Learned", value: "156", icon: Clock, color: "text-accent" },
    { label: "Certificates", value: "5", icon: Award, color: "text-success" },
    { label: "Avg. Progress", value: "62%", icon: TrendingUp, color: "text-primary" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Learning Dashboard</h1>
          <p className="text-muted-foreground">Track your progress and continue learning</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card border-border hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-10 h-10 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="enrolled" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted">
                <TabsTrigger value="enrolled">Enrolled Courses</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>

              <TabsContent value="enrolled" className="space-y-4 mt-6">
                {enrolledCourses.map((course) => (
                  <Card key={course.id} className="bg-gradient-card border-border hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-32 h-20 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 space-y-3">
                          <div>
                            <Link to={`/course/${course.id}`}>
                              <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                                {course.title}
                              </h3>
                            </Link>
                            <p className="text-sm text-muted-foreground">
                              Last accessed: {course.lastAccessed}
                            </p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-semibold">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              Next: {course.nextLesson}
                            </span>
                            <Link to={`/course/${course.id}/player`}>
                              <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                                <PlayCircle className="mr-2 w-4 h-4" />
                                Continue
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4 mt-6">
                {completedCourses.map((course) => (
                  <Card key={course.id} className="bg-gradient-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Completed on {course.completedDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Award className="w-8 h-8 text-success" />
                          <Button variant="outline" size="sm">
                            View Certificate
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Overall Progress */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>Overall Progress</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ProgressCircle progress={62} size={140} strokeWidth={10} />
                <p className="text-muted-foreground text-center mt-4">
                  Keep up the great work! You're making excellent progress.
                </p>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">{item.activity}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Goals */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>Weekly Goals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Watch 10 hours</span>
                    <span className="font-semibold">7/10h</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Complete 3 courses</span>
                    <span className="font-semibold">1/3</span>
                  </div>
                  <Progress value={33} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
