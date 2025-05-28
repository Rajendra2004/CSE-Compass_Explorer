
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { coursesData } from "@/data/coursesData";
import CourseHeader from "@/components/course/CourseHeader";
import ProgressTracker from "@/components/course/ProgressTracker";
import RoadmapTab from "@/components/course/RoadmapTab";
import ResourcesTab from "@/components/course/ResourcesTab";
import CertificationsTab from "@/components/course/CertificationsTab";
import CareerTab from "@/components/course/CareerTab";
import NotFound from "./NotFound";

const CourseDetail = () => {
  const { courseId } = useParams();
  const { toast } = useToast();
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [isLearningStarted, setIsLearningStarted] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    if (courseId) {
      const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
      const savedStarted = localStorage.getItem(`course-started-${courseId}`);
      if (savedProgress) {
        setCompletedTopics(JSON.parse(savedProgress));
      }
      if (savedStarted) {
        setIsLearningStarted(JSON.parse(savedStarted));
      }
    }
  }, [courseId]);

  // Save progress to localStorage
  const saveProgress = (topics: string[], started: boolean) => {
    if (courseId) {
      localStorage.setItem(`course-progress-${courseId}`, JSON.stringify(topics));
      localStorage.setItem(`course-started-${courseId}`, JSON.stringify(started));
    }
  };

  const toggleTopicCompletion = (topic: string) => {
    const newCompletedTopics = completedTopics.includes(topic)
      ? completedTopics.filter(t => t !== topic)
      : [...completedTopics, topic];
    
    setCompletedTopics(newCompletedTopics);
    saveProgress(newCompletedTopics, isLearningStarted);
    
    toast({
      title: completedTopics.includes(topic) ? "Topic unmarked" : "Topic completed!",
      description: completedTopics.includes(topic) 
        ? `${topic} unmarked as incomplete` 
        : `Great job completing ${topic}`,
    });
  };

  const startLearningPath = () => {
    setIsLearningStarted(true);
    saveProgress(completedTopics, true);
    toast({
      title: "Learning path started!",
      description: "Your progress will be tracked. Good luck on your journey!",
    });
  };

  const resetProgress = () => {
    setCompletedTopics([]);
    setIsLearningStarted(false);
    if (courseId) {
      localStorage.removeItem(`course-progress-${courseId}`);
      localStorage.removeItem(`course-started-${courseId}`);
    }
    toast({
      title: "Progress reset",
      description: "Your learning progress has been reset.",
    });
  };

  const course = coursesData[courseId as keyof typeof coursesData];

  if (!course) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CourseHeader course={course} courseId={courseId!} />
        
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            {/* Course description content can go here if needed */}
          </div>
          <ProgressTracker 
            course={course}
            isLearningStarted={isLearningStarted}
            completedTopics={completedTopics}
            onStartLearning={startLearningPath}
            onResetProgress={resetProgress}
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="career">Career Path</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap">
            <RoadmapTab 
              course={course}
              isLearningStarted={isLearningStarted}
              completedTopics={completedTopics}
              onToggleTopicCompletion={toggleTopicCompletion}
            />
          </TabsContent>

          <TabsContent value="resources">
            <ResourcesTab course={course} />
          </TabsContent>

          <TabsContent value="certifications">
            <CertificationsTab course={course} />
          </TabsContent>

          <TabsContent value="career">
            <CareerTab course={course} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CourseDetail;
