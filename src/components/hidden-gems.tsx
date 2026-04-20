import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Clock, Star, Heart, Filter, Search, Navigation, Users, Camera } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HiddenGems() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGem, setSelectedGem] = useState<any>(null);

  const hiddenGems = [
    {
      id: 1,
      name: "Secret Rooftop Garden",
      category: "Nature",
      description: "A hidden oasis above the old library with stunning city views",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Behind Central Library",
      distance: "0.3 km",
      rating: 4.8,
      crowdLevel: "Low",
      openHours: "9 AM - 6 PM",
      localRating: 9.2,
      visitorsToday: 12,
      tags: ["Peaceful", "Photography", "City Views"],
      directions: "Enter through the main library, take elevator to 5th floor, follow 'Staff Only' corridor",
      localTip: "Best visited during golden hour (5-6 PM) for amazing sunset photos"
    },
    {
      id: 2,
      name: "Artisan Café Tucked Away",
      category: "Food",
      description: "Family-run café serving traditional recipes for 3 generations",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Merchant Street Alley",
      distance: "0.8 km",
      rating: 4.9,
      crowdLevel: "Medium",
      openHours: "7 AM - 3 PM",
      localRating: 9.6,
      visitorsToday: 28,
      tags: ["Authentic", "Local Cuisine", "Historic"],
      directions: "Walk down Merchant Street, turn left at the flower shop, look for the small green door",
      localTip: "Try their grandmother's recipe pasta - it's not on the menu but locals know to ask for it"
    },
    {
      id: 3,
      name: "Underground Art Gallery",
      category: "Art",
      description: "Former wine cellar turned into contemporary art space",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Via del Corso basement",
      distance: "1.2 km",
      rating: 4.7,
      crowdLevel: "Low",
      openHours: "2 PM - 8 PM",
      localRating: 8.9,
      visitorsToday: 8,
      tags: ["Art", "Underground", "Contemporary"],
      directions: "Find the red door with 'Vino' sign, ring the bell and mention you're here for the gallery",
      localTip: "The curator gives personal tours every day at 4 PM - highly recommended for art enthusiasts"
    },
    {
      id: 4,
      name: "Historic Water Fountain",
      category: "Architecture",
      description: "15th century fountain known only to locals, with healing water legend",
      image: "https://images.unsplash.com/photo-1745210701166-f13bb3089536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWRkZW4lMjBnZW1zJTIwbG9jYWwlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3OTM5MjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Piazza Nascosta",
      distance: "0.5 km",
      rating: 4.6,
      crowdLevel: "Very Low",
      openHours: "24/7",
      localRating: 8.7,
      visitorsToday: 5,
      tags: ["Historic", "Legend", "Architecture"],
      directions: "From main square, take the narrow alley beside the bookstore, continue for 2 blocks",
      localTip: "Locals believe drinking from this fountain brings good luck - bring a coin to toss"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'nature', label: 'Nature' },
    { value: 'food', label: 'Food & Drink' },
    { value: 'art', label: 'Art & Culture' },
    { value: 'architecture', label: 'Architecture' }
  ];

  const filteredGems = hiddenGems.filter(gem => {
    const matchesSearch = gem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gem.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           gem.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'Very Low': return 'text-green-600';
      case 'Low': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'High': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Hidden Gems Finder</h2>
          <p className="text-muted-foreground">Discover secret spots known only to locals, powered by AI recommendations</p>
        </div>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          {filteredGems.length} gems found
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search hidden gems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Gems Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredGems.map((gem) => (
          <Card key={gem.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedGem(gem)}>
            <div className="relative h-48">
              <ImageWithFallback
                src={gem.image}
                alt={gem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {gem.category}
                </Badge>
              </div>
              <div className="absolute top-3 right-3">
                <Badge className={`${getCrowdColor(gem.crowdLevel)} bg-white/90`}>
                  {gem.crowdLevel} crowd
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-lg">{gem.name}</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{gem.rating}</span>
                </div>
              </div>
              
              <p className="text-muted-foreground text-sm mb-3">{gem.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{gem.location}</span>
                  <Badge variant="outline" className="text-xs">{gem.distance}</Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{gem.openHours}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{gem.visitorsToday} visitors today</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mt-3">
                {gem.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button size="sm" className="flex-1">
                  <Navigation className="w-4 h-4 mr-1" />
                  Get Directions
                </Button>
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View Modal */}
      {selectedGem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedGem.name}</CardTitle>
                <Button variant="ghost" onClick={() => setSelectedGem(null)}>
                  ×
                </Button>
              </div>
              <CardDescription>Local rating: {selectedGem.localRating}/10</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ImageWithFallback
                  src={selectedGem.image}
                  alt={selectedGem.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                
                <div>
                  <h4 className="font-medium mb-2">How to Get There</h4>
                  <p className="text-sm">{selectedGem.directions}</p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Local Insider Tip</h4>
                  <p className="text-sm bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                    💡 {selectedGem.localTip}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><strong>Distance:</strong> {selectedGem.distance}</p>
                      <p><strong>Hours:</strong> {selectedGem.openHours}</p>
                      <p><strong>Crowd Level:</strong> {selectedGem.crowdLevel}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Community</h4>
                    <div className="space-y-1 text-sm">
                      <p><strong>Rating:</strong> {selectedGem.rating}/5</p>
                      <p><strong>Local Score:</strong> {selectedGem.localRating}/10</p>
                      <p><strong>Today's Visitors:</strong> {selectedGem.visitorsToday}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Navigation className="w-4 h-4 mr-2" />
                    Start Navigation
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Heart className="w-4 h-4 mr-2" />
                    Save to Favorites
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI Personalized Suggestions</CardTitle>
          <CardDescription>Based on your interests and previous visits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Photography Spots</h4>
              <p className="text-sm text-blue-700">
                Based on your photo uploads, you might enjoy the Secret Rooftop Garden for golden hour shots.
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Quiet Retreats</h4>
              <p className="text-sm text-green-700">
                You prefer less crowded places. The Underground Art Gallery has only 8 visitors today.
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-2">Cultural Heritage</h4>
              <p className="text-sm text-purple-700">
                The Historic Water Fountain aligns with your interest in architectural heritage sites.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}