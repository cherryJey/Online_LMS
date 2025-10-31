import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Star,
  Clock,
  Users,
  Award,
  PlayCircle,
  CheckCircle,
  Globe,
  Download,
} from "lucide-react";
import { toast } from "sonner";

const CourseDetail = () => {
  const { id } = useParams();
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    setEnrolled(true);
    toast.success("Successfully enrolled in course!");
  };

  const curriculum = [
    {
      section: "Getting Started",
      lessons: [
        { title: "Welcome to the Course", duration: "5:30", completed: false },
        { title: "Setting Up Your Environment", duration: "12:45", completed: false },
        { title: "Course Resources", duration: "3:20", completed: false },
      ],
    },
    {
      section: "Fundamentals",
      lessons: [
        { title: "Introduction to Core Concepts", duration: "15:20", completed: false },
        { title: "Basic Principles", duration: "18:45", completed: false },
        { title: "Hands-on Practice", duration: "25:10", completed: false },
        { title: "Quiz: Fundamentals", duration: "10:00", completed: false },
      ],
    },
    {
      section: "Advanced Topics",
      lessons: [
        { title: "Advanced Techniques", duration: "22:30", completed: false },
        { title: "Real-world Applications", duration: "28:15", completed: false },
        { title: "Best Practices", duration: "16:40", completed: false },
      ],
    },
  ];

  const reviews = [
    {
      name: "John Smith",
      rating: 5,
      date: "2 weeks ago",
      comment: "Excellent course! Very comprehensive and well-structured.",
    },
    {
      name: "Sarah Wilson",
      rating: 5,
      date: "1 month ago",
      comment: "The instructor explains everything clearly. Highly recommended!",
    },
    {
      name: "Mike Johnson",
      rating: 4,
      date: "2 months ago",
      comment: "Great content, learned a lot. Could use more practical examples.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge>Development</Badge>
                <Badge variant="secondary">Bestseller</Badge>
              </div>
              <h1 className="text-4xl font-bold">Complete Web Development Bootcamp 2024</h1>
              <p className="text-lg text-muted-foreground">
                Become a Full-Stack Web Developer with just ONE course. HTML, CSS, JavaScript,
                Node, React, MongoDB and more!
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="font-semibold">4.8</span>
                  <span className="text-muted-foreground">(15,234 ratings)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <span>125,000 students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <span>52 hours</span>
                </div>
              </div>
            </div>

            {/* Video Preview */}
            <Card className="overflow-hidden bg-gradient-card border-border">
              <div className="aspect-video bg-muted flex items-center justify-center relative group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80"
                  alt="Course preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <PlayCircle className="w-20 h-20 text-white group-hover:scale-110 transition-transform" />
                </div>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-muted">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <Card className="bg-gradient-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        "Build 16 web development projects",
                        "Master HTML, CSS, and JavaScript",
                        "Learn React and modern frameworks",
                        "Understand backend with Node.js",
                        "Work with databases like MongoDB",
                        "Deploy your applications to production",
                        "Build responsive websites",
                        "Version control with Git & GitHub",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>No programming experience needed</li>
                      <li>A computer with internet connection</li>
                      <li>Enthusiasm to learn and build projects</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Description</h2>
                    <div className="space-y-4 text-muted-foreground">
                      <p>
                        Welcome to the Complete Web Development Bootcamp, the only course you need
                        to learn to code and become a full-stack web developer. With 150,000+
                        ratings and a 4.8 average, my Web Development course is one of the HIGHEST
                        RATED courses in the history of online learning.
                      </p>
                      <p>
                        At 52+ hours, this Web Development course is without a doubt the most
                        comprehensive web development course available online. Even if you have zero
                        programming experience, this course will take you from beginner to mastery.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="curriculum" className="space-y-4 mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">Course Content</h2>
                  <p className="text-muted-foreground">3 sections • 14 lectures • 52h total</p>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  {curriculum.map((section, index) => (
                    <AccordionItem
                      key={index}
                      value={`section-${index}`}
                      className="bg-gradient-card border border-border rounded-lg px-4"
                    >
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex justify-between items-center w-full pr-4">
                          <span className="font-semibold">{section.section}</span>
                          <span className="text-sm text-muted-foreground">
                            {section.lessons.length} lectures
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pt-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <div
                              key={lessonIndex}
                              className="flex items-center justify-between p-2 hover:bg-muted/50 rounded transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <PlayCircle className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm">{lesson.title}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {lesson.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="instructor" className="space-y-4 mt-6">
                <Card className="bg-gradient-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground">
                        DY
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">Dr. Angela Wekesa</h3>
                        <p className="text-muted-foreground mb-4">
                          Developer and Lead Instructor
                        </p>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-primary" />
                            <span className="text-sm">4.8 Instructor Rating</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-primary" />
                            <span className="text-sm">500,000+ Students</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="w-5 h-5 text-primary" />
                            <span className="text-sm">25+ Courses</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <PlayCircle className="w-5 h-5 text-primary" />
                            <span className="text-sm">1,500+ Reviews</span>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Dr. Angela Wekesa is a developer with a passion for teaching. She's the lead
                          instructor at the London App Brewery, London's leading Programming
                          Bootcamp. She's taught students from over 100 countries.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4 mt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2">4.8</div>
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">15,234 ratings</div>
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.map((review, index) => (
                    <Card key={index} className="bg-gradient-card border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-semibold mb-1">{review.name}</div>
                            <div className="flex gap-1 mb-2">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 bg-gradient-card border-border shadow-lg">
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">$89.99</div>
                  <div className="text-sm text-muted-foreground line-through">$199.99</div>
                  <Badge className="mt-2 bg-destructive text-destructive-foreground">
                    55% OFF - Limited Time
                  </Badge>
                </div>

                {enrolled ? (
                  <Link to={`/course/${id}/player`}>
                    <Button className="w-full bg-gradient-primary hover:opacity-90 shadow-glow" size="lg">
                      <PlayCircle className="mr-2 w-5 h-5" />
                      Start Learning
                    </Button>
                  </Link>
                ) : (
                  <Button
                    className="w-full bg-gradient-primary hover:opacity-90 shadow-glow"
                    size="lg"
                    onClick={handleEnroll}
                  >
                    Enroll Now
                  </Button>
                )}

                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">Certificate of completion</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">Lifetime access</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">Downloadable resources</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">Access on mobile and TV</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  Add to Wishlist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
