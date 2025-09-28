import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Star, ShoppingCart, Heart, Filter, Search, Shield, MapPin, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("handicrafts");

  const handicrafts = [
    {
      id: 1,
      name: "Handwoven Tribal Basket",
      seller: "Santhal Artisan Collective",
      price: 1250,
      originalPrice: 1500,
      rating: 4.8,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1717913491408-d316a523efc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBoYW5kaWNyYWZ0cyUyMGluZGlhJTIwbWFya2V0cGxhY2V8ZW58MXx8fHwxNzU5MDY5Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      verified: true,
      location: "Dumka",
      description: "Authentic bamboo basket made by traditional Santhal weavers"
    },
    {
      id: 2,
      name: "Dokra Metal Art",
      seller: "Jharkhand Heritage Arts",
      price: 2800,
      originalPrice: 3200,
      rating: 4.9,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1678182997782-dc3dfd4c850c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBjdWx0dXJlJTIwamhhcmtoYW5kJTIwaW5kaWF8ZW58MXx8fHwxNzU5MDY5Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      verified: true,
      location: "Ranchi",
      description: "Traditional lost-wax casting metal artwork"
    },
    {
      id: 3,
      name: "Tribal Jewelry Set",
      seller: "Munda Craft Circle",
      price: 3500,
      originalPrice: 4000,
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1717913491408-d316a523efc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBoYW5kaWNyYWZ0cyUyMGluZGlhJTIwbWFya2V0cGxhY2V8ZW58MXx8fHwxNzU5MDY5Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      verified: true,
      location: "Gumla",
      description: "Handcrafted silver-plated tribal jewelry with traditional motifs"
    }
  ];

  const homestays = [
    {
      id: 1,
      name: "Tribal Heritage Homestay",
      host: "Birsa Munda Family",
      price: 2500,
      rating: 4.9,
      reviews: 87,
      image: "https://images.unsplash.com/photo-1733779736912-34175bdde948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyaWJhbCUyMHZpbGxhZ2V8ZW58MXx8fHwxNzU5MDY5ODAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      verified: true,
      location: "Khunti",
      amenities: ["Traditional Meals", "Cultural Programs", "Nature Walks"]
    },
    {
      id: 2,
      name: "Eco Village Stay",
      host: "Oraon Community",
      price: 1800,
      rating: 4.6,
      reviews: 142,
      image: "https://images.unsplash.com/photo-1733779736912-34175bdde948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyaWJhbCUyMHZpbGxhZ2V8ZW58MXx8fHwxNzU5MDY5ODAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      verified: true,
      location: "Lohardaga",
      amenities: ["Organic Food", "Pottery Workshop", "Farming Experience"]
    }
  ];

  const events = [
    {
      id: 1,
      name: "Sarhul Festival Celebration",
      organizer: "Jharkhand Tourism Board",
      price: 500,
      date: "March 15, 2025",
      time: "6:00 PM",
      location: "Ranchi",
      image: "https://images.unsplash.com/photo-1678182997782-dc3dfd4c850c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBjdWx0dXJlJTIwamhhcmtoYW5kJTIwaW5kaWF8ZW58MXx8fHwxNzU5MDY5Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Traditional spring festival with dance, music and cultural performances"
    },
    {
      id: 2,
      name: "Tribal Art Workshop",
      organizer: "Cultural Heritage Society",
      price: 1200,
      date: "October 22, 2025",
      time: "10:00 AM",
      location: "Dumka",
      image: "https://images.unsplash.com/photo-1717913491408-d316a523efc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBoYW5kaWNyYWZ0cyUyMGluZGlhJTIwbWFya2V0cGxhY2V8ZW58MXx8fHwxNzU5MDY5Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Learn traditional Dokra art and Sohrai painting techniques"
    }
  ];

  return (
    <section id="marketplace" className="py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-green-100 text-green-800 mb-4">
            🛍️ Blockchain-Secured Marketplace
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Local Marketplace
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Support local artisans and communities with secure, blockchain-verified transactions
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card className="shadow-lg border-green-100">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    placeholder="Search for handicrafts, homestays, events..."
                    className="pl-10"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="ranchi">Ranchi</SelectItem>
                    <SelectItem value="dumka">Dumka</SelectItem>
                    <SelectItem value="khunti">Khunti</SelectItem>
                    <SelectItem value="gumla">Gumla</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="handicrafts">Handicrafts</TabsTrigger>
            <TabsTrigger value="homestays">Homestays</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="tours">Eco-Tours</TabsTrigger>
          </TabsList>

          {/* Handicrafts */}
          <TabsContent value="handicrafts">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {handicrafts.map((item) => (
                <Card key={item.id} className="shadow-lg hover:shadow-xl transition-shadow border-green-100">
                  <div className="relative">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {item.verified && (
                      <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 line-clamp-1">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.seller}</p>
                      </div>
                      
                      <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{item.rating}</span>
                          <span className="text-sm text-gray-600">({item.reviews})</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <MapPin className="h-3 w-3" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="space-x-2">
                          <span className="font-bold text-lg text-gray-900">₹{item.price}</span>
                          <span className="text-sm text-gray-500 line-through">₹{item.originalPrice}</span>
                        </div>
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                        </Badge>
                      </div>
                      
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Homestays */}
          <TabsContent value="homestays">
            <div className="grid md:grid-cols-2 gap-6">
              {homestays.map((stay) => (
                <Card key={stay.id} className="shadow-lg hover:shadow-xl transition-shadow border-green-100">
                  <div className="relative">
                    <ImageWithFallback
                      src={stay.image}
                      alt={stay.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {stay.verified && (
                      <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified Host
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{stay.name}</h3>
                        <p className="text-gray-600">Hosted by {stay.host}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{stay.rating}</span>
                          <span className="text-gray-600">({stay.reviews} reviews)</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{stay.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {stay.amenities.map((amenity, idx) => (
                          <Badge key={idx} variant="outline" className="text-green-600 border-green-200">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">₹{stay.price}</span>
                          <span className="text-gray-600"> / night</span>
                        </div>
                        <Button className="bg-green-600 hover:bg-green-700">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events */}
          <TabsContent value="events">
            <div className="grid md:grid-cols-2 gap-6">
              {events.map((event) => (
                <Card key={event.id} className="shadow-lg hover:shadow-xl transition-shadow border-green-100">
                  <div className="relative">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-3 left-3 bg-blue-600 text-white">
                      <Calendar className="h-3 w-3 mr-1" />
                      Upcoming
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{event.name}</h3>
                        <p className="text-gray-600">Organized by {event.organizer}</p>
                      </div>
                      
                      <p className="text-gray-600">{event.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Date:</span>
                          <p className="font-medium">{event.date}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Time:</span>
                          <p className="font-medium">{event.time}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                        <div>
                          <span className="text-xl font-bold text-gray-900">₹{event.price}</span>
                          <span className="text-gray-600"> / person</span>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Register Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Eco-Tours */}
          <TabsContent value="tours">
            <div className="text-center py-20">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Eco-Tours Coming Soon
              </h3>
              <p className="text-gray-600 mb-6">
                Sustainable wildlife tours and nature expeditions are being curated by our team
              </p>
              <Button variant="outline">
                Notify Me When Available
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}