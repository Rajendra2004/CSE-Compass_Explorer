
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Target, TrendingUp, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DSATopicCard from "@/components/dsa/DSATopicCard";
import { dsaService, DSATopic } from "@/services/dsaService";
import { useAuth } from "@/contexts/AuthContext";

const DSATopics = () => {
  const { user } = useAuth();
  const [topics, setTopics] = useState<DSATopic[]>([]);
  const [stats, setStats] = useState({
    totalSolved: 0,
    easySolved: 0,
    mediumSolved: 0,
    hardSolved: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTopicsAndStats();
  }, [user]);

  const loadTopicsAndStats = async () => {
    try {
      const [topicsData, statsData] = await Promise.all([
        dsaService.getTopics(),
        user ? dsaService.getUserDSAStats() : Promise.resolve({
          totalSolved: 0,
          easySolved: 0,
          mediumSolved: 0,
          hardSolved: 0,
        })
      ]);
      
      setTopics(topicsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading DSA data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading DSA topics...</p>
          </div>
        </div>
      </div>
    );
  }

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
            Master computer science fundamentals with our comprehensive DSA curriculum. Practice problems, track progress, and ace your interviews.
          </p>
        </div>

        {/* Stats Cards */}
        {user && (
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Solved</CardTitle>
                <Target className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalSolved}</div>
                <p className="text-xs text-muted-foreground">Problems completed</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Easy</CardTitle>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.easySolved}</div>
                <p className="text-xs text-muted-foreground">Easy problems</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Medium</CardTitle>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{stats.mediumSolved}</div>
                <p className="text-xs text-muted-foreground">Medium problems</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Hard</CardTitle>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats.hardSolved}</div>
                <p className="text-xs text-muted-foreground">Hard problems</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Topics Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <BookOpen className="h-6 w-6 mr-2" />
            DSA Topics
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {topics.map((topic) => (
              <DSATopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </div>

        {/* Not authenticated message */}
        {!user && (
          <Card className="mt-8">
            <CardContent className="text-center py-8">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Track Your Progress</h3>
              <p className="text-gray-600 mb-4">
                Sign in to track your solving progress, maintain streaks, and get personalized recommendations.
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

export default DSATopics;
