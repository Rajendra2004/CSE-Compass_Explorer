
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { dsaService, DSATopic, DSAQuestion, UserQuestionProgress } from "@/services/dsaService";
import { useAuth } from "@/contexts/AuthContext";
import DSATopicHeader from "@/components/dsa/DSATopicHeader";
import DSATopicProgress from "@/components/dsa/DSATopicProgress";
import DSAQuestionsByDifficulty from "@/components/dsa/DSAQuestionsByDifficulty";
import DSATopicLoading from "@/components/dsa/DSATopicLoading";

const DSATopicDetail = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const { user } = useAuth();
  const [topic, setTopic] = useState<DSATopic | null>(null);
  const [questions, setQuestions] = useState<DSAQuestion[]>([]);
  const [progress, setProgress] = useState<Map<string, UserQuestionProgress>>(new Map());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (topicId) {
      loadTopicData();
    }
  }, [topicId, user]);

  const loadTopicData = async () => {
    if (!topicId) return;
    
    try {
      const [topicsData, questionsData] = await Promise.all([
        dsaService.getTopics(),
        dsaService.getQuestionsByTopic(topicId)
      ]);

      const currentTopic = topicsData.find(t => t.id === topicId);
      setTopic(currentTopic || null);
      setQuestions(questionsData);

      // Load user progress for each question if authenticated
      if (user && questionsData.length > 0) {
        const progressMap = new Map();
        await Promise.all(
          questionsData.map(async (question) => {
            const userProgress = await dsaService.getUserQuestionProgress(question.id);
            if (userProgress) {
              progressMap.set(question.id, userProgress);
            }
          })
        );
        setProgress(progressMap);
      }
    } catch (error) {
      console.error('Error loading topic data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProgressUpdate = () => {
    loadTopicData(); // Reload to get updated progress
  };

  if (isLoading) {
    return <DSATopicLoading />;
  }

  if (!topic) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Topic Not Found</h1>
            <Link to="/dsa" className="text-blue-600 hover:text-blue-700">
              Back to DSA Topics
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/dsa" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to DSA Topics
        </Link>

        {/* Topic Header */}
        <DSATopicHeader topic={topic} />

        {/* Progress Summary */}
        {user && (
          <DSATopicProgress questions={questions} progress={progress} />
        )}

        {/* Questions by Difficulty */}
        <DSAQuestionsByDifficulty
          questions={questions}
          progress={progress}
          onProgressUpdate={handleProgressUpdate}
        />
      </div>
    </div>
  );
};

export default DSATopicDetail;
