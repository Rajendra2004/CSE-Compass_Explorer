
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Code, BookOpen, Target, Trophy } from "lucide-react";

const DSA = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Data Structures & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Algorithms</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the fundamentals of computer science with our comprehensive DSA curriculum. 
            Build problem-solving skills that are essential for technical interviews and software development.
          </p>
        </div>

        {/* Coming Soon Card */}
        <Card className="max-w-4xl mx-auto border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="h-10 w-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-4">
              DSA Section Coming Soon!
            </CardTitle>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're crafting a comprehensive Data Structures and Algorithms learning path with interactive coding challenges, 
              visual explanations, and interview preparation materials.
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* What to Expect */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">What to Expect:</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: BookOpen,
                    title: "Comprehensive Theory",
                    description: "In-depth explanations of data structures and algorithms"
                  },
                  {
                    icon: Code,
                    title: "Coding Practice",
                    description: "Hands-on exercises and coding challenges"
                  },
                  {
                    icon: Target,
                    title: "Interview Prep",
                    description: "Technical interview questions and solutions"
                  },
                  {
                    icon: Trophy,
                    title: "Progress Tracking",
                    description: "Track your learning journey and achievements"
                  }
                ].map((feature, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-3">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Topics Preview */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Topics We'll Cover:</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Arrays & Strings", "Linked Lists", "Stacks & Queues", "Trees & Graphs",
                  "Hash Tables", "Sorting Algorithms", "Search Algorithms", "Dynamic Programming",
                  "Greedy Algorithms", "Backtracking", "Recursion", "Time Complexity"
                ].map((topic, index) => (
                  <Badge key={index} variant="outline" className="text-blue-700 border-blue-300 bg-white">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Want to get notified when the DSA section launches?
              </p>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Notify Me When Ready
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Temporary Navigation */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Meanwhile, explore our course specializations:</p>
          <Button asChild variant="outline" size="lg">
            <Link to="/courses">Browse All Courses</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DSA;
