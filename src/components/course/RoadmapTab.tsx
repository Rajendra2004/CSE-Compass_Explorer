
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseData } from "@/data/coursesData";

interface RoadmapTabProps {
  course: CourseData;
  isLearningStarted: boolean;
  completedTopics: string[];
  onToggleTopicCompletion: (topic: string) => void;
}

const RoadmapTab = ({ 
  course, 
  isLearningStarted, 
  completedTopics, 
  onToggleTopicCompletion 
}: RoadmapTabProps) => {
  return (
    <div className="space-y-6">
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
                {phase.topics.map((topic, topicIndex) => {
                  const isCompleted = completedTopics.includes(topic);
                  return (
                    <div 
                      key={topicIndex} 
                      className={`flex items-center space-x-2 p-2 rounded cursor-pointer transition-colors ${
                        isLearningStarted ? 'hover:bg-gray-50' : ''
                      } ${isCompleted ? 'bg-green-50' : ''}`}
                      onClick={() => isLearningStarted && onToggleTopicCompletion(topic)}
                    >
                      <CheckCircle className={`h-4 w-4 ${isCompleted ? 'text-green-500' : 'text-gray-300'}`} />
                      <span className={`text-gray-700 ${isCompleted ? 'line-through text-green-700' : ''}`}>
                        {topic}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {isLearningStarted && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-blue-900 mb-2">💡 Learning Tip</h3>
            <p className="text-blue-800">
              Click on any topic to mark it as completed and track your progress! 
              Your progress is automatically saved locally.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RoadmapTab;
