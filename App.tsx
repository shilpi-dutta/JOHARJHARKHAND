import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { Features } from "./components/Features";
import { AIItineraryPlanner } from "./components/AIItineraryPlanner";
import { InteractiveMap } from "./components/InteractiveMap";
import { Marketplace } from "./components/Marketplace";
import { Analytics } from "./components/Analytics";
import { ChatBot } from "./components/ChatBot";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <Features />
        <AIItineraryPlanner />
        <InteractiveMap />
        <Marketplace />
        <Analytics />
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">जे</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Johar Jharkhand</h3>
                  <p className="text-sm text-gray-400">Discover. Experience. Explore.</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Your gateway to authentic Jharkhand experiences with AI-powered personalization and blockchain security.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Destinations</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Cultural Sites</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Waterfalls</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Wildlife</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Tribal Heritage</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-orange-400 transition-colors">AI Trip Planning</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Verified Guides</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Homestays</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Local Marketplace</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Transport Booking</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Safety Guidelines</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-400">
                © 2025 Johar Jharkhand. All rights reserved. | Built with ❤️ for Jharkhand Tourism
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <span className="text-sm text-gray-400">Follow us:</span>
                <div className="flex space-x-3">
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span className="text-xs">f</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span className="text-xs">t</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span className="text-xs">in</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span className="text-xs">ig</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Floating Chatbot */}
      <ChatBot />
    </div>
  );
}