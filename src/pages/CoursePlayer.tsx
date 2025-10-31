import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowLeft,
  PlayCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  BookmarkPlus,
  Download,
  MessageSquare,
} from "lucide-react";
import { toast } from "sonner";

const CoursePlayer = () => {
  const { id } = useParams();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [note, setNote] = useState("");

  const curriculum = [
    {
      section: "Getting Started",
      lessons: [
        { title: "Welcome to the Course", duration: "5:30", completed: true },
        { title: "Setting Up Your Environment", duration: "12:45", completed: true },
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

  const totalLessons = curriculum.reduce((acc, section) => acc + section.lessons.length, 0);
  const completedLessons = curriculum.reduce(
    (acc, section) => acc + section.lessons.filter((l) => l.completed).length,
    0
  );
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  const handleSaveNote = () => {
    toast.success("Note saved successfully!");
    setNote("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border py-4 px-6">
        <div className="flex items-center justify-between">
          <Link to={`/course/${id}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Button>
          </Link>
          <h1 className="font-semibold text-lg hidden md:block">
            Complete Web Development Bootcamp 2024
          </h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Progress:</span>
              <span className="font-semibold">{overallProgress}%</span>
            </div>
            <Button size="sm" variant="outline">
              <BookmarkPlus className="w-4 h-4 mr-2" />
              Bookmark
            </Button>
          </div>
        </div>
        <div className="mt-3">
          <Progress value={overallProgress} className="h-2" />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 bg-card border-r border-border overflow-y-auto hidden lg:block">
          <div className="p-4">
            <h2 className="font-semibold mb-4">Course Content</h2>
            <Accordion type="single" collapsible defaultValue="section-0" className="space-y-2">
              {curriculum.map((section, sectionIndex) => (
                <AccordionItem
                  key={sectionIndex}
                  value={`section-${sectionIndex}`}
                  className="bg-background border border-border rounded-lg px-4"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <span className="font-medium text-sm">{section.section}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 pt-2">
                      {section.lessons.map((lesson, lessonIndex) => (
                        <button
                          key={lessonIndex}
                          onClick={() => setCurrentLesson(lessonIndex)}
                          className={`w-full flex items-center justify-between p-2 rounded transition-colors text-left ${
                            currentLesson === lessonIndex
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {lesson.completed ? (
                              <CheckCircle className="w-4 h-4 text-success" />
                            ) : (
                              <PlayCircle className="w-4 h-4 text-muted-foreground" />
                            )}
                            <span className="text-sm">{lesson.title}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-6 space-y-6">
            {/* Video Player */}
            <Card className="overflow-hidden bg-gradient-card border-border">
              <div className="aspect-video bg-black flex items-center justify-center relative">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80"
                  alt="Video content"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle className="w-20 h-20 text-white cursor-pointer hover:scale-110 transition-transform" />
                </div>
              </div>
            </Card>

            {/* Lesson Info */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Setting Up Your Environment</h2>
                <p className="text-muted-foreground">Getting Started • 12:45</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Lesson
              </Button>
              <Button className="flex-1 bg-gradient-primary hover:opacity-90">
                Next Lesson
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Tabs Content */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Notes */}
              <Card className="bg-gradient-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    My Notes
                  </h3>
                  <Textarea
                    placeholder="Take notes about this lesson..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[200px] mb-4 bg-background"
                  />
                  <Button onClick={handleSaveNote} className="w-full">
                    Save Note
                  </Button>
                </CardContent>
              </Card>

              {/* Lesson Description */}
              <Card className="bg-gradient-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">About This Lesson</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      In this lesson, you'll learn how to set up your development environment from
                      scratch. We'll cover installing the necessary tools and configuring them for
                      optimal productivity.
                    </p>
                    <p>Topics covered:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Installing Node.js and npm</li>
                      <li>Setting up VS Code</li>
                      <li>Essential extensions</li>
                      <li>Terminal configuration</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CoursePlayer;
