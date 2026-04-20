import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Search, MessageSquare, LayoutDashboard, Map, Camera, Trophy, Users, LogOut, Mic, MicOff, Languages, Volume2, VolumeX } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChatBot } from './chatbot';

interface LandingPageProps {
  user: { name: string; email: string };
  onNavigate: (screen: 'auth' | 'landing' | 'dashboard') => void;
  onLogout: () => void;
}

export function LandingPage({ user, onNavigate, onLogout }: LandingPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showChatBot, setShowChatBot] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isSoundOn, setIsSoundOn] = useState(true);

  const featuredDestinations = [
    {
      id: 1,
      title: "Hidden Cultural Sites",
      description: "Discover secret gems off the beaten path",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      badge: "Hidden Gem",
      photos: [
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=300&q=60",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=300&q=60",
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=300&q=60"
      ]
    },
    {
      id: 2,
      title: "Virtual Reality Tours",
      description: "Experience destinations before you visit",
      image: "https://images.unsplash.com/photo-1696431284148-2b3b7863729d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHRvdXJpc218ZW58MXx8fHwxNzU3OTM5MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      badge: "VR Experience",
      photos: [
        "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=300&q=60",
        "https://images.unsplash.com/photo-1522199670076-2852f80289c7?w=300&q=60",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&q=60"
      ]
    },
    {
      id: 3,
      title: "Smart Crowd Management",
      description: "Real-time crowd density and navigation",
      image: "https://images.unsplash.com/photo-1582685177366-aacff47c7a01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm93ZCUyMG1hbmFnZW1lbnQlMjB0b3VyaXNtfGVufDF8fHx8MTc1NzkzOTIzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      badge: "Live Data",
      photos: [
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=300&q=60",
        "https://images.unsplash.com/photo-1493238792000-8113da705763?w=300&q=60",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=300&q=60"
      ]
    }
  ];

  const quickActions = [
    { icon: Camera, label: "Photo Recognition", description: "Upload photos for AI insights" },
    { icon: Map, label: "Hidden Gems", description: "Discover local secrets" },
    { icon: Trophy, label: "Contests & Quizzes", description: "Test your knowledge" },
    { icon: Users, label: "Community", description: "Connect with travelers" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-black text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl">Smart Tourism</h1>
              <Badge variant="secondary">AI-Powered</Badge>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Accessibility Options */}
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setIsMicOn((v) => !v)} aria-pressed={!isMicOn} aria-label={isMicOn ? 'Turn mic off' : 'Turn mic on'}>
                  {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setIsSoundOn((v) => !v)} aria-pressed={!isSoundOn} aria-label={isSoundOn ? 'Mute sound' : 'Unmute sound'}>
                  {isSoundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm">
                  <Languages className="w-4 h-4" />
                </Button>
              </div>
              
              <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
              <Button variant="outline" onClick={onLogout} size="sm">
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="mb-4">Explore the World with AI</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover hidden gems, avoid crowds, and enhance your travel experience with our intelligent tourism platform.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search destinations, events, or experiences..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 text-base h-12"
              />
              <Button className="absolute right-1 top-1 bottom-1">
                Search
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => onNavigate('dashboard')} size="lg">
              <LayoutDashboard className="w-5 h-5 mr-2" />
              Access Dashboard
            </Button>
            <Button variant="outline" size="lg" onClick={() => setShowChatBot(true)}>
              <MessageSquare className="w-5 h-5 mr-2" />
              Ask AI Assistant
            </Button>
          </div>
        </div>

        {/* Featured Destinations */}
        <section className="mb-12">
          <h3 className="mb-6">Featured Experiences</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredDestinations.map((destination) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 right-3" variant="secondary">
                    {destination.badge}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{destination.title}</CardTitle>
                  <CardDescription>{destination.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {destination.photos && (
                    <div className="mb-4 grid grid-cols-3 gap-2">
                      {destination.photos.map((p, idx) => (
                        <ImageWithFallback key={idx} src={p} alt={`${destination.title} ${idx + 1}`} className="h-16 w-full object-cover rounded" />
                      ))}
                    </div>
                  )}
                  <Button className="w-full">Explore Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h3 className="mb-6">Quick Actions</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('dashboard')}>
                  <CardContent className="p-6 text-center">
                    <IconComponent className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h4 className="mb-2">{action.label}</h4>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Key Features Overview */}
        <section>
          <h3 className="mb-6">Platform Features</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Camera className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4>AI Photo Recognition</h4>
                  <p className="text-sm text-muted-foreground">
                    Upload photos and get instant insights about landmarks, culture, and history in multiple languages.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Map className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4>Smart Navigation</h4>
                  <p className="text-sm text-muted-foreground">
                    Real-time crowd management with predictive analytics to help you avoid busy areas.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4>Gamified Learning</h4>
                  <p className="text-sm text-muted-foreground">
                    Participate in cultural quizzes, contests, and earn badges while exploring.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4>Community Features</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect with fellow travelers, share stories, and follow local guides.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ChatBot Widget */}
      {showChatBot && (
        <div className="fixed bottom-4 right-4 z-50">
          <ChatBot onClose={() => setShowChatBot(false)} />
        </div>
      )}

      {/* Floating Chat Button */}
      {!showChatBot && (
        <Button
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-40"
          onClick={() => setShowChatBot(true)}
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}