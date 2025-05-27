
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Clock, Star, Users, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CourseDetail = () => {
  const { courseId } = useParams();

  // This would normally come from an API or database
  const courseData = {
    "web-development": {
      title: "Web Development",
      description: "Master full-stack web development with modern frameworks and technologies",
      duration: "6-8 months",
      level: "Beginner to Advanced",
      rating: 4.8,
      students: "50K+",
      color: "from-blue-500 to-cyan-500",
      roadmap: [
        {
          phase: "Foundation",
          duration: "2-3 weeks",
          topics: [
            "HTML5 Fundamentals",
            "CSS3 & Responsive Design", 
            "JavaScript Basics",
            "DOM Manipulation",
            "Git & Version Control"
          ]
        },
        {
          phase: "Frontend Development",
          duration: "6-8 weeks",
          topics: [
            "Advanced JavaScript (ES6+)",
            "React.js Fundamentals",
            "State Management (Redux/Context)",
            "Component Libraries",
            "Frontend Testing"
          ]
        },
        {
          phase: "Backend Development", 
          duration: "6-8 weeks",
          topics: [
            "Node.js & Express.js",
            "Database Design (SQL/NoSQL)",
            "RESTful APIs",
            "Authentication & Authorization",
            "Server Deployment"
          ]
        },
        {
          phase: "Full-Stack Integration",
          duration: "4-6 weeks",
          topics: [
            "MERN/MEAN Stack",
            "Real-time Applications",
            "Performance Optimization",
            "Security Best Practices",
            "Production Deployment"
          ]
        }
      ],
      freeResources: [
        { name: "freeCodeCamp Web Development", url: "#", type: "Course" },
        { name: "MDN Web Docs", url: "#", type: "Documentation" },
        { name: "JavaScript.info", url: "#", type: "Tutorial" },
        { name: "React Official Tutorial", url: "#", type: "Tutorial" },
        { name: "Node.js Documentation", url: "#", type: "Documentation" }
      ],
      paidResources: [
        { name: "The Complete Web Developer Course", url: "#", platform: "Udemy", price: "$89" },
        { name: "Frontend Masters Subscription", url: "#", platform: "Frontend Masters", price: "$39/month" },
        { name: "Pluralsight Web Development Path", url: "#", platform: "Pluralsight", price: "$29/month" },
        { name: "The Odin Project Premium", url: "#", platform: "The Odin Project", price: "$15/month" }
      ],
      certifications: [
        { name: "AWS Certified Developer", provider: "Amazon", level: "Professional" },
        { name: "Google Cloud Professional", provider: "Google", level: "Professional" },
        { name: "Meta Frontend Developer", provider: "Meta", level: "Professional" },
        { name: "MongoDB Developer Certification", provider: "MongoDB", level: "Associate" }
      ],
      advancedSkills: [
        "Microservices Architecture",
        "GraphQL",
        "Progressive Web Apps (PWA)",
        "Serverless Computing",
        "Container Orchestration",
        "CI/CD Pipelines",
        "Performance Monitoring",
        "WebAssembly"
      ],
      careerPaths: [
        "Frontend Developer",
        "Backend Developer", 
        "Full-Stack Developer",
        "Software Engineer",
        "DevOps Engineer",
        "Technical Lead",
        "Solution Architect"
      ]
    }
    // Add more course data as needed
  };

  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Link to="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/courses" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>

        {/* Course Header */}
        <div className="mb-8">
          <div className={`h-1 bg-gradient-to-r ${course.color} rounded-full mb-6`} />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>{course.rating} rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students} students</span>
                </div>
                <Badge variant="secondary">{course.level}</Badge>
              </div>
            </div>
            
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Quick Start</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Start Learning Path
                </Button>
                <div className="text-sm text-gray-600 space-y-2">
                  <div>📚 {course.roadmap.length} learning phases</div>
                  <div>🎯 {course.careerPaths.length} career paths</div>
                  <div>🏆 {course.certifications.length} certifications</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="career">Career Path</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Learning Roadmap</h2>
            <div className="space-y-6">
              {course.roadmap.map((phase, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">
                        Phase {index + 1}: {phase.phase}
                      </CardTitle>
                      <Badge variant="outline">{phase.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {phase.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-700">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Free Resources</h3>
                <div className="space-y-3">
                  {course.freeResources.map((resource, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <Badge variant="outline" className="text-xs mt-1">{resource.type}</Badge>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Premium Resources</h3>
                <div className="space-y-3">
                  {course.paidResources.map((resource, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">{resource.platform}</Badge>
                              <span className="text-sm text-green-600 font-medium">{resource.price}</span>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="certifications" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Industry Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {course.certifications.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{cert.name}</CardTitle>
                        <p className="text-gray-600">by {cert.provider}</p>
                      </div>
                      <Award className="h-6 w-6 text-yellow-500" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary">{cert.level}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-blue-900 mb-2">Advanced Skills to Master</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {course.advancedSkills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="justify-center text-blue-700 border-blue-300">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Career Opportunities</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {course.careerPaths.map((career, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{career}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-green-900 mb-3">Career Impact & Applications</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-green-800">
                  <div>
                    <h4 className="font-medium mb-2">Real-world Applications:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>E-commerce platforms & marketplaces</li>
                      <li>Social media & networking applications</li>
                      <li>Business management systems</li>
                      <li>Educational & learning platforms</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Industry Opportunities:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Technology startups & enterprises</li>
                      <li>Digital agencies & consulting</li>
                      <li>Financial services & fintech</li>
                      <li>Healthcare & biotech companies</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CourseDetail;
