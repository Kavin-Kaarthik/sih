import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Users, 
  Heart, 
  MessageSquare, 
  Share2, 
  MapPin, 
  Camera, 
  Star, 
  Trophy, 
  Plus,
  UserPlus,
  Settings,
  Globe
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Community() {
  const [newPostContent, setNewPostContent] = useState('');
  const [activeTab, setActiveTab] = useState('feed');

  const communityPosts = [
    {
      id: 1,
      author: {
        name: "Sofia Martinez",
        username: "@sofia_explorer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        level: "Expert Explorer",
        followers: 1240,
        isLocalGuide: true
      },
      content: "Just discovered this amazing hidden café behind the Pantheon! The owner has been serving the same family recipes for 60 years. Perfect spot for authentic Roman experience! 🇮🇹",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Near Pantheon, Rome",
      timestamp: "2 hours ago",
      likes: 89,
      comments: 23,
      shares: 12,
      tags: ["Hidden Gems", "Local Food", "Authentic"],
      isLiked: true,
      challengeCompleted: "Hidden Gem Hunter"
    },
    {
      id: 2,
      author: {
        name: "Marco Romano",
        username: "@marco_romano",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        level: "Cultural Master",
        followers: 856,
        isLocalGuide: true
      },
      content: "Completed the Renaissance Art challenge with a perfect score! 🎨 The secret is to focus on the brushwork details. Here's my winning answer about Michelangelo's technique...",
      image: null,
      location: "Vatican Museums",
      timestamp: "5 hours ago", 
      likes: 156,
      comments: 41,
      shares: 28,
      tags: ["Quiz Master", "Renaissance", "Art History"],
      isLiked: false,
      challengeCompleted: "Renaissance Expert"
    },
    {
      id: 3,
      author: {
        name: "Elena Chen",
        username: "@elena_photos",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        level: "Photography Pro",
        followers: 2341,
        isLocalGuide: false
      },
      content: "Golden hour at Castel Sant'Angelo was absolutely magical! Used the AI photography guide recommendations and got some incredible shots. The crowd management feature helped me find the perfect spot with minimal people. 📸✨",
      image: "https://images.unsplash.com/photo-1745049806985-b97314c25b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMHJlY29nbml0aW9uJTIwbGFuZG1hcmtzfGVufDF8fHx8MTc1NzkzOTM3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Castel Sant'Angelo",
      timestamp: "1 day ago",
      likes: 234,
      comments: 67,
      shares: 45,
      tags: ["Photography", "Golden Hour", "AI Guided"],
      isLiked: true,
      challengeCompleted: null
    }
  ];

  const localGuides = [
    {
      id: 1,
      name: "Giuseppe Romano",
      username: "@giuseppe_rome",
      specialties: ["Ancient History", "Hidden Gems", "Local Food"],
      followers: 3421,
      rating: 4.9,
      completedTours: 156,
      languages: ["Italian", "English", "Spanish"],
      isFollowing: false,
      profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Francesca Bianchi", 
      username: "@franci_artguide",
      specialties: ["Renaissance Art", "Vatican Tours", "Architecture"],
      followers: 2867,
      rating: 4.8,
      completedTours: 203,
      languages: ["Italian", "English", "French", "German"],
      isFollowing: true,
      profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Antonio Rossi",
      username: "@antonio_foodie",
      specialties: ["Food Culture", "Traditional Markets", "Cooking Classes"],
      followers: 1934,
      rating: 4.9,
      completedTours: 89,
      languages: ["Italian", "English"],
      isFollowing: false,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const groupChallenges = [
    {
      id: 1,
      title: "Weekly Photo Hunt",
      description: "Capture the essence of Roman street life - deadline Sunday",
      participants: 234,
      prize: "Community Champion Badge + 1000 points",
      timeLeft: "3 days",
      difficulty: "Medium",
      category: "Photography",
      submissions: 67,
      isJoined: true
    },
    {
      id: 2,
      title: "Hidden Gems Discovery",
      description: "Find and document 3 secret locations this week",
      participants: 156,
      prize: "Explorer Master Badge + Mystery Reward",
      timeLeft: "5 days",
      difficulty: "Advanced",
      category: "Exploration",
      submissions: 23,
      isJoined: false
    },
    {
      id: 3,
      title: "Cultural Trivia Team Battle",
      description: "Form teams of 4 and compete in our biggest quiz yet!",
      participants: 89,
      prize: "Team Champion Badges + Leaderboard Glory",
      timeLeft: "1 day",
      difficulty: "Expert",
      category: "Knowledge",
      submissions: 12,
      isJoined: true
    }
  ];

  const communityLeaderboard = [
    { rank: 1, name: "Sofia Martinez", points: 18450, badge: "Legend", contributions: 234, isYou: false },
    { rank: 2, name: "Marco Romano", points: 16890, badge: "Master", contributions: 189, isYou: false },
    { rank: 3, name: "Elena Chen", points: 15620, badge: "Expert", contributions: 156, isYou: false },
    { rank: 4, name: "Giuseppe Romano", points: 14230, badge: "Expert", contributions: 203, isYou: false },
    { rank: 5, name: "You (Alex Explorer)", points: 12450, badge: "Advanced", contributions: 67, isYou: true },
  ];

  const handlePostSubmit = () => {
    if (newPostContent.trim()) {
      // In a real app, this would submit to a backend
      console.log('Posting:', newPostContent);
      setNewPostContent('');
    }
  };

  const toggleLike = (postId: number) => {
    // In a real app, this would update the backend
    console.log('Toggling like for post:', postId);
  };

  const followGuide = (guideId: number) => {
    console.log('Following guide:', guideId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Travel Community</h2>
          <p className="text-muted-foreground">Connect with fellow travelers, share stories, and learn from local guides</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            1,247 Active Members
          </Badge>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Post
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="feed">Community Feed</TabsTrigger>
          <TabsTrigger value="guides">Local Guides</TabsTrigger>
          <TabsTrigger value="challenges">Group Challenges</TabsTrigger>
          <TabsTrigger value="leaderboard">Community Leaders</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-6">
          {/* Create Post */}
          <Card>
            <CardHeader>
              <CardTitle>Share Your Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="Share your travel discoveries, tips, or ask questions..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="min-h-20"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Camera className="w-4 h-4 mr-1" />
                      Photo
                    </Button>
                    <Button variant="outline" size="sm">
                      <MapPin className="w-4 h-4 mr-1" />
                      Location
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trophy className="w-4 h-4 mr-1" />
                      Challenge
                    </Button>
                  </div>
                  <Button onClick={handlePostSubmit} disabled={!newPostContent.trim()}>
                    Share Story
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Posts */}
          <div className="space-y-4">
            {communityPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Post Header */}
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{post.author.name}</h4>
                          <span className="text-sm text-muted-foreground">{post.author.username}</span>
                          {post.author.isLocalGuide && (
                            <Badge variant="secondary" className="text-xs">Local Guide</Badge>
                          )}
                          <Badge variant="outline" className="text-xs">{post.author.level}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{post.location}</span>
                          <span>•</span>
                          <span>{post.timestamp}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <UserPlus className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Post Content */}
                    <div>
                      <p className="mb-3">{post.content}</p>
                      {post.image && (
                        <div className="relative h-64 rounded-lg overflow-hidden mb-3">
                          <ImageWithFallback
                            src={post.image}
                            alt="Post image"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Challenge Completion */}
                    {post.challengeCompleted && (
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium text-green-900">
                            Challenge Completed: {post.challengeCompleted}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Post Actions */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-6">
                        <button
                          onClick={() => toggleLike(post.id)}
                          className={`flex items-center gap-2 text-sm ${
                            post.isLiked ? 'text-red-600' : 'text-muted-foreground hover:text-red-600'
                          } transition-colors`}
                        >
                          <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <Share2 className="w-4 h-4" />
                          <span>{post.shares}</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{post.author.followers} followers</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guides" className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-4">
            {localGuides.map((guide) => (
              <Card key={guide.id}>
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <Avatar className="w-20 h-20 mx-auto">
                      <AvatarImage src={guide.profileImage} />
                      <AvatarFallback>{guide.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <h3 className="font-semibold">{guide.name}</h3>
                      <p className="text-sm text-muted-foreground">{guide.username}</p>
                    </div>
                    
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{guide.rating}</span>
                      <span className="text-sm text-muted-foreground">
                        ({guide.completedTours} tours)
                      </span>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {guide.specialties.slice(0, 2).map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                        {guide.specialties.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{guide.specialties.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Languages:</p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {guide.languages.map((lang, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            <Globe className="w-3 h-3 mr-1" />
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      <Users className="w-4 h-4 inline mr-1" />
                      {guide.followers.toLocaleString()} followers
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={guide.isFollowing ? "outline" : "default"}
                      onClick={() => followGuide(guide.id)}
                    >
                      {guide.isFollowing ? 'Following' : 'Follow Guide'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="challenges" className="space-y-4">
          <div className="space-y-4">
            {groupChallenges.map((challenge) => (
              <Card key={challenge.id} className={`${challenge.isJoined ? 'border-primary/20 bg-primary/5' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{challenge.title}</h3>
                        {challenge.isJoined && (
                          <Badge className="bg-green-500 text-white text-xs">Joined</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-4">{challenge.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{challenge.participants}</div>
                          <div className="text-xs text-muted-foreground">Participants</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{challenge.submissions}</div>
                          <div className="text-xs text-muted-foreground">Submissions</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-orange-600">{challenge.timeLeft}</div>
                          <div className="text-xs text-muted-foreground">Time Left</div>
                        </div>
                        <div className="text-center">
                          <Badge variant="outline" className={`${
                            challenge.difficulty === 'Expert' ? 'text-red-600' :
                            challenge.difficulty === 'Advanced' ? 'text-orange-600' :
                            'text-green-600'
                          }`}>
                            {challenge.difficulty}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-yellow-600" />
                          <span className="text-sm font-medium text-yellow-900">Prize: {challenge.prize}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="ml-6">
                      <Button className={challenge.isJoined ? "bg-green-600 hover:bg-green-700" : ""}>
                        {challenge.isJoined ? 'View Progress' : 'Join Challenge'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Community Leaderboard</CardTitle>
              <CardDescription>Top contributors this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {communityLeaderboard.map((user, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      user.isYou ? 'bg-primary/10 border border-primary/20' : 'bg-secondary/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        user.rank <= 3 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white' : 'bg-secondary'
                      }`}>
                        {user.rank <= 3 ? <Trophy className="w-4 h-4" /> : user.rank}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{user.name}</span>
                          {user.isYou && <Badge variant="outline">You</Badge>}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{user.points.toLocaleString()} points</span>
                          <span>{user.contributions} contributions</span>
                          <Badge variant="outline" className="text-xs">{user.badge}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Community Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">67</div>
                  <div className="text-sm text-blue-800">Posts Shared</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">234</div>
                  <div className="text-sm text-green-800">Helpful Likes</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">89</div>
                  <div className="text-sm text-purple-800">Comments Made</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}