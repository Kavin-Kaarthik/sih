import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Play, Pause, Volume2, Languages, Settings, Maximize, MapPin, Clock, Users, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function VirtualTours() {
  const [currentTour, setCurrentTour] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const virtualTours = [
    {
      id: 1,
      title: "Ancient Colosseum VR Experience",
      description: "Step back in time and witness gladiatorial combat in the ancient amphitheater",
      image: "https://images.unsplash.com/photo-1696431284148-2b3b7863729d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHRvdXJpc218ZW58MXx8fHwxNzU3OTM5MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "45 minutes",
      rating: 4.9,
      participants: 1847,
      languages: ["English", "Italian", "Spanish", "French", "German"],
      features: ["360° Views", "Historical Reconstruction", "Expert Narration", "Interactive Elements"],
      difficulty: "Beginner",
      category: "Historical",
      highlights: [
        { time: "00:00", title: "Introduction to Ancient Rome", description: "Overview of the Roman Empire" },
        { time: "05:30", title: "Construction Marvels", description: "How the Colosseum was built" },
        { time: "15:20", title: "Gladiator Combat", description: "Witness ancient battles" },
        { time: "25:10", title: "Underground Chambers", description: "Explore hidden areas" },
        { time: "35:45", title: "Crowd Experience", description: "Feel the ancient atmosphere" }
      ]
    },
    {
      id: 2,
      title: "Vatican Museums AR Walkthrough",
      description: "Immersive journey through the world's greatest art collection with AR overlays",
      image: "https://images.unsplash.com/photo-1696431284148-2b3b7863729d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHRvdXJpc218ZW58MXx8fHwxNzU3OTM5MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "60 minutes",
      rating: 4.8,
      participants: 2341,
      languages: ["English", "Italian", "Spanish", "French", "German", "Portuguese"],
      features: ["AR Overlays", "Masterpiece Analysis", "3D Art Views", "Audio Commentary"],
      difficulty: "Intermediate",
      category: "Art & Culture",
      highlights: [
        { time: "00:00", title: "Gallery Introduction", description: "Welcome to Vatican Museums" },
        { time: "08:15", title: "Sistine Chapel", description: "Michelangelo's masterpiece" },
        { time: "20:30", title: "Raphael Rooms", description: "Renaissance art at its finest" },
        { time: "35:00", title: "Ancient Sculptures", description: "Greek and Roman statues" },
        { time: "50:20", title: "Hidden Treasures", description: "Lesser-known masterpieces" }
      ]
    },
    {
      id: 3,
      title: "Hidden Underground Rome",
      description: "Discover the secret underground network of tunnels and chambers beneath the city",
      image: "https://images.unsplash.com/photo-1696431284148-2b3b7863729d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHRvdXJpc218ZW58MXx8fHwxNzU3OTM5MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "35 minutes",
      rating: 4.7,
      participants: 892,
      languages: ["English", "Italian", "Spanish"],
      features: ["Exclusive Access", "Archaeological Insights", "3D Mapping", "Historical Context"],
      difficulty: "Advanced",
      category: "Archaeology",
      highlights: [
        { time: "00:00", title: "Underground Entry", description: "Descending into history" },
        { time: "07:45", title: "Ancient Catacombs", description: "Early Christian burial sites" },
        { time: "18:20", title: "Roman Aqueducts", description: "Engineering marvels" },
        { time: "28:10", title: "Secret Chambers", description: "Recently discovered areas" }
      ]
    }
  ];

  const startTour = (tour: any) => {
    setCurrentTour(tour);
    setIsPlaying(true);
    setProgress(0);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const stopTour = () => {
    setCurrentTour(null);
    setIsPlaying(false);
    setProgress(0);
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTour) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5; // Simulate progress
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTour]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Virtual Tours & AR Experiences</h2>
          <p className="text-muted-foreground">Immersive previews with real-time translation and interactive elements</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">VR Ready</Badge>
          <Badge variant="outline">AR Compatible</Badge>
        </div>
      </div>

      {/* Current Tour Player */}
      {currentTour && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Now Playing: {currentTour.title}</CardTitle>
              <Button variant="outline" size="sm" onClick={stopTour}>
                Stop Tour
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Video Player Mockup */}
              <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">🎮</div>
                  <p className="text-xl">Virtual Tour in Progress</p>
                  <p className="text-sm opacity-75">VR/AR Experience Active</p>
                </div>
                
                {/* Overlay Controls */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-4 text-white">
                    <Button size="sm" variant="secondary" onClick={togglePlayPause}>
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Volume2 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Languages className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Maximize className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Progress and Info */}
              <div className="space-y-2">
                <Progress value={progress} className="w-full" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Progress: {Math.round(progress)}%</span>
                  <span>Duration: {currentTour.duration}</span>
                </div>
              </div>

              {/* Current Highlights */}
              <div>
                <h4 className="font-medium mb-2">Tour Highlights</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentTour.highlights.map((highlight: any, index: number) => (
                    <div key={index} className={`p-3 rounded-lg border cursor-pointer hover:bg-secondary/50 transition-colors ${
                      progress >= (index / currentTour.highlights.length) * 100 ? 'bg-primary/10 border-primary/20' : 'bg-secondary/20'
                    }`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono bg-black text-white px-2 py-1 rounded">
                          {highlight.time}
                        </span>
                        <span className="font-medium text-sm">{highlight.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{highlight.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Available Tours */}
      <div className="grid lg:grid-cols-3 gap-6">
        {virtualTours.map((tour) => (
          <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <ImageWithFallback
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {tour.category}
                </Badge>
              </div>
              <div className="absolute top-3 right-3">
                <Badge className="bg-purple-600 text-white">
                  {tour.difficulty}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button size="lg" onClick={() => startTour(tour)}>
                  <Play className="w-6 h-6 mr-2" />
                  Start Tour
                </Button>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-lg">{tour.title}</h3>
                  <p className="text-muted-foreground text-sm">{tour.description}</p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{tour.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{tour.participants.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Languages className="w-4 h-4" />
                    <span>{tour.languages.length} languages</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {tour.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {tour.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{tour.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" onClick={() => startTour(tour)}>
                    <Play className="w-4 h-4 mr-1" />
                    Start Tour
                  </Button>
                  <Button variant="outline" size="sm">Preview</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Navigation and Live Info */}
      <Card>
        <CardHeader>
          <CardTitle>Live Navigation & Crowd Information</CardTitle>
          <CardDescription>Real-time data integration with virtual tour experiences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-blue-900">Live Map Integration</h4>
              </div>
              <p className="text-sm text-blue-700">
                Virtual tours sync with real-time crowd data and navigation alerts for optimal visit planning.
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-900">Crowd Insights</h4>
              </div>
              <p className="text-sm text-green-700">
                See current visitor levels and get personalized timing recommendations based on your virtual tour.
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Languages className="w-5 h-5 text-purple-600" />
                <h4 className="font-medium text-purple-900">Multi-Language Support</h4>
              </div>
              <p className="text-sm text-purple-700">
                Real-time translation and audio narration available in multiple languages with voice control.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}