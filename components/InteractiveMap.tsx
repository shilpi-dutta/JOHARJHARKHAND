import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { MapPin, Navigation, Eye, Camera, Clock, Star, Users } from "lucide-react";

export function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const locations = [
    {
      id: 1,
      name: "Hundru Falls",
      type: "Waterfall",
      coordinates: { x: 45, y: 60 },
      rating: 4.8,
      visitors: "2.5k+",
      description: "Spectacular waterfall dropping from 98m height",
      arAvailable: true,
      vrAvailable: true
    },
    {
      id: 2,
      name: "Jagannath Temple",
      type: "Cultural",
      coordinates: { x: 30, y: 40 },
      rating: 4.6,
      visitors: "5k+",
      description: "Ancient temple with rich spiritual heritage",
      arAvailable: true,
      vrAvailable: false
    },
    {
      id: 3,
      name: "Birsa Zoological Park",
      type: "Nature",
      coordinates: { x: 65, y: 35 },
      rating: 4.4,
      visitors: "3k+",
      description: "Home to diverse wildlife and conservation",
      arAvailable: false,
      vrAvailable: true
    },
    {
      id: 4,
      name: "Tribal Heritage Museum",
      type: "Cultural",
      coordinates: { x: 25, y: 70 },
      rating: 4.7,
      visitors: "1.8k+",
      description: "Rich collection of tribal art and artifacts",
      arAvailable: true,
      vrAvailable: true
    },
    {
      id: 5,
      name: "Betla National Park",
      type: "Wildlife",
      coordinates: { x: 75, y: 80 },
      rating: 4.9,
      visitors: "4.2k+",
      description: "Famous for tigers, elephants and diverse flora",
      arAvailable: true,
      vrAvailable: true
    }
  ];

  const getLocationColor = (type) => {
    switch (type) {
      case "Waterfall": return "bg-blue-500";
      case "Cultural": return "bg-orange-500";
      case "Nature": return "bg-green-500";
      case "Wildlife": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-blue-100 text-blue-800 mb-4">
            🗺️ Interactive Experience
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore with AR/VR Previews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover Jharkhand's attractions with interactive maps, augmented reality previews, and virtual tours
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl border-blue-100">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <MapPin className="h-6 w-6 text-blue-600" />
                    <span>Jharkhand Tourism Map</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Navigation className="h-4 w-4 mr-1" />
                      Get Directions
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gradient-to-br from-green-100 to-blue-100 rounded-lg h-[500px] overflow-hidden">
                  {/* Map Background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-gradient-to-br from-green-200 via-yellow-100 to-brown-200"></div>
                  </div>

                  {/* Location Markers */}
                  {locations.map((location) => (
                    <div
                      key={location.id}
                      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                      style={{ 
                        left: `${location.coordinates.x}%`, 
                        top: `${location.coordinates.y}%` 
                      }}
                      onClick={() => setSelectedLocation(location)}
                    >
                      <div className={`w-4 h-4 ${getLocationColor(location.type)} rounded-full border-2 border-white shadow-lg animate-pulse`}></div>
                      <div className={`w-8 h-8 ${getLocationColor(location.type)} rounded-full border-4 border-white shadow-lg opacity-30 absolute -top-2 -left-2`}></div>
                      
                      {/* Location Label */}
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
                        <div className="bg-white px-2 py-1 rounded-md shadow-md text-xs font-semibold whitespace-nowrap">
                          {location.name}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                    <h4 className="text-sm font-semibold mb-2">Legend</h4>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-xs">Waterfalls</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-xs">Cultural Sites</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-xs">Nature Parks</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span className="text-xs">Wildlife</span>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Info */}
                  <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg">
                    <div className="text-xs text-gray-600 mb-1">Live Updates</div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs font-semibold">All sites accessible</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Weather: Sunny, 28°C</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Details */}
          <div className="space-y-6">
            {selectedLocation ? (
              <Card className="shadow-lg border-blue-100">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{selectedLocation.name}</span>
                    <Badge className={`${getLocationColor(selectedLocation.type)} text-white`}>
                      {selectedLocation.type}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{selectedLocation.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{selectedLocation.rating}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span>{selectedLocation.visitors} visitors</span>
                    </span>
                  </div>

                  <Tabs defaultValue="preview" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                      <TabsTrigger value="info">Details</TabsTrigger>
                    </TabsList>
                    <TabsContent value="preview" className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {selectedLocation.arAvailable && (
                          <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
                            <Eye className="h-6 w-6 text-blue-600 mb-1" />
                            <span className="text-xs">AR Preview</span>
                          </Button>
                        )}
                        {selectedLocation.vrAvailable && (
                          <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
                            <Camera className="h-6 w-6 text-purple-600 mb-1" />
                            <span className="text-xs">VR Tour</span>
                          </Button>
                        )}
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <Navigation className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                    </TabsContent>
                    <TabsContent value="info" className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Best time to visit:</span>
                          <span>Oct - Mar</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Entry fee:</span>
                          <span>₹50 per person</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Duration:</span>
                          <span>2-3 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Accessibility:</span>
                          <span className="text-green-600">Good</span>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-lg border-dashed border-2 border-blue-200 bg-blue-50">
                <CardContent className="py-12 text-center">
                  <MapPin className="h-16 w-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Select a Location
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Click on any marker on the map to view details, AR/VR previews, and directions
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Check Real-time Status
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Find Nearby Guides
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Navigation className="h-4 w-4 mr-2" />
                  Plan Route
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}