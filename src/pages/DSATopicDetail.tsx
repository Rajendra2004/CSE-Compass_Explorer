
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DSAQuestionCard from "@/components/dsa/DSAQuestionCard";
import { dsaService, DSATopic, DSAQuestion, UserQuestionProgress } from "@/services/dsaService";
import { useAuth } from "@/contexts/AuthContext";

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
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading topic details...</p>
          </div>
        </div>
      </div>
    );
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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const completedQuestions = Array.from(progress.values()).filter(
    p => p.status === 'solved' || p.status === 'mastered'
  ).length;
  const progressPercentage = questions.length > 0 ? (completedQuestions / questions.length) * 100 : 0;

  const easyQuestions = questions.filter(q => q.difficulty === 'Easy');
  const mediumQuestions = questions.filter(q => q.difficulty === 'Medium');
  const hardQuestions = questions.filter(q => q.difficulty === 'Hard');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/dsa" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to DSA Topics
        </Link>

        {/* Topic Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{topic.title}</h1>
            <Badge className={getDifficultyColor(topic.difficulty)}>
              {topic.difficulty}
            </Badge>
          </div>
          <p className="text-lg text-gray-600 mb-6">{topic.description}</p>

          {/* Progress Summary */}
          {user && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Questions Completed</span>
                    <span className="font-medium">{completedQuestions}/{questions.length}</span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-600">
                        {Array.from(progress.values()).filter(p => 
                          (p.status === 'solved' || p.status === 'mastered') && 
                          questions.find(q => q.id === p.question_id)?.difficulty === 'Easy'
                        ).length}
                      </div>
                      <div className="text-sm text-gray-600">Easy</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">
                        {Array.from(progress.values()).filter(p => 
                          (p.status === 'solved' || p.status === 'mastered') && 
                          questions.find(q => q.id === p.question_id)?.difficulty === 'Medium'
                        ).length}
                      </div>
                      <div className="text-sm text-gray-600">Medium</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">
                        {Array.from(progress.values()).filter(p => 
                          (p.status === 'solved' || p.status === 'mastered') && 
                          questions.find(q => q.id === p.question_id)?.difficulty === 'Hard'
                        ).length}
                      </div>
                      <div className="text-sm text-gray-600">Hard</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Questions by Difficulty */}
        <div className="space-y-8">
          {/* Easy Questions */}
          {easyQuestions.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Easy Problems ({easyQuestions.length})
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {easyQuestions.map((question) => (
                  <DSAQuestionCard 
                    key={question.id} 
                    question={question}
                    progress={progress.get(question.id)}
                    onProgressUpdate={handleProgressUpdate}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Medium Questions */}
          {mediumQuestions.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                Medium Problems ({mediumQuestions.length})
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediumQuestions.map((question) => (
                  <DSAQuestionCard 
                    key={question.id} 
                    question={question}
                    progress={progress.get(question.id)}
                    onProgressUpdate={handleProgressUpdate}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Hard Questions */}
          {hardQuestions.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Hard Problems ({hardQuestions.length})
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hardQuestions.map((question) => (
                  <DSAQuestionCard 
                    key={question.id} 
                    question={question}
                    progress={progress.get(question.id)}
                    onProgressUpdate={handleProgressUpdate}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Not authenticated message */}
        {!user && (
          <Card className="mt-8">
            <CardContent className="text-center py-8">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Track Your Progress</h3>
              <p className="text-gray-600 mb-4">
                Sign in to track your solving progress, save notes, and get personalized recommendations.
              </p>
              <Link 
                to="/auth" 
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Sign In to Start Tracking
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DSATopicDetail;
