
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseData } from "@/data/coursesData";

interface ResourcesTabProps {
  course: CourseData;
}

const ResourcesTab = ({ course }: ResourcesTabProps) => {
  // Filter resources by type - free vs paid
  const freeResources = course.resources?.filter(resource => resource.type === 'free') || [];
  const paidResources = course.resources?.filter(resource => resource.type === 'paid') || [];

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Free Resources</h3>
        <div className="space-y-3">
          {freeResources.map((resource, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{resource.name}</h4>
                    <Badge variant="outline" className="text-xs mt-1">{resource.platform}</Badge>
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
          {paidResources.map((resource, index) => (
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
  );
};

export default ResourcesTab;
