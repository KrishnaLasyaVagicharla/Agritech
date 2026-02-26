import { useState } from 'react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your FarmShare AI assistant. I can help you with:\n\n• Equipment recommendations based on your crop and land size\n• Cost estimation for farming operations\n• Best practices for using farm equipment\n• Seasonal farming advice\n\nWhat would you like to know?",
    },
  ]);
  const [input, setInput] = useState('');

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Equipment recommendations
    if (lowerMessage.includes('wheat') || lowerMessage.includes('recommend')) {
      return "For wheat farming, I recommend:\n\n1. **Tractor (35-50 HP)** - For land preparation and plowing\n2. **Rotavator** - For seedbed preparation\n3. **Seed Drill** - For uniform wheat sowing\n4. **Combine Harvester** - For efficient harvesting\n\nFor a 5-acre wheat farm, estimated rental cost: ₹15,000-20,000 for complete season.\n\nWould you like details about any specific equipment?";
    }

    if (lowerMessage.includes('rice') || lowerMessage.includes('paddy')) {
      return "For rice/paddy cultivation, I recommend:\n\n1. **Tractor** - For puddling and land preparation\n2. **Rice Transplanter** - Saves 90% labor cost\n3. **Rotavator** - For soil preparation\n4. **Combine Harvester** - For harvesting\n\nFor waterlogged fields, use specialized paddy equipment. Would you like cost estimates?";
    }

    if (lowerMessage.includes('tractor')) {
      return "**Tractor Selection Guide:**\n\n• **Small farms (< 5 acres)**: 25-35 HP mini tractor\n• **Medium farms (5-20 acres)**: 40-50 HP tractor\n• **Large farms (> 20 acres)**: 60+ HP tractor\n\n**Rental rates:** ₹1,500-2,500/day depending on HP\n\nConsider fuel efficiency and local availability when choosing!";
    }

    if (lowerMessage.includes('cost') || lowerMessage.includes('price')) {
      return "**Average Equipment Rental Costs:**\n\n• Tractor: ₹1,500-2,500/day\n• Rotavator: ₹1,800/day\n• Harvester: ₹8,500/day\n• Seed Drill: ₹1,500/day\n• Sprayer: ₹1,000/day\n\nFor a complete season (land prep to harvest), budget ₹10,000-25,000 per acre depending on crop type.";
    }

    if (lowerMessage.includes('acre') || lowerMessage.includes('land')) {
      return "**Equipment needs by land size:**\n\n**1-3 acres:**\n• Mini tractor or power tiller\n• Manual/small sprayer\n• Manual harvesting often viable\n\n**3-10 acres:**\n• Medium tractor (40-50 HP)\n• Rotavator\n• Seed drill\n• Boom sprayer\n\n**10+ acres:**\n• Combine harvester recommended\n• Larger tractors (60+ HP)\n• Full mechanization cost-effective\n\nWhat's your farm size?";
    }

    if (lowerMessage.includes('season') || lowerMessage.includes('kharif') || lowerMessage.includes('rabi')) {
      return "**Seasonal Equipment Guide:**\n\n**Kharif Season (June-Sept):**\n• High demand for rice transplanters\n• Irrigation equipment essential\n• Book 2-3 weeks in advance\n\n**Rabi Season (Oct-March):**\n• Wheat equipment in high demand\n• Combine harvesters booked early\n• Better rates in off-peak periods\n\nCurrently it's February - great time for rabi crop harvesting!";
    }

    if (lowerMessage.includes('irrigation') || lowerMessage.includes('water')) {
      return "**Irrigation Equipment Options:**\n\n1. **Sprinkler System** - ₹1,200/day\n   • Covers up to 5 acres\n   • Saves 40% water\n   • Best for vegetables, wheat\n\n2. **Drip Irrigation** - Better for permanent crops\n3. **Rain Gun** - Large field coverage\n\nWater-saving tip: Irrigate early morning or evening for 30% less water usage!";
    }

    if (lowerMessage.includes('vegetable') || lowerMessage.includes('potato') || lowerMessage.includes('tomato')) {
      return "**Vegetable Farming Equipment:**\n\n1. **Power Tiller/Mini Tractor** - For small plots\n2. **Rotavator** - Fine seedbed preparation\n3. **Drip/Sprinkler System** - Precise irrigation\n4. **Sprayer** - Pest management\n\nVegetables need frequent operations - consider monthly rental packages for better rates!";
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
      return "I can help you with:\n\n✅ Equipment recommendations for any crop\n✅ Cost estimation and budgeting\n✅ Seasonal farming advice\n✅ Equipment selection by land size\n✅ Best practices and tips\n✅ Booking guidance\n\nJust ask me anything like:\n• 'What equipment for 10 acre wheat farm?'\n• 'Cost of rice farming equipment'\n• 'Best tractor for vegetable farming'";
    }

    // Default response
    return "I'd be happy to help! Could you please provide more details about:\n\n• Your crop type (wheat, rice, vegetables, etc.)\n• Farm/land size\n• Specific operation (plowing, sowing, harvesting)\n• Your budget range\n\nThis will help me give you accurate recommendations!";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getAIResponse(input),
    };

    setMessages([...messages, userMessage, aiResponse]);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onClose}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-green-600 hover:bg-green-700 z-50"
      >
        <Bot className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[600px] flex flex-col shadow-2xl z-50">
      <CardHeader className="bg-green-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-white">AI Farm Assistant</CardTitle>
              <Badge variant="secondary" className="mt-1 bg-white/20 text-white border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                Powered by AI
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
            </div>
          </div>
        ))}
      </CardContent>

      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about farming equipment..."
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            className="bg-green-600 hover:bg-green-700"
            disabled={!input.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
