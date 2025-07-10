
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Clock, Zap, HelpCircle } from "lucide-react";

interface DSAQuestion {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  leetcode_number?: number;
  leetcode_url?: string;
  company_tags?: string[];
  concepts?: string[];
  time_complexity?: string;
  space_complexity?: string;
  hints?: string[];
  solution_approach?: string;
}

interface DSAQuestionListProps {
  questions: DSAQuestion[];
  isLoading?: boolean;
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'hard':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const DSAQuestionList: React.FC<DSAQuestionListProps> = ({ questions, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="animate-pulse">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="h-6 bg-gray-200 rounded w-2/3"></div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="text-center py-12">
        <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Questions Available</h3>
        <p className="text-gray-500">Questions for this topic will be added soon.</p>
      </div>
    );
  }

  const groupedQuestions = questions.reduce((acc, question) => {
    const difficulty = question.difficulty;
    if (!acc[difficulty]) {
      acc[difficulty] = [];
    }
    acc[difficulty].push(question);
    return acc;
  }, {} as Record<string, DSAQuestion[]>);

  const difficultyOrder = ['Easy', 'Medium', 'Hard'];

  return (
    <div className="space-y-8">
      {difficultyOrder.map(difficulty => {
        const difficultyQuestions = groupedQuestions[difficulty];
        if (!difficultyQuestions?.length) return null;

        return (
          <div key={difficulty} className="space-y-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-semibold text-gray-900">{difficulty} Problems</h3>
              <Badge className={getDifficultyColor(difficulty)}>
                {difficultyQuestions.length} problems
              </Badge>
            </div>

            <div className="space-y-4">
              {difficultyQuestions.map((question, index) => (
                <Card key={question.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-lg font-semibold text-gray-900">
                            {question.leetcode_number && (
                              <span className="text-blue-600 mr-2">
                                #{question.leetcode_number}
                              </span>
                            )}
                            {question.title}
                          </CardTitle>
                          <Badge className={getDifficultyColor(question.difficulty)}>
                            {question.difficulty}
                          </Badge>
                        </div>
                        
                        {question.description && (
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {question.description}
                          </p>
                        )}
                      </div>
                      
                      {question.leetcode_url && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="ml-4 flex-shrink-0"
                          asChild
                        >
                          <a 
                            href={question.leetcode_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            <ExternalLink className="h-4 w-4" />
                            LeetCode
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="space-y-4">
                      {/* Concepts and Company Tags */}
                      <div className="flex flex-wrap gap-2">
                        {question.concepts?.map((concept, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {concept}
                          </Badge>
                        ))}
                        {question.company_tags?.slice(0, 3).map((company, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs text-blue-600 border-blue-200">
                            {company}
                          </Badge>
                        ))}
                      </div>

                      {/* Complexity Information */}
                      {(question.time_complexity || question.space_complexity) && (
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          {question.time_complexity && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>Time: {question.time_complexity}</span>
                            </div>
                          )}
                          {question.space_complexity && (
                            <div className="flex items-center gap-1">
                              <Zap className="h-4 w-4" />
                              <span>Space: {question.space_complexity}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Solution Approach */}
                      {question.solution_approach && (
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <h4 className="text-sm font-medium text-blue-900 mb-1">Solution Approach</h4>
                          <p className="text-sm text-blue-800">{question.solution_approach}</p>
                        </div>
                      )}

                      {/* Hints */}
                      {question.hints && question.hints.length > 0 && (
                        <details className="group">
                          <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                            💡 Show Hints ({question.hints.length})
                          </summary>
                          <div className="mt-2 space-y-1">
                            {question.hints.map((hint, idx) => (
                              <div key={idx} className="text-sm text-gray-600 bg-yellow-50 p-2 rounded border-l-2 border-yellow-200">
                                <strong>Hint {idx + 1}:</strong> {hint}
                              </div>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DSAQuestionList;
