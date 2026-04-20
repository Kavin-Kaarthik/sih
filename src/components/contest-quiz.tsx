import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Trophy, Clock, Star, Users, Zap, Award, Target, Crown, Volume2, Camera, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ContestQuiz() {
  const [activeQuiz, setActiveQuiz] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizResults, setQuizResults] = useState<any>(null);
  const [score, setScore] = useState(0);

  const contests = [
    {
      id: 1,
      title: "Roman History Challenge",
      description: "Test your knowledge of ancient Rome and earn the Historian badge",
      image: "https://images.unsplash.com/photo-1673515336319-20a3ea59c228?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWl6JTIwY29udGVzdCUyMHRyYXZlbHxlbnwxfHx8fDE3NTc5MzkzNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "15 minutes",
      participants: 2847,
      prize: "Historian Badge + 500 points",
      difficulty: "Intermediate",
      category: "History",
      questions: 20,
      deadline: "2 days left",
      status: "active"
    },
    {
      id: 2,
      title: "Renaissance Art Master",
      description: "Identify famous artworks and their creators from the Renaissance period",
      image: "https://images.unsplash.com/photo-1673515336319-20a3ea59c228?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWl6JTIwY29udGVzdCUyMHRyYXZlbHxlbnwxfHx8fDE3NTc5MzkzNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "20 minutes",
      participants: 1923,
      prize: "Art Connoisseur Badge + 750 points",
      difficulty: "Advanced",
      category: "Art",
      questions: 25,
      deadline: "5 days left",
      status: "active"
    },
    {
      id: 3,
      title: "Hidden Gems Explorer",
      description: "Weekly challenge to find and identify secret locations around the city",
      image: "https://images.unsplash.com/photo-1673515336319-20a3ea59c228?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWl6JTIwY29udGVzdCUyMHRyYXZlbHxlbnwxfHx8fDE3NTc5MzkzNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "Open-ended",
      participants: 654,
      prize: "Explorer Badge + Mystery Reward",
      difficulty: "Beginner",
      category: "Exploration",
      questions: "Photo submissions",
      deadline: "Weekly refresh",
      status: "active"
    }
  ];

  const leaderboard = [
    { rank: 1, name: "Marco Explorer", points: 15420, badge: "Legend", avatar: "🏆", streak: 28 },
    { rank: 2, name: "Sofia Culturalist", points: 14890, badge: "Master", avatar: "🎨", streak: 22 },
    { rank: 3, name: "David Historian", points: 13650, badge: "Expert", avatar: "📚", streak: 19 },
    { rank: 4, name: "Elena PhotoPro", points: 12980, badge: "Expert", avatar: "📸", streak: 15 },
    { rank: 5, name: "You (Alex Explorer)", points: 12450, badge: "Advanced", avatar: "⭐", streak: 12 },
    { rank: 6, name: "Luca Wanderer", points: 11230, badge: "Advanced", avatar: "🗺️", streak: 8 },
    { rank: 7, name: "Anna ArtLover", points: 10890, badge: "Intermediate", avatar: "🎭", streak: 5 }
  ];

  const sampleQuiz = {
    title: "Roman History Challenge",
    questions: [
      {
        id: 1,
        text: "In which year was the Colosseum completed?",
        image: "https://images.unsplash.com/photo-1745049806985-b97314c25b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMHJlY29nbml0aW9uJTIwbGFuZG1hcmtzfGVufDF8fHx8MTc1NzkzOTM3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        options: ["72 AD", "80 AD", "89 AD", "95 AD"],
        correct: 1,
        explanation: "The Colosseum was completed in 80 AD under Emperor Titus, though construction began under Vespasian in 72 AD."
      },
      {
        id: 2,
        text: "What was the original name of the Colosseum?",
        options: ["Amphitheatrum Flavium", "Circus Maximus", "Domus Aurea", "Pantheon"],
        correct: 0,
        explanation: "The Colosseum's original name was Amphitheatrum Flavium, named after the Flavian dynasty."
      }
    ]
  };

  const userAchievements = [
    { name: "First Quiz Completed", icon: "🎯", earned: true, date: "2 days ago" },
    { name: "Perfect Score", icon: "⭐", earned: true, date: "1 week ago" },
    { name: "Photo Master", icon: "📸", earned: true, date: "2 weeks ago" },
    { name: "History Buff", icon: "📚", earned: false, progress: 75 },
    { name: "Art Connoisseur", icon: "🎨", earned: false, progress: 45 },
    { name: "Speed Demon", icon: "⚡", earned: false, progress: 30 }
  ];

  const startQuiz = (contest: any) => {
    setActiveQuiz(sampleQuiz);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizResults(null);
  };

  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const nextQuestion = () => {
    if (selectedAnswer === sampleQuiz.questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestion < sampleQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz completed
      const finalScore = selectedAnswer === sampleQuiz.questions[currentQuestion].correct ? score + 1 : score;
      setQuizResults({
        score: finalScore,
        total: sampleQuiz.questions.length,
        percentage: Math.round((finalScore / sampleQuiz.questions.length) * 100),
        badge: finalScore === sampleQuiz.questions.length ? "Perfect Score!" : finalScore >= sampleQuiz.questions.length * 0.8 ? "Excellent!" : "Good try!"
      });
    }
  };

  const finishQuiz = () => {
    setActiveQuiz(null);
    setQuizResults(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Contests & Cultural Quizzes</h2>
          <p className="text-muted-foreground">Test your knowledge, earn badges, and compete with travelers worldwide</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-purple-50 text-purple-700">
            Your Rank: #5
          </Badge>
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
            2,450 Points
          </Badge>
        </div>
      </div>

      {/* Active Quiz */}
      {activeQuiz && !quizResults && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{activeQuiz.title}</CardTitle>
              <Badge variant="secondary">
                Question {currentQuestion + 1} of {activeQuiz.questions.length}
              </Badge>
            </div>
            <Progress value={(currentQuestion / activeQuiz.questions.length) * 100} />
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {activeQuiz.questions[currentQuestion].image && (
                <div className="relative h-48 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={activeQuiz.questions[currentQuestion].image}
                    alt="Quiz question"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div>
                <h3 className="text-xl mb-4">{activeQuiz.questions[currentQuestion].text}</h3>
                <div className="space-y-3">
                  {activeQuiz.questions[currentQuestion].options.map((option: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => selectAnswer(index)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                        selectedAnswer === index
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span className="font-medium">{String.fromCharCode(65 + index)}. {option}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground">Audio available</span>
                </div>
                <Button 
                  onClick={nextQuestion} 
                  disabled={selectedAnswer === null}
                  size="lg"
                >
                  {currentQuestion < activeQuiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quiz Results */}
      {quizResults && (
        <Card className="border-2 border-green-200 bg-green-50">
          <CardContent className="p-6 text-center">
            <div className="space-y-4">
              <div className="text-6xl">🎉</div>
              <h3 className="text-2xl font-semibold">{quizResults.badge}</h3>
              <div className="text-4xl font-bold text-green-600">
                {quizResults.score}/{quizResults.total}
              </div>
              <p className="text-lg">You scored {quizResults.percentage}%!</p>
              
              <div className="flex justify-center gap-2 my-4">
                <Badge className="bg-yellow-500 text-white">+{quizResults.score * 50} Points</Badge>
                {quizResults.percentage === 100 && (
                  <Badge className="bg-purple-500 text-white">Perfect Score Badge!</Badge>
                )}
              </div>
              
              <div className="flex gap-2 justify-center">
                <Button onClick={finishQuiz}>Continue</Button>
                <Button variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Result
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="contests" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="contests">Active Contests</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="history">Quiz History</TabsTrigger>
        </TabsList>

        <TabsContent value="contests" className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-4">
            {contests.map((contest) => (
              <Card key={contest.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-40">
                  <ImageWithFallback
                    src={contest.image}
                    alt={contest.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {contest.category}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className={`text-xs ${getDifficultyColor(contest.difficulty)}`}>
                      {contest.difficulty}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold">{contest.title}</h3>
                      <p className="text-muted-foreground text-sm">{contest.description}</p>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {contest.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {contest.participants.toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          {contest.questions} questions
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {contest.deadline}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-800">Prize:</span>
                      </div>
                      <p className="text-sm text-yellow-700">{contest.prize}</p>
                    </div>
                    
                    <Button className="w-full" onClick={() => startQuiz(contest)}>
                      <Zap className="w-4 h-4 mr-2" />
                      Start Challenge
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Global Leaderboard</CardTitle>
              <CardDescription>Top performers this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((user, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      user.name.includes('You') ? 'bg-primary/10 border border-primary/20' : 'bg-secondary/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        user.rank <= 3 ? 'bg-yellow-500 text-white' : 'bg-secondary'
                      }`}>
                        {user.rank <= 3 ? <Crown className="w-4 h-4" /> : user.rank}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{user.name}</span>
                          {user.name.includes('You') && <Badge variant="outline">You</Badge>}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{user.points.toLocaleString()} points</span>
                          <Badge variant="outline" className="text-xs">{user.badge}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl">{user.avatar}</div>
                      <div className="text-xs text-muted-foreground">
                        {user.streak} day streak
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userAchievements.map((achievement, index) => (
              <Card key={index} className={`${achievement.earned ? 'border-green-200 bg-green-50' : 'opacity-75'}`}>
                <CardContent className="p-4 text-center">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="font-medium mb-1">{achievement.name}</h3>
                  
                  {achievement.earned ? (
                    <div>
                      <Badge className="bg-green-500 mb-2">Earned</Badge>
                      <p className="text-xs text-muted-foreground">{achievement.date}</p>
                    </div>
                  ) : (
                    <div>
                      <Progress value={achievement.progress} className="mb-2" />
                      <p className="text-xs text-muted-foreground">{achievement.progress}% complete</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Quiz History</CardTitle>
              <CardDescription>Track your progress over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "Roman Architecture Quiz", score: "18/20", date: "2 days ago", badge: "Excellent!" },
                  { title: "Renaissance Art Challenge", score: "22/25", date: "1 week ago", badge: "Great job!" },
                  { title: "Hidden Gems Weekly", score: "15/15", date: "2 weeks ago", badge: "Perfect!" },
                  { title: "Vatican History Quiz", score: "16/20", date: "3 weeks ago", badge: "Good try!" }
                ].map((quiz, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                    <div>
                      <h4 className="font-medium">{quiz.title}</h4>
                      <p className="text-sm text-muted-foreground">{quiz.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{quiz.score}</div>
                      <Badge variant="outline" className="text-xs">{quiz.badge}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}