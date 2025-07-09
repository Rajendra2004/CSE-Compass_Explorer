
import { Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseData } from "@/data/coursesData";

interface CertificationsTabProps {
  course: CourseData;
}

const CertificationsTab = ({ course }: CertificationsTabProps) => {
  return (
    <div className="space-y-6">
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
              <Badge variant="secondary">{cert.difficulty}</Badge>
              <p className="text-sm text-gray-600 mt-2">{cert.duration}</p>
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
    </div>
  );
};

export default CertificationsTab;
