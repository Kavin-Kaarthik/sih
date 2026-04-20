import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Upload, Camera, FileImage, Volume2, Languages, MapPin, Clock, Info, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PhotoRecognition() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockAnalysisResult = {
    landmark: "Colosseum",
    location: "Rome, Italy",
    confidence: 95,
    categories: ["Architecture", "Historical", "Ancient Roman"],
    description: "The Colosseum, also known as the Flavian Amphitheatre, is an oval amphitheatre in the centre of the city of Rome, Italy. Built of travertine limestone, tuff (volcanic rock), and brick-faced concrete, it was the largest amphitheatre ever built.",
    culturalSignificance: "UNESCO World Heritage Site since 1980. Symbol of Imperial Rome and one of the New Seven Wonders of the World.",
    buildingDate: "AD 70-80",
    architect: "Vespasian and Titus",
    visitingTips: [
      "Best time to visit: Early morning (8:30 AM) to avoid crowds",
      "Book skip-the-line tickets in advance",
      "Combine with Roman Forum and Palatine Hill visit"
    ],
    audioAvailable: true,
    virtualTourAvailable: true,
    nearbyGems: [
      { name: "Domus Aurea", distance: "0.5 km", type: "Archaeological site" },
      { name: "San Clemente Basilica", distance: "0.8 km", type: "Underground basilica" }
    ]
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      analyzeImage();
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      handleFileUpload(files[0]);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult(mockAnalysisResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const takePhoto = () => {
    // In a real app, this would access the device camera
    alert('Camera functionality would be implemented here using getUserMedia API');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">AI Photo Recognition</h2>
          <p className="text-muted-foreground">Upload photos to get instant cultural insights and historical information</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Languages className="w-4 h-4 mr-2" />
            Multi-language
          </Button>
          <Button variant="outline" size="sm">
            <Volume2 className="w-4 h-4 mr-2" />
            Audio Guide
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle>Upload or Capture Photo</CardTitle>
            <CardDescription>
              Drag and drop an image or use your camera to identify landmarks and cultural sites
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!uploadedImage ? (
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragOver ? 'border-primary bg-primary/5' : 'border-border'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <FileImage className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg mb-2">Drop your image here</p>
                <p className="text-sm text-muted-foreground mb-6">Or click to browse files</p>
                
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 sm:flex-initial"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Browse Files
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={takePhoto}
                    className="flex-1 sm:flex-initial"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Use Camera
                  </Button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded for analysis"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => {
                      setUploadedImage(null);
                      setAnalysisResult(null);
                    }}
                  >
                    Change Photo
                  </Button>
                </div>

                {isAnalyzing && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center space-y-4">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <div>
                          <p className="font-medium">Analyzing image...</p>
                          <p className="text-sm text-muted-foreground">AI is identifying landmarks and cultural elements</p>
                        </div>
                        <Progress value={66} className="w-full" />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              AI-powered insights about your photo
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!analysisResult ? (
              <div className="text-center text-muted-foreground py-12">
                <Info className="w-12 h-12 mx-auto mb-4" />
                <p>Upload a photo to see AI analysis results</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Main Recognition */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold">{analysisResult.landmark}</h3>
                    <Badge variant="secondary">{analysisResult.confidence}% confident</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{analysisResult.location}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {analysisResult.categories.map((category: string, index: number) => (
                      <Badge key={index} variant="outline">{category}</Badge>
                    ))}
                  </div>

                  <p className="text-sm">{analysisResult.description}</p>
                </div>

                {/* Historical Info */}
                <div>
                  <h4 className="font-medium mb-2">Historical Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Built: {analysisResult.buildingDate}</span>
                    </div>
                    <p><strong>Architect:</strong> {analysisResult.architect}</p>
                    <p><strong>Cultural Significance:</strong> {analysisResult.culturalSignificance}</p>
                  </div>
                </div>

                {/* Visiting Tips */}
                <div>
                  <h4 className="font-medium mb-2">Visiting Tips</h4>
                  <ul className="space-y-1 text-sm">
                    {analysisResult.visitingTips.map((tip: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button className="w-full">
                    <Volume2 className="w-4 h-4 mr-2" />
                    Play Audio Guide
                  </Button>
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Start Virtual Tour
                  </Button>
                </div>

                {/* Nearby Hidden Gems */}
                <div>
                  <h4 className="font-medium mb-2">Nearby Hidden Gems</h4>
                  <div className="space-y-2">
                    {analysisResult.nearbyGems.map((gem: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{gem.name}</p>
                          <p className="text-xs text-muted-foreground">{gem.type}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">{gem.distance}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}