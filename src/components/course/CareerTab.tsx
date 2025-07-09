
import { Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CourseData } from "@/data/coursesData";

interface CareerTabProps {
  course: CourseData;
}

const CareerTab = ({ course }: CareerTabProps) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Career Opportunities</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {course.careerPaths.map((career, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">
                {typeof career === 'string' ? career : career.title}
              </h3>
              {typeof career === 'object' && (
                <>
                  <p className="text-sm text-green-600 font-medium mt-2">{career.salary}</p>
                  <p className="text-sm text-gray-600 mt-2">{career.description}</p>
                </>
              )}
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
    </div>
  );
};

export default CareerTab;
