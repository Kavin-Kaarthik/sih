import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Brain, MapPin, Clock, Star, TrendingUp, Calendar, Users, Zap, RefreshCw, Heart, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AIRecommendations() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedItinerary, setSelectedItinerary] = useState(0);

  const userPreferences = {
    interests: ['Culture', 'Photography', 'Local Food', 'History'],
    visitTime: '3 days',
    crowdPreference: 'Moderate',
    budget: 'Medium',
    travelStyle: 'Explorer',
    previousVisits: ['Rome', 'Florence', 'Venice'],
    preferredTimes: ['Morning', 'Evening'],
    accessibility: 'Standard'
  };

  const aiRecommendations = {
    personalizedItineraries: [
      {
        id: 1,
        title: "Cultural Explorer Route",
        duration: "3 days",
        match: 95,
        highlights: ["Hidden Museums", "Local Artisans", "Traditional Markets"],
        description: "Perfect blend of mainstream culture and hidden gems based on your photography interests",
        days: [
          {
            day: 1,
            title: "Ancient Heritage",
            activities: [
              { time: "9:00 AM", activity: "Colosseum Underground Tour", duration: "2h", crowdLevel: "Medium" },
              { time: "11:30 AM", activity: "Roman Forum Hidden Corners", duration: "1.5h", crowdLevel: "Low" },
              { time: "2:00 PM", activity: "Local Trattoria (AI Recommended)", duration: "1h", crowdLevel: "Low" },
              { time: "4:00 PM", activity: "Palatine Hill Photography Walk", duration: "2h", crowdLevel: "Medium" }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Hidden Gems Adventure",
        duration: "3 days",
        match: 88,
        highlights: ["Secret Locations", "Local Experiences", "Off-beaten Path"],
        description: "Discover Rome like a local with AI-curated secret spots and experiences",
        days: [
          {
            day: 1,
            title: "Local Secrets",
            activities: [
              { time: "8:00 AM", activity: "Secret Rooftop Garden", duration: "1h", crowdLevel: "Very Low" },
              { time: "10:00 AM", activity: "Underground Art Gallery", duration: "2h", crowdLevel: "Low" },
              { time: "1:00 PM", activity: "Hidden Café in Trastevere", duration: "1h", crowdLevel: "Low" },
              { time: "3:30 PM", activity: "Artisan Workshop Visit", duration: "2h", crowdLevel: "Very Low" }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Photography Focused Journey",
        duration: "3 days",
        match: 92,
        highlights: ["Golden Hour Spots", "Unique Angles", "Light Optimization"],
        description: "Specially designed for photographers with optimal timing and exclusive viewpoints",
        days: [
          {
            day: 1,
            title: "Light & Shadows",
            activities: [
              { time: "6:30 AM", activity: "Sunrise at Spanish Steps", duration: "1h", crowdLevel: "Very Low" },
              { time: "8:00 AM", activity: "Morning Light at Pantheon", duration: "1h", crowdLevel: "Low" },
              { time: "5:00 PM", activity: "Golden Hour at Castel Sant'Angelo", duration: "2h", crowdLevel: "Medium" },
              { time: "7:30 PM", activity: "Blue Hour at Tiber River", duration: "1h", crowdLevel: "Low" }
            ]
          }
        ]
      }
    ],
    liveRecommendations: [
      {
        type: "crowd-alert",
        title: "Perfect Time for Vatican",
        description: "Crowd levels at Vatican Museums are currently 40% below average. Great time to visit!",
        urgency: "high",
        validUntil: "2 hours",
        action: "Book Now"
      },
      {
        type: "weather-optimal",
        title: "Ideal Photography Weather",
        description: "Clear skies with soft clouds predicted for the next 3 hours - perfect for outdoor photography.",
        urgency: "medium",
        validUntil: "3 hours",
        action: "Plan Photo Walk"
      },
      {
        type: "local-event",
        title: "Surprise Local Market",
        description: "Pop-up artisan market starting in Piazza Navona in 30 minutes. Features local craftsmen and food.",
        urgency: "high",
        validUntil: "30 minutes",
        action: "Navigate There"
      }
    ],
    trendingExperiences: [
      {
        name: "Virtual Reality Ancient Rome",
        popularity: 94,
        reason: "Trending among culture enthusiasts like you",
        location: "Near Colosseum",
        timeNeeded: "45 minutes",
        crowdLevel: "Low"
      },
      {
        name: "Street Food Photo Tour",
        popularity: 89,
        reason: "Combines your love for photography and local food",
        location: "Testaccio District",
        timeNeeded: "3 hours",
        crowdLevel: "Medium"
      },
      {
        name: "Underground Basilica Discovery",
        popularity: 87,
        reason: "Hidden gems that match your explorer style",
        location: "San Clemente",
        timeNeeded: "2 hours",
        crowdLevel: "Low"
      }
    ]
  };

  const generateNewRecommendations = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'Very Low': return 'text-green-600 bg-green-50';
      case 'Low': return 'text-green-500 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'High': return 'text-red-600 bg-red-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">AI Recommendations Engine</h2>
          <p className="text-muted-foreground">Personalized suggestions powered by machine learning and real-time data</p>
        </div>
        <Button onClick={generateNewRecommendations} disabled={isGenerating}>
          <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Updating...' : 'Refresh AI'}
        </Button>
      </div>

      {/* User Profile Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Your AI Profile
          </CardTitle>
          <CardDescription>Based on your activities, preferences, and behavior patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium mb-3">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {userPreferences.interests.map((interest, index) => (
                  <Badge key={index} variant="secondary">{interest}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Travel Style</h4>
              <div className="space-y-2 text-sm">
                <p><strong>Style:</strong> {userPreferences.travelStyle}</p>
                <p><strong>Crowd Preference:</strong> {userPreferences.crowdPreference}</p>
                <p><strong>Budget:</strong> {userPreferences.budget}</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Preferred Times</h4>
              <div className="flex flex-wrap gap-2">
                {userPreferences.preferredTimes.map((time, index) => (
                  <Badge key={index} variant="outline">{time}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value="itineraries" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="itineraries">Smart Itineraries</TabsTrigger>
          <TabsTrigger value="live">Live Alerts</TabsTrigger>
          <TabsTrigger value="trending">Trending Now</TabsTrigger>
          <TabsTrigger value="adaptive">Adaptive Learning</TabsTrigger>
        </TabsList>

        <TabsContent value="itineraries" className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-4">
            {aiRecommendations.personalizedItineraries.map((itinerary, index) => (
              <Card key={itinerary.id} 
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedItinerary === index ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedItinerary(index)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{itinerary.title}</CardTitle>
                    <Badge className="bg-green-100 text-green-800">
                      {itinerary.match}% match
                    </Badge>
                  </div>
                  <CardDescription>{itinerary.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{itinerary.duration}</span>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Highlights:</p>
                      <div className="flex flex-wrap gap-1">
                        {itinerary.highlights.map((highlight, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Progress value={itinerary.match} className="w-full" />
                    
                    <Button className="w-full" size="sm">
                      View Detailed Itinerary
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Itinerary View */}
          {selectedItinerary !== null && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {aiRecommendations.personalizedItineraries[selectedItinerary].title} - Day 1
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiRecommendations.personalizedItineraries[selectedItinerary].days[0].activities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-secondary/20 rounded-lg">
                      <div className="text-sm font-medium text-primary min-w-[60px]">
                        {activity.time}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{activity.activity}</h4>
                        <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {activity.duration}
                          </span>
                          <Badge className={`text-xs ${getCrowdColor(activity.crowdLevel)}`}>
                            {activity.crowdLevel} crowd
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MapPin className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Heart className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-6">
                  <Button className="flex-1">Start This Itinerary</Button>
                  <Button variant="outline" className="flex-1">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="live" className="space-y-4">
          <div className="space-y-4">
            {aiRecommendations.liveRecommendations.map((rec, index) => {
              const urgencyColors = {
                high: 'border-red-200 bg-red-50',
                medium: 'border-yellow-200 bg-yellow-50',
                low: 'border-blue-200 bg-blue-50'
              };
              
              return (
                <Card key={index} className={`${urgencyColors[rec.urgency as keyof typeof urgencyColors]}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="w-4 h-4 text-orange-500" />
                          <h3 className="font-medium">{rec.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {rec.validUntil}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                      <Button size="sm">
                        {rec.action}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="trending" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {aiRecommendations.trendingExperiences.map((exp, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-medium">{exp.name}</h3>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600">{exp.popularity}%</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{exp.reason}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{exp.timeNeeded}</span>
                      <Badge className={`text-xs ml-auto ${getCrowdColor(exp.crowdLevel)}`}>
                        {exp.crowdLevel}
                      </Badge>
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full mt-3">
                    Add to Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="adaptive" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Learning Progress</CardTitle>
              <CardDescription>How our AI adapts to your preferences over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Photography Interest Detection</span>
                    <span className="text-sm text-muted-foreground">92% accurate</span>
                  </div>
                  <Progress value={92} />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Crowd Preference Learning</span>
                    <span className="text-sm text-muted-foreground">87% accurate</span>
                  </div>
                  <Progress value={87} />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Cultural Site Preferences</span>
                    <span className="text-sm text-muted-foreground">95% accurate</span>
                  </div>
                  <Progress value={95} />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Time Preference Modeling</span>
                    <span className="text-sm text-muted-foreground">83% accurate</span>
                  </div>
                  <Progress value={83} />
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Recent AI Insights</h4>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• You prefer morning visits to cultural sites (87% confidence)</li>
                  <li>• Photography spots score 40% higher in your preferences</li>
                  <li>• You avoid crowds 68% of the time when given alternatives</li>
                  <li>• Local food experiences are increasingly important to you</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}