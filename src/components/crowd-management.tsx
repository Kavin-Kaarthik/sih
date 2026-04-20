import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Users, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Navigation, 
  TrendingUp, 
  Activity, 
  Shield, 
  Zap,
  RefreshCw,
  Route,
  Timer
} from 'lucide-react';

export function CrowdManagement() {
  const [selectedArea, setSelectedArea] = useState('colosseum');
  const [routePreference, setRoutePreference] = useState('balanced');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const crowdData = {
    colosseum: {
      name: "Colosseum",
      current: 78,
      capacity: 100,
      trend: "increasing",
      waitTime: "25 minutes",
      bestTime: "Early morning (8-9 AM)",
      peakHours: ["10 AM - 2 PM", "4 PM - 6 PM"],
      prediction: "Will reach 95% capacity in 2 hours",
      alerts: ["High crowd alert active", "Consider alternative entrance"],
      alternatives: ["Roman Forum (45% capacity)", "Palatine Hill (30% capacity)"]
    },
    vatican: {
      name: "Vatican Museums",
      current: 92,
      capacity: 100,
      trend: "stable",
      waitTime: "45 minutes",
      bestTime: "Late afternoon (3-4 PM)",
      peakHours: ["9 AM - 12 PM", "2 PM - 4 PM"],
      prediction: "Crowd level will decrease in 1 hour",
      alerts: ["Near maximum capacity", "Booking recommended"],
      alternatives: ["St. Peter's Square (25% capacity)", "Castel Sant'Angelo (40% capacity)"]
    },
    pantheon: {
      name: "Pantheon",
      current: 45,
      capacity: 100,
      trend: "decreasing",
      waitTime: "5 minutes",
      bestTime: "Now is perfect!",
      peakHours: ["11 AM - 1 PM", "5 PM - 7 PM"],
      prediction: "Ideal visiting conditions for next 2 hours",
      alerts: [],
      alternatives: []
    },
    trevi: {
      name: "Trevi Fountain",
      current: 85,
      capacity: 100,
      trend: "stable",
      waitTime: "15 minutes",
      bestTime: "Early morning (7-8 AM) or evening (8-9 PM)",
      peakHours: ["10 AM - 6 PM"],
      prediction: "Will remain busy throughout the day",
      alerts: ["Crowded conditions", "Limited photo opportunities"],
      alternatives: ["Fountain of Neptune (20% capacity)", "Four Rivers Fountain (35% capacity)"]
    }
  };

  const liveAlerts = [
    {
      type: "emergency",
      title: "Safety Alert - Vatican Area",
      message: "Temporary crowd control measures in effect. Use alternative routes.",
      time: "5 minutes ago",
      severity: "high"
    },
    {
      type: "crowd",
      title: "Peak Capacity Warning",
      message: "Colosseum approaching maximum capacity. 2-hour wait expected.",
      time: "12 minutes ago", 
      severity: "medium"
    },
    {
      type: "weather",
      title: "Weather Impact on Crowds",
      message: "Light rain starting. Indoor attractions seeing 40% increase.",
      time: "25 minutes ago",
      severity: "low"
    },
    {
      type: "event",
      title: "Special Event Detected",
      message: "Guided tour group (50+ people) heading to Roman Forum.",
      time: "30 minutes ago",
      severity: "medium"
    }
  ];

  const navigationRoutes = [
    {
      id: 1,
      name: "Avoid Crowds Route",
      duration: "45 minutes",
      crowdLevel: "Low",
      description: "Takes you through quieter streets and alternative entrances",
      waypoints: ["Start → Side Street → Alternative Entrance → Destination"],
      crowdAvoidance: 95
    },
    {
      id: 2,
      name: "Fastest Route", 
      duration: "25 minutes",
      crowdLevel: "High",
      description: "Direct path through main thoroughfares",
      waypoints: ["Start → Main Street → Main Entrance → Destination"],
      crowdAvoidance: 30
    },
    {
      id: 3,
      name: "Scenic Route",
      duration: "60 minutes",
      crowdLevel: "Medium", 
      description: "Beautiful walk with photo opportunities and moderate crowds",
      waypoints: ["Start → Historic Path → Viewpoint → Scenic Entrance → Destination"],
      crowdAvoidance: 70
    },
    {
      id: 4,
      name: "Balanced Route",
      duration: "35 minutes",
      crowdLevel: "Medium",
      description: "Optimal balance of time, crowds, and interesting sights",
      waypoints: ["Start → Mixed Path → Secondary Entrance → Destination"],
      crowdAvoidance: 65
    }
  ];

  const predictiveAnalytics = [
    {
      location: "Colosseum",
      timeSlot: "9 AM - 10 AM",
      prediction: 85,
      confidence: 92,
      recommendation: "Consider delaying visit by 2 hours"
    },
    {
      location: "Vatican Museums",
      timeSlot: "2 PM - 3 PM", 
      prediction: 45,
      confidence: 88,
      recommendation: "Perfect time to visit!"
    },
    {
      location: "Pantheon",
      timeSlot: "4 PM - 5 PM",
      prediction: 30,
      confidence: 95,
      recommendation: "Ideal conditions expected"
    },
    {
      location: "Trevi Fountain",
      timeSlot: "7 PM - 8 PM",
      prediction: 70,
      confidence: 85,
      recommendation: "Good for evening photos"
    }
  ];

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const getCrowdColor = (level: number) => {
    if (level >= 80) return 'text-red-600 bg-red-50';
    if (level >= 60) return 'text-yellow-600 bg-yellow-50'; 
    if (level >= 40) return 'text-blue-600 bg-blue-50';
    return 'text-green-600 bg-green-50';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'decreasing': return <Activity className="w-4 h-4 text-green-500 rotate-180" />;
      case 'stable': return <Activity className="w-4 h-4 text-blue-500" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const selectedLocation = crowdData[selectedArea as keyof typeof crowdData];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Smart Crowd Management</h2>
          <p className="text-muted-foreground">Real-time crowd monitoring with AI-powered navigation and predictive analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={refreshData} disabled={isRefreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Updating...' : 'Refresh Data'}
          </Button>
          <Badge variant="outline" className="bg-green-50 text-green-700">
            Live Data Active
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="realtime" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="realtime">Real-time Monitor</TabsTrigger>
          <TabsTrigger value="navigation">Smart Navigation</TabsTrigger>
          <TabsTrigger value="predictions">Predictive Analytics</TabsTrigger>
          <TabsTrigger value="alerts">Safety Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-6">
          {/* Location Selector */}
          <Card>
            <CardHeader>
              <CardTitle>Select Location to Monitor</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedArea} onValueChange={setSelectedArea}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="colosseum">Colosseum</SelectItem>
                  <SelectItem value="vatican">Vatican Museums</SelectItem>
                  <SelectItem value="pantheon">Pantheon</SelectItem>
                  <SelectItem value="trevi">Trevi Fountain</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Main Crowd Dashboard */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {selectedLocation.name} - Live Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Crowd Level Display */}
                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full text-4xl font-bold ${getCrowdColor(selectedLocation.current)}`}>
                      {selectedLocation.current}%
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      {getTrendIcon(selectedLocation.trend)}
                      <span className="capitalize text-sm">{selectedLocation.trend}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Current Capacity</span>
                      <span>{selectedLocation.current}% / {selectedLocation.capacity}%</span>
                    </div>
                    <Progress value={selectedLocation.current} className="h-3" />
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-secondary/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">Wait Time</span>
                      </div>
                      <p className="text-lg font-bold">{selectedLocation.waitTime}</p>
                    </div>
                    <div className="p-3 bg-secondary/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Timer className="w-4 h-4" />
                        <span className="text-sm font-medium">Best Time</span>
                      </div>
                      <p className="text-sm">{selectedLocation.bestTime}</p>
                    </div>
                  </div>

                  {/* Peak Hours */}
                  <div>
                    <h4 className="font-medium mb-2">Peak Hours Today</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedLocation.peakHours.map((hour, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {hour}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* AI Prediction */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-900">AI Prediction</span>
                    </div>
                    <p className="text-sm text-blue-700">{selectedLocation.prediction}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alerts and Alternatives */}
            <div className="space-y-4">
              {/* Active Alerts */}
              {selectedLocation.alerts.length > 0 && (
                <Card className="border-yellow-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      Active Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedLocation.alerts.map((alert, index) => (
                        <div key={index} className="p-3 bg-yellow-50 rounded-lg text-sm">
                          <AlertTriangle className="w-4 h-4 text-yellow-600 inline mr-2" />
                          {alert}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Alternatives */}
              {selectedLocation.alternatives.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Recommended Alternatives</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedLocation.alternatives.map((alt, index) => (
                        <div key={index} className="p-3 bg-green-50 rounded-lg">
                          <p className="text-sm font-medium text-green-900">{alt}</p>
                          <Button size="sm" variant="outline" className="mt-2">
                            <Navigation className="w-3 h-3 mr-1" />
                            Navigate
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="navigation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Smart Navigation Preferences</CardTitle>
              <CardDescription>Choose your preferred route type for AI-powered navigation</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={routePreference} onValueChange={setRoutePreference}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="avoid-crowds">Avoid Crowds (Recommended)</SelectItem>
                  <SelectItem value="fastest">Fastest Route</SelectItem>
                  <SelectItem value="scenic">Scenic Route</SelectItem>
                  <SelectItem value="balanced">Balanced Route</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-4">
            {navigationRoutes.map((route) => (
              <Card key={route.id} className={`cursor-pointer transition-all hover:shadow-lg ${
                routePreference === route.name.toLowerCase().replace(' ', '-') ? 'ring-2 ring-primary' : ''
              }`}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{route.name}</h3>
                      <Badge className={getCrowdColor(route.crowdLevel === 'Low' ? 20 : route.crowdLevel === 'Medium' ? 50 : 80)}>
                        {route.crowdLevel} Crowds
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">{route.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{route.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="w-4 h-4" />
                        <span>{route.crowdAvoidance}% crowd avoidance</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium mb-1">Route:</p>
                      <p className="text-xs text-muted-foreground">{route.waypoints.join(' ')}</p>
                    </div>

                    <Button size="sm" className="w-full">
                      <Route className="w-4 h-4 mr-2" />
                      Start Navigation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Crowd Level Predictions</CardTitle>
              <CardDescription>AI-powered forecasts for the next 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveAnalytics.map((prediction, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{prediction.location}</h4>
                        <Badge variant="outline" className="text-xs">{prediction.timeSlot}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{prediction.recommendation}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>Confidence: {prediction.confidence}%</span>
                        <Progress value={prediction.confidence} className="w-16 h-2" />
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-2xl font-bold ${getCrowdColor(prediction.prediction)}`}>
                        {prediction.prediction}%
                      </div>
                      <p className="text-xs text-muted-foreground">Predicted</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {liveAlerts.map((alert, index) => (
              <Card key={index} className={`${getSeverityColor(alert.severity)}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${
                          alert.severity === 'high' ? 'bg-red-500' :
                          alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}></div>
                        <h3 className="font-medium">{alert.title}</h3>
                        <Badge variant="outline" className="text-xs capitalize">
                          {alert.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Emergency Protocols</CardTitle>
              <CardDescription>Integration with local authorities for safety notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200 text-center">
                  <Shield className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h4 className="font-medium text-red-900 mb-1">Emergency Alerts</h4>
                  <p className="text-sm text-red-700">Real-time safety notifications from local authorities</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-medium text-blue-900 mb-1">Crowd Control</h4>
                  <p className="text-sm text-blue-700">Automatic rerouting during large events or gatherings</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200 text-center">
                  <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-medium text-green-900 mb-1">Health Monitoring</h4>
                  <p className="text-sm text-green-700">Air quality and health advisory integration</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}