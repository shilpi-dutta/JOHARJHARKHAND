import { Button } from "./ui/button";
import { Menu, Globe, User, Bell } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Badge } from "./ui/badge";

export function Header() {
  return (
    <header className="bg-white border-b border-orange-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">जे</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Johar Jharkhand</h1>
              <p className="text-xs text-orange-600">Discover. Experience. Explore.</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#explore" className="text-gray-700 hover:text-orange-600 transition-colors">Explore</a>
            <a href="#itinerary" className="text-gray-700 hover:text-orange-600 transition-colors">AI Planner</a>
            <a href="#marketplace" className="text-gray-700 hover:text-orange-600 transition-colors">Marketplace</a>
            <a href="#guides" className="text-gray-700 hover:text-orange-600 transition-colors">Verified Guides</a>
            <a href="#transport" className="text-gray-700 hover:text-orange-600 transition-colors">Transport</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Globe className="h-4 w-4 mr-1" />
              हिंदी
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="hidden md:flex">
              <User className="h-4 w-4 mr-1" />
              Sign In
            </Button>
            
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  <a href="#explore" className="text-gray-700 hover:text-orange-600 transition-colors">Explore</a>
                  <a href="#itinerary" className="text-gray-700 hover:text-orange-600 transition-colors">AI Planner</a>
                  <a href="#marketplace" className="text-gray-700 hover:text-orange-600 transition-colors">Marketplace</a>
                  <a href="#guides" className="text-gray-700 hover:text-orange-600 transition-colors">Verified Guides</a>
                  <a href="#transport" className="text-gray-700 hover:text-orange-600 transition-colors">Transport</a>
                  <Button className="mt-4">Sign In</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}