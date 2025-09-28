import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Brain, 
  Shield, 
  MapPin, 
  MessageCircle, 
  ShoppingCart, 
  BarChart3, 
  Navigation, 
  Eye,
  Users,
  Award,
  Clock,
  Smartphone
} from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Itinerary Planning",
      description: "Get personalized travel plans based on your preferences, budget, and interests using advanced AI algorithms.",
      benefits: ["Smart recommendations", "Budget optimization", "Cultural matching", "Real-time updates"],
      color: "purple"
    },
    {
      icon: MessageCircle,
      title: "Multilingual AI Chatbot",
      description: "24/7 assistance in Hindi, English, Santhali, and Mundari with instant responses to all your queries.",
      benefits: ["4 languages support", "24/7 availability", "Context-aware responses", "Voice integration"],
      color: "blue"
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Secure transactions and verified service providers through blockchain technology for complete trust.",
      benefits: ["Encrypted transactions", "Verified providers", "Transparent pricing", "Fraud protection"],
      color: "green"
    },
    {
      icon: MapPin,
      title: "Interactive Maps & AR/VR",
      description: "Explore destinations with immersive previews, real-time location tracking, and augmented reality.",
      benefits: ["AR previews", "VR tours", "Live tracking", "Offline maps"],
      color: "orange"
    },
    {
      icon: ShoppingCart,
      title: "Local Marketplace",
      description: "Discover authentic tribal handicrafts, book homestays, and support local communities directly.",
      benefits: ["Verified sellers", "Direct support", "Cultural authenticity", "Fair pricing"],
      color: "red"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive insights for tourism officials with AI-driven sentiment analysis and trend monitoring.",
      benefits: ["Real-time data", "Predictive analytics", "Sentiment tracking", "Impact measurement"],
      color: "indigo"
    }
  ];

  const additionalFeatures = [
    {
      icon: Users,
      title: "Verified Local Guides",
      description: "Connect with certified and reviewed local guides",
      color: "emerald"
    },
    {
      icon: Navigation,
      title: "Real-time Transport",
      description: "Live updates on buses, cabs, and local transport",
      color: "cyan"
    },
    {
      icon: Award,
      title: "Digital Certification",
      description: "Blockchain-verified certificates for service providers",
      color: "yellow"
    },
    {
      icon: Clock,
      title: "Smart Scheduling",
      description: "AI-optimized timing for attractions and activities",
      color: "pink"
    },
    {
      icon: Eye,
      title: "Cultural Experiences",
      description: "Immersive tribal heritage and traditional activities",
      color: "violet"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Optimized for smartphones with offline capabilities",
      color: "teal"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      green: "bg-green-100 text-green-600 border-green-200",
      orange: "bg-orange-100 text-orange-600 border-orange-200",
      red: "bg-red-100 text-red-600 border-red-200",
      indigo: "bg-indigo-100 text-indigo-600 border-indigo-200",
      emerald: "bg-emerald-100 text-emerald-600 border-emerald-200",
      cyan: "bg-cyan-100 text-cyan-600 border-cyan-200",
      yellow: "bg-yellow-100 text-yellow-600 border-yellow-200",
      pink: "bg-pink-100 text-pink-600 border-pink-200",
      violet: "bg-violet-100 text-violet-600 border-violet-200",
      teal: "bg-teal-100 text-teal-600 border-teal-200"
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-slate-100 text-slate-800 mb-4">
            🚀 Platform Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cutting-Edge Tourism Technology
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience Jharkhand like never before with our AI-powered platform that combines technology with authentic cultural experiences
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, idx) => (
            <Card key={idx} className="shadow-lg hover:shadow-xl transition-all duration-300 border-slate-200 group">
              <CardHeader>
                <div className={`w-14 h-14 rounded-lg ${getColorClasses(feature.color)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                
                <div className="space-y-2">
                  {feature.benefits.map((benefit, benefitIdx) => (
                    <div key={benefitIdx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full mt-4 group-hover:bg-slate-50">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Additional Platform Capabilities
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, idx) => (
              <Card key={idx} className="shadow-md hover:shadow-lg transition-shadow border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-lg ${getColorClasses(feature.color)} flex items-center justify-center flex-shrink-0`}>
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <Card className="shadow-xl border-slate-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-900">
              Built with Modern Technology
            </CardTitle>
            <p className="text-gray-600">
              Powered by cutting-edge technologies for optimal performance and security
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Brain className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Artificial Intelligence</h4>
                <p className="text-sm text-gray-600">Machine learning algorithms for personalization</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Blockchain</h4>
                <p className="text-sm text-gray-600">Secure transactions and verification</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">AR/VR Technology</h4>
                <p className="text-sm text-gray-600">Immersive preview experiences</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="h-8 w-8 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Analytics Engine</h4>
                <p className="text-sm text-gray-600">Real-time insights and reporting</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}