import { useState } from "react";
import Navbar from "@/components/Navbar";
import CourseCard from "@/components/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";

const Catalog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const courses = [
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
    {
      id: 4,
      title: "Digital Marketing Complete Course",
      instructor: "Rop kipmutai",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      price: 69.99,
      rating: 4.6,
      students: 54000,
      duration: "18h",
      level: "Beginner",
      category: "Marketing",
    },
    {
      id: 5,
      title: "React - The Complete Guide 2024",
      instructor: "Dancan Gitau",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
      price: 94.99,
      rating: 4.9,
      students: 156000,
      duration: "48h",
      level: "Intermediate",
      category: "Development",
    },
    {
      id: 6,
      title: "Photography Masterclass",
      instructor: "Philip Nasimiyu",
      thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
      price: 59.99,
      rating: 4.5,
      students: 42000,
      duration: "24h",
      level: "All Levels",
      category: "Photography",
    },
    {
      id: 7,
      title: "Python for Data Science and Machine Learning",
      instructor: "Jose Khaemba",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      price: 89.99,
      rating: 4.8,
      students: 112000,
      duration: "38h",
      level: "Intermediate",
      category: "Data Science",
    },
    {
      id: 8,
      title: "Graphic Design Bootcamp",
      instructor: "Lindsay Baraka",
      thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
      price: 74.99,
      rating: 4.7,
      students: 38000,
      duration: "32h",
      level: "Beginner",
      category: "Design",
    },
    {
      id: 9,
      title: "AWS Certified Solutions Architect",
      instructor: "Stephane Mutua",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      price: 109.99,
      rating: 4.9,
      students: 89000,
      duration: "56h",
      level: "Advanced",
      category: "Development",
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "all" || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Explore Courses</h1>
          <p className="text-muted-foreground">Discover your next learning adventure</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8 shadow-md">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Photography">Photography</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
                <SelectItem value="All Levels">All Levels</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <Filter className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
