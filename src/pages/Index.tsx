import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CourseCard from "@/components/CourseCard";
import Navbar from "@/components/Navbar";
import { ArrowRight, BookOpen, TrendingUp, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-learning.jpg";

const Index = () => {
  const featuredCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp 2024",
      instructor: "Dr. Angela Wekesa",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      price: 89.99,
      rating: 4.8,
      students: 125000,
      duration: "52h",
      level: "Beginner",
      category: "Development",
    },
    {
      id: 2,
      title: "Machine Learning A-Z: AI, Python & R",
      instructor: "James Kamau",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
      price: 99.99,
      rating: 4.9,
      students: 98000,
      duration: "44h",
      level: "Intermediate",
      category: "Data Science",
    },
    {
      id: 3,
      title: "UI/UX Design Masterclass",
      instructor: "Sarah Njoroge",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      price: 79.99,
      rating: 4.7,
      students: 67000,
      duration: "28h",
      level: "All Levels",
      category: "Design",
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "10,000+ Courses",
      description: "Choose from a vast library of expert-led courses",
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from industry professionals and thought leaders",
    },
    {
      icon: TrendingUp,
      title: "Lifetime Access",
      description: "Learn at your own pace with unlimited course access",
    },
    {
      icon: Award,
      title: "Certificates",
      description: "Earn certificates to boost your career prospects",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Welcome to CodeSpring Academy
                <span className="bg-gradient-primary bg-clip-text text-transparent"> Learning Portal!</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Your journey to growth and excellence starts here.
                Explore our courses, track your progress, and gain the skills you need to succeed — all in one place.
                <p className= "text-lg text-muted-foreground">Log in to get started, or browse our catalog to find your next learning opportunity!</p>

              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/catalog">
                  <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
                    Explore Courses
                    <ArrowRight className="ml-2 w-5 h-5"/>
                  </Button>
                </Link>
                <Link to="dashboard">
                <Button size="lg" variant="outline">Learn More</Button>
                </Link>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">1000+</div>
                  <div className="text-sm text-muted-foreground">Courses</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">500K+</div>
                  <div className="text-sm text-muted-foreground">Students</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
              <img
                src={heroImage}
                alt="Students learning together"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose CodeSpring Academy?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover the advantages of learning with our platform
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gradient-card border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Courses</h2>
              <p className="text-muted-foreground">Start learning with our most popular courses</p>
            </div>
            <Link to="/catalog">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join millions of learners from around the world already learning on LearnHub
          </p>
          <Link to="/catalog">
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
            Get Started Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 CodeSpring Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
