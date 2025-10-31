import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface CourseCardProps {
  id: number;
  title: string;
  instructor: string;
  thumbnail: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  level: string;
  category: string;
}

const CourseCard = ({
  id,
  title,
  instructor,
  thumbnail,
  price,
  rating,
  students,
  duration,
  level,
  category,
}: CourseCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-border">
      <Link to={`/course/${id}`}>
        <div className="relative overflow-hidden aspect-video">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
            {category}
          </Badge>
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/course/${id}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-3">{instructor}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-medium text-foreground">{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
        </div>
        <Badge variant="secondary">{level}</Badge>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="text-2xl font-bold text-primary">${price}</span>
        <Link to={`/course/${id}`}>
        <Button size ="sm" className="bg-gradient-primary hover:opacity-90">
          Enroll Now
        </Button>

        </Link>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;
