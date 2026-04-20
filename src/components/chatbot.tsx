import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { X, Send, Mic, Volume2 } from 'lucide-react';

interface ChatBotProps {
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export function ChatBot({ onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI tourism assistant. I can help you with destinations, crowd information, cultural insights, and travel planning. How can I assist you today?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const botResponses = {
    'crowd': 'Current crowd levels: The city center is moderately busy (60% capacity). I recommend visiting the museum district which is currently at 30% capacity. The best time to visit popular landmarks is between 2-4 PM today.',
    'hidden gems': 'Here are some hidden gems I found: 1) Local artisan market behind the cathedral (open until 6 PM), 2) Secret rooftop garden with city views (entrance through the old library), 3) Traditional café frequented by locals on Merchant Street.',
    'culture': 'This area has rich cultural significance! The architecture dates back to the 15th century. The local tradition of morning markets has been preserved for over 200 years. Would you like me to provide an audio tour?',
    'weather': 'Current weather: Sunny, 22°C. Perfect for outdoor exploration! UV index is moderate, so don\'t forget sunscreen. No rain expected today.',
    'default': 'I can help you with crowd information, hidden gems, cultural insights, weather updates, and travel recommendations. You can also ask me about specific landmarks, events, or upload photos for instant recognition!'
  };

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('crowd') || message.includes('busy') || message.includes('people')) {
      return botResponses.crowd;
    } else if (message.includes('hidden') || message.includes('gem') || message.includes('secret') || message.includes('local')) {
      return botResponses['hidden gems'];
    } else if (message.includes('culture') || message.includes('history') || message.includes('tradition')) {
      return botResponses.culture;
    } else if (message.includes('weather') || message.includes('temperature') || message.includes('rain')) {
      return botResponses.weather;
    } else {
      return botResponses.default;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <Card className="w-80 h-96 flex flex-col shadow-lg">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">AI Tourism Assistant</CardTitle>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              <Mic className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Volume2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Multilingual • Voice enabled</p>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.isBot
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-secondary text-secondary-foreground p-3 rounded-lg text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder="Ask about destinations, crowds, culture..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="text-sm"
            />
            <Button size="sm" onClick={handleSendMessage} disabled={isLoading || !inputValue.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}