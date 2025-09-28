import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, MapPin, DollarSign, Star, Download, Filter, Calendar } from "lucide-react";

export function Analytics() {
  const visitorData = [
    { month: 'Jan', visitors: 4500, revenue: 2250000 },
    { month: 'Feb', visitors: 5200, revenue: 2600000 },
    { month: 'Mar', visitors: 6800, revenue: 3400000 },
    { month: 'Apr', visitors: 7200, revenue: 3600000 },
    { month: 'May', visitors: 8500, revenue: 4250000 },
    { month: 'Jun', visitors: 9200, revenue: 4600000 },
  ];

  const destinationData = [
    { name: 'Hundru Falls', visitors: 12500, rating: 4.8 },
    { name: 'Jagannath Temple', visitors: 15200, rating: 4.6 },
    { name: 'Ranchi Lake', visitors: 8900, rating: 4.4 },
    { name: 'Tribal Museum', visitors: 6200, rating: 4.7 },
    { name: 'Betla National Park', visitors: 11800, rating: 4.9 },
  ];

  const demographicData = [
    { name: 'Domestic', value: 75, color: '#0ea5e9' },
    { name: 'International', value: 15, color: '#f59e0b' },
    { name: 'Local', value: 10, color: '#10b981' },
  ];

  const sentimentData = [
    { category: 'Attractions', positive: 85, neutral: 12, negative: 3 },
    { category: 'Accommodation', positive: 78, neutral: 18, negative: 4 },
    { category: 'Transport', positive: 72, neutral: 20, negative: 8 },
    { category: 'Food', positive: 88, neutral: 10, negative: 2 },
    { category: 'Guides', positive: 82, neutral: 15, negative: 3 },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-slate-100 text-slate-800 mb-4">
            📊 AI-Powered Analytics
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tourism Analytics Dashboard
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-time insights and AI-driven analysis for tourism officials to monitor trends and impact
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-slate-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Visitors</p>
                  <p className="text-2xl font-bold text-gray-900">52,400</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">+12.5%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-slate-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Revenue Generated</p>
                  <p className="text-2xl font-bold text-gray-900">₹2.1Cr</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">+18.2%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-slate-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Popular Destinations</p>
                  <p className="text-2xl font-bold text-gray-900">125</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-blue-600">Active sites</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-slate-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg. Rating</p>
                  <p className="text-2xl font-bold text-gray-900">4.7</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-yellow-600">Excellent</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <TabsList className="grid grid-cols-4 w-full md:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="destinations">Destinations</TabsTrigger>
              <TabsTrigger value="demographics">Demographics</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
            </TabsList>
            
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Date Range
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Visitor Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={visitorData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="visitors" stroke="#0ea5e9" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Revenue Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={visitorData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`₹${(value / 100000).toFixed(1)}L`, 'Revenue']} />
                      <Bar dataKey="revenue" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Real-time Alerts & Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="flex-1">
                      <p className="font-medium text-green-800">High visitor activity at Hundru Falls</p>
                      <p className="text-sm text-green-600">Recommend additional guide deployment - 2 mins ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    <div className="flex-1">
                      <p className="font-medium text-yellow-800">Weather alert for Ranchi region</p>
                      <p className="text-sm text-yellow-600">Light rain expected - Update visitor advisories - 15 mins ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="flex-1">
                      <p className="font-medium text-blue-800">New 5-star review received</p>
                      <p className="text-sm text-blue-600">Tribal Heritage Museum - "Amazing cultural experience!" - 1 hour ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Destinations Tab */}
          <TabsContent value="destinations" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Top Performing Destinations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {destinationData.map((dest, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{dest.name}</h4>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{dest.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{dest.visitors.toLocaleString()} visitors this month</span>
                          <Badge variant="outline">
                            #{idx + 1}
                          </Badge>
                        </div>
                        <Progress value={(dest.visitors / 15200) * 100} className="mt-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Demographics Tab */}
          <TabsContent value="demographics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Visitor Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={demographicData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {demographicData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Age Group Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">18-25 years</span>
                      <span className="text-sm font-medium">32%</span>
                    </div>
                    <Progress value={32} />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">26-35 years</span>
                      <span className="text-sm font-medium">28%</span>
                    </div>
                    <Progress value={28} />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">36-45 years</span>
                      <span className="text-sm font-medium">22%</span>
                    </div>
                    <Progress value={22} />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">46+ years</span>
                      <span className="text-sm font-medium">18%</span>
                    </div>
                    <Progress value={18} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Sentiment Tab */}
          <TabsContent value="sentiment" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>AI Sentiment Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {sentimentData.map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-gray-900">{item.category}</h4>
                        <span className="text-sm text-gray-600">
                          {item.positive + item.neutral + item.negative}% analyzed
                        </span>
                      </div>
                      <div className="flex rounded-lg overflow-hidden">
                        <div 
                          className="bg-green-500 h-8 flex items-center justify-center text-white text-sm"
                          style={{ width: `${item.positive}%` }}
                        >
                          {item.positive}% Positive
                        </div>
                        <div 
                          className="bg-yellow-500 h-8 flex items-center justify-center text-white text-sm"
                          style={{ width: `${item.neutral}%` }}
                        >
                          {item.neutral}%
                        </div>
                        <div 
                          className="bg-red-500 h-8 flex items-center justify-center text-white text-sm"
                          style={{ width: `${item.negative}%` }}
                        >
                          {item.negative}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">AI Insights & Recommendations</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Food experiences receiving highest satisfaction scores (88% positive)</li>
                    <li>• Transport services need improvement - implement better scheduling</li>
                    <li>• Hundru Falls getting excellent reviews for guide quality</li>
                    <li>• Recommend promoting tribal food experiences more actively</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}