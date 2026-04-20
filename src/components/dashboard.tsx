import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Camera, 
  Map, 
  Brain, 
  VirtualReality, 
  Trophy, 
  Users, 
  TrendingUp, 
  Upload, 
  LogOut,
  Crown,
  Star,
  Clock,
  MapPin,
  Zap,
  Award
} from 'lucide-react';
import { PhotoRecognition } from './photo-recognition';
import { HiddenGems } from './hidden-gems';
import { AIRecommendations } from './ai-recommendations';
import { VirtualTours } from './virtual-tours';
import { ContestQuiz } from './contest-quiz';
import { CrowdManagement } from './crowd-management';
import { Community } from './community';

interface DashboardProps {
  user: { name: string; email: string };
  onNavigate: (screen: 'auth' | 'landing' | 'dashboard') => void;
  onLogout: () => void;
}

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user stats
  const userStats = {
    level: 8,
    points: 2450,
    badges: 12,
    placesVisited: 34,
    photosUploaded: 89,
    quizzesCompleted: 23,
    streakDays: 7
  };

  const recentActivities = [
    { id: 1, type: 'photo', description: 'Uploaded photo of Colosseum', points: 50, time: '2 hours ago' },
    { id: 2, type: 'quiz', description: 'Completed "Roman History" quiz', points: 100, time: '5 hours ago' },
    { id: 3, type: 'gem', description: 'Discovered hidden café in Trastevere', points: 75, time: '1 day ago' },
    { id: 4, type: 'tour', description: 'Completed VR tour of Vatican', points: 150, time: '2 days ago' }
  ];

  const achievements = [
    { name: 'Explorer', description: 'Visited 10+ destinations', icon: MapPin, unlocked: true },
    { name: 'Photographer', description: 'Uploaded 50+ photos', icon: Camera, unlocked: true },
    { name: 'Quiz Master', description: 'Perfect score on 5 quizzes', icon: Trophy, unlocked: true },
    { name: 'Hidden Hunter', description: 'Found 20+ hidden gems', icon: Star, unlocked: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => onNavigate('landing')}>
                ← Back to Home
              </Button>
              <div>
                <h1 className="text-xl">Tourism Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-500" />
                <span>Level {userStats.level}</span>
                <Badge variant="secondary">{userStats.points} pts</Badge>
              </div>
              <Button variant="outline" onClick={onLogout} size="sm">
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="photo">Photo AI</TabsTrigger>
            <TabsTrigger value="gems">Hidden Gems</TabsTrigger>
            <TabsTrigger value="ai">AI Recommend</TabsTrigger>
            <TabsTrigger value="tours">VR Tours</TabsTrigger>
            <TabsTrigger value="contest">Contests</TabsTrigger>
            <TabsTrigger value="crowd">Crowd Mgmt</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Places Visited</p>
                      <p className="text-2xl">{userStats.placesVisited}</p>
                    </div>
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Photos Uploaded</p>
                      <p className="text-2xl">{userStats.photosUploaded}</p>
                    </div>
                    <Camera className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Quiz Score</p>
                      <p className="text-2xl">{userStats.quizzesCompleted}</p>
                    </div>
                    <Trophy className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Streak Days</p>
                      <p className="text-2xl">{userStats.streakDays}</p>
                    </div>
                    <Zap className="w-8 h-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Level Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Level Progress</CardTitle>
                <CardDescription>
                  You need {3000 - userStats.points} more points to reach level {userStats.level + 1}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Progress value={(userStats.points % 500) / 5} />
                  <p className="text-sm text-muted-foreground text-right">
                    {userStats.points} / {Math.ceil(userStats.points / 500) * 500} points
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm">{activity.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              +{activity.points} pts
                            </Badge>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle>Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {achievements.map((achievement, index) => {
                      const IconComponent = achievement.icon;
                      return (
                        <div key={index} className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            achievement.unlocked ? 'bg-primary text-primary-foreground' : 'bg-muted'
                          }`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${achievement.unlocked ? '' : 'text-muted-foreground'}`}>
                              {achievement.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          </div>
                          {achievement.unlocked && (
                            <Award className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="photo">
            <PhotoRecognition />
          </TabsContent>

          <TabsContent value="gems">
            <HiddenGems />
          </TabsContent>

          <TabsContent value="ai">
            <AIRecommendations />
          </TabsContent>

          <TabsContent value="tours">
            <VirtualTours />
          </TabsContent>

          <TabsContent value="contest">
            <ContestQuiz />
          </TabsContent>

          <TabsContent value="crowd">
            <CrowdManagement />
          </TabsContent>

          <TabsContent value="community">
            <Community />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}