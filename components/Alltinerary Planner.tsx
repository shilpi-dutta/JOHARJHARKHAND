import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Brain, MapPin, Clock, Users, DollarSign, Star, Navigation } from "lucide-react";

export function AIItineraryPlanner() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showItinerary, setShowItinerary] = useState(false);

  const handleGenerateItinerary = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowItinerary(true);
    }, 3000);
  };

  const sampleItinerary = {
    days: [
      {
        day: 1,
        title: "Ranchi Heritage & Culture",
        locations: [
          { name: "Jagannath Temple", time: "9:00 AM", duration: "2h", type: "Cultural" },
          { name: "Ranchi Lake", time: "12:00 PM", duration: "1.5h", type: "Nature" },
          { name: "Tribal Museum", time: "3:00 PM", duration: "2h", type: "Cultural" },
          { name: "Local Handicraft Market", time: "6:00 PM", duration: "1.5h", type: "Shopping" }
        ]
      },
      {
        day: 2,
        title: "Waterfalls & Natural Beauty",
        locations: [
          { name: "Hundru Falls", time: "8:00 AM", duration: "3h", type: "Adventure" },
          { name: "Jonha Falls", time: "1:00 PM", duration: "2.5h", type: "Nature" },
          { name: "Rock Garden", time: "5:00 PM", duration: "1.5h", type: "Nature" }
        ]
      },
      {
        day: 3,
        title: "Tribal Villages & Ecotourism",
        locations: [
          { name: "Tribal Village Experience", time: "9:00 AM", duration: "4h", type: "Cultural" },
          { name: "Local Cuisine Workshop", time: "2:00 PM", duration: "2h", type: "Cultural" },
          { name: "Traditional Dance Performance", time: "7:00 PM", duration: "2h", type: "Entertainment" }
        ]
      }
    ]
  };

  return (
    <section id="itinerary" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-purple-100 text-purple-800 mb-4">
            🤖 AI-Powered Planning
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Personalized Itinerary Planner
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Let our AI create the perfect journey based on your preferences, budget, and interests
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Planning Form */}
          <Card className="shadow-lg border-orange-100">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-6 w-6 text-purple-600" />
                <span>Trip Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Trip Duration</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 Days</SelectItem>
                      <SelectItem value="3-4">3-4 Days</SelectItem>
                      <SelectItem value="5-7">5-7 Days</SelectItem>
                      <SelectItem value="7+">More than 7 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget (₹5,000-10,000)</SelectItem>
                      <SelectItem value="mid">Mid-range (₹10,000-25,000)</SelectItem>
                      <SelectItem value="premium">Premium (₹25,000+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <Input type="number" placeholder="2" min="1" max="20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accommodation">Accommodation Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="homestay">Tribal Homestays</SelectItem>
                      <SelectItem value="hotel">Hotels</SelectItem>
                      <SelectItem value="resort">Eco-Resorts</SelectItem>
                      <SelectItem value="camping">Camping</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interests">Interests & Preferences</Label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {["Culture", "Adventure", "Nature", "Photography", "Tribal Heritage", "Waterfalls", "Spiritual"].map((interest) => (
                    <Badge key={interest} variant="outline" className="cursor-pointer hover:bg-orange-50">
                      {interest}
                    </Badge>
                  ))}
                </div>
                <Textarea 
                  placeholder="Tell us more about your preferences, dietary restrictions, or special requirements..."
                  className="min-h-[100px]"
                />
              </div>

              <Button 
                onClick={handleGenerateItinerary}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating Your Perfect Trip...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Generate AI Itinerary
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Itinerary */}
          <div className="space-y-6">
            {showItinerary ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Your Personalized Itinerary</h3>
                  <Badge className="bg-green-100 text-green-800">
                    <Star className="h-3 w-3 mr-1" />
                    AI Optimized
                  </Badge>
                </div>

                {sampleItinerary.days.map((day) => (
                  <Card key={day.day} className="shadow-md">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-orange-600">
                        Day {day.day}: {day.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {day.locations.map((location, idx) => (
                        <div key={idx} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                              {location.type === "Cultural" && <span className="text-orange-600">🏛️</span>}
                              {location.type === "Nature" && <span className="text-green-600">🌿</span>}
                              {location.type === "Adventure" && <span className="text-blue-600">⛰️</span>}
                              {location.type === "Shopping" && <span className="text-purple-600">🛍️</span>}
                              {location.type === "Entertainment" && <span className="text-red-600">🎭</span>}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-gray-900">{location.name}</h4>
                              <Badge variant="outline" className="text-xs">
                                {location.type}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {location.time}
                              </span>
                              <span>{location.duration}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Navigation className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    Save Itinerary
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Share with Friends
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Book Now
                  </Button>
                </div>
              </div>
            ) : (
              <Card className="shadow-md bg-gradient-to-br from-purple-50 to-pink-50 border-dashed border-2 border-purple-200">
                <CardContent className="py-12 text-center">
                  <Brain className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Ready to Create Your Perfect Trip?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Fill in your preferences and let our AI create a personalized itinerary just for you
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      500+ Destinations
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      Expert Guides
                    </span>
                    <span className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Best Prices
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}