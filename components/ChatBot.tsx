import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { MessageCircle, Send, Bot, User, Globe, Mic, X, Volume2, VolumeX, MicOff } from "lucide-react";

// Extend window type for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content: "Namaste! 🙏 I'm Johar, your AI travel assistant for Jharkhand. How can I help you explore our beautiful state today?",
      timestamp: new Date(),
      language: "english"
    },
    {
      id: 2,
      type: "bot",
      content: "मैं हिंदी, संताली, मुंडारी और अंग्रेजी में बात कर सकता हूं। / I can communicate in Hindi, Santhali, Mundari, and English.",
      timestamp: new Date(),
      language: "multilingual"
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);

  const predefinedQuestions = {
    english: [
      { text: "Best waterfalls to visit", category: "attractions" },
      { text: "Tribal cultural experiences", category: "culture" },
      { text: "Budget-friendly itinerary", category: "planning" },
      { text: "Weather and best time to visit", category: "info" },
      { text: "Local food recommendations", category: "food" },
      { text: "Transportation options", category: "transport" }
    ],
    hindi: [
      { text: "सबसे अच्छे झरने", category: "attractions" },
      { text: "आदिवासी सांस्कृतिक अनुभव", category: "culture" },
      { text: "बजट-अनुकूल यात्रा योजना", category: "planning" },
      { text: "मौसम और यात्रा का समय", category: "info" },
      { text: "स्थानीय भोजन सुझाव", category: "food" },
      { text: "परिवहन विकल्प", category: "transport" }
    ],
    santhali: [
      { text: "ᱵᱮᱞᱮ ᱡᱷᱟᱨᱱᱟ ᱠᱚ", category: "attractions" },
      { text: "ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱞᱟᱠᱪᱟᱨ", category: "culture" },
      { text: "ᱠᱚᱢ ᱠᱷᱚᱨᱚᱪ ᱛᱮ ᱫᱟᱬᱟ", category: "planning" },
      { text: "ᱦᱚᱭ ᱫᱟᱜ ᱟᱨ ᱚᱠᱛᱚ", category: "info" },
      { text: "ᱡᱚᱡᱚᱢ ᱵᱟᱰᱟᱭ", category: "food" },
      { text: "ᱪᱟᱞᱟᱜ ᱞᱟᱹᱜᱤᱫ", category: "transport" }
    ],
    mundari: [
      { text: "ᱵᱟᱹᱲᱛᱤ ᱡᱷᱟᱨᱱᱟ ᱠᱚ", category: "attractions" },
      { text: "ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱞᱟᱹᱭ ᱞᱟᱠᱪᱟᱨ", category: "culture" },
      { text: "ᱠᱚᱢ ᱴᱟᱠᱟ ᱛᱮ ᱫᱟᱬᱟ", category: "planning" },
      { text: "ᱦᱚᱭ ᱫᱟᱜ ᱟᱨ ᱚᱠᱛᱚ", category: "info" },
      { text: "ᱡᱚᱡᱚᱢ ᱞᱟᱹᱜᱤᱫ", category: "food" },
      { text: "ᱥᱮᱱᱚᱜ ᱞᱟᱹᱜᱤᱫ", category: "transport" }
    ]
  };

  // Language settings for speech synthesis
  const languageSettings = {
    english: { code: 'en-IN', voice: 'en-IN' },
    hindi: { code: 'hi-IN', voice: 'hi-IN' },
    santhali: { code: 'hi-IN', voice: 'hi-IN' }, // Fallback to Hindi for Santhali
        const SpeechRecognitionClass = (window.SpeechRecognition || window.webkitSpeechRecognition) as typeof SpeechRecognition;
        recognitionRef.current = new SpeechRecognitionClass();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = (languageSettings as any)[selectedLanguage].code;
    if (typeof window !== 'undefined') {
      // Speech Recognition
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = languageSettings[selectedLanguage].code;

        recognitionRef.current.onstart = () => {
          setIsListening(true);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setCurrentMessage(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };
      }

      // Speech Synthesis
      if ('speechSynthesis' in window) {
        synthesisRef.current = window.speechSynthesis;
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.warn('Error stopping speech recognition:', error);
        }
      }
      if (synthesisRef.current) {
        try {
          synthesisRef.current.cancel();
          setIsSpeaking(false);
        } catch (error) {
          console.warn('Error canceling speech synthesis:', error);
          setIsSpeaking(false);
        }
      }
    };
  }, [selectedLanguage]);

  // Update recognition language when language changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = languageSettings[selectedLanguage].code;
    }
    
    // Cancel any ongoing speech when language changes
    if (synthesisRef.current && isSpeaking) {
      try {
        synthesisRef.current.cancel();
        setIsSpeaking(false);
      } catch (error) {
        console.warn('Error canceling speech on language change:', error);
        setIsSpeaking(false);
      }
    }
  }, [selectedLanguage, isSpeaking]);

  // Cleanup effect when chat is closed
  useEffect(() => {
    if (!isOpen && synthesisRef.current && isSpeaking) {
      try {
        synthesisRef.current.cancel();
        setIsSpeaking(false);
      } catch (error) {
        console.warn('Error canceling speech on close:', error);
        setIsSpeaking(false);
      }
    }
  }, [isOpen, isSpeaking]);

  // Speech synthesis function
  const speakText = (text, language = selectedLanguage) => {
    if (!speechEnabled || !synthesisRef.current) return;

    // Cancel any ongoing speech and reset state
    try {
      synthesisRef.current.cancel();
      setIsSpeaking(false);
      
      // Small delay to ensure cancellation is processed
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = languageSettings[language].code;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 0.8;

        utterance.onstart = () => {
          setIsSpeaking(true);
        };

        utterance.onend = () => {
          setIsSpeaking(false);
        };

        utterance.onerror = (event) => {
          // Handle different types of speech synthesis errors
          if (event.error === 'interrupted') {
            // Silently handle interruption - this is normal behavior
            console.log('Speech interrupted - this is normal');
          } else if (event.error === 'canceled') {
            // Handle cancellation
            console.log('Speech canceled');
          } else {
            // Log other errors but don't show to user
            console.warn('Speech synthesis error:', event.error);
          }
          setIsSpeaking(false);
        };

        // Try to find a voice that matches the language
        const voices = synthesisRef.current.getVoices();
        const voice = voices.find(v => v.lang.startsWith(languageSettings[language].code.split('-')[0]));
        if (voice) {
          utterance.voice = voice;
        }

        // Only speak if synthesis is still available and enabled
        if (synthesisRef.current && speechEnabled) {
          synthesisRef.current.speak(utterance);
        }
      }, 100);
    } catch (error) {
      console.warn('Error in speech synthesis:', error);
      setIsSpeaking(false);
    }
  };

  // Start/stop voice recognition
  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  // Toggle speech on/off
  const toggleSpeech = () => {
    setSpeechEnabled(!speechEnabled);
    if (speechEnabled && synthesisRef.current) {
      try {
        synthesisRef.current.cancel();
        setIsSpeaking(false);
      } catch (error) {
        console.warn('Error canceling speech:', error);
        setIsSpeaking(false);
      }
    }
  };

  const generateBotResponse = (userMessage, language = "english") => {
    const lowerMessage = userMessage.toLowerCase();
    
    const responses = {
      english: {
        waterfalls: "🏞️ Jharkhand has amazing waterfalls! I recommend:\\n\\n1. **Hundru Falls** - 98m high, perfect for adventure seekers\\n2. **Jonha Falls** - Beautiful swimming spot\\n3. **Dassam Falls** - Great for photography\\n4. **Hirni Falls** - Less crowded, perfect for peace\\n\\nWould you like detailed directions to any of these? I can also check real-time accessibility status!",
        culture: "🎭 Experience authentic tribal culture:\\n\\n✨ **Must-do cultural activities:**\\n• Visit Tribal Heritage Museum in Ranchi\\n• Attend Sarhul Festival (March)\\n• Stay in tribal homestays\\n• Learn Dokra metal art\\n• Experience traditional Sohrai painting\\n\\n🏡 I can book verified homestays where you can live with tribal families and learn their traditions. Interested?",
        budget: "💰 Budget-friendly options for you:\\n\\n**3-day budget itinerary (₹8,000-12,000):**\\n• Stay: Tribal homestays (₹1,500/night)\\n• Food: Local dhabas (₹300/day)\\n• Transport: Shared cabs/buses\\n• Activities: Free temple visits, nature walks\\n\\n**Money-saving tips:**\\n• Travel in groups\\n• Book through our platform for verified rates\\n• Choose off-season months (July-Sep)\\n\\nShall I create a detailed budget itinerary for you?",
        weather: "🌤️ **Best time to visit Jharkhand:**\\n\\n**October to March** - Perfect weather! 🌟\\n• Temperature: 15-28°C\\n• Clear skies, ideal for sightseeing\\n• All waterfalls accessible\\n\\n**April to June** - Hot but manageable\\n• Temperature: 25-40°C\\n• Good for hill stations\\n\\n**July to September** - Monsoon season\\n• Heavy rainfall, lush greenery\\n• Some roads may be blocked\\n\\nCurrent weather: Sunny, 28°C 🌞\\nWhen are you planning to visit?",
        food: "🍽️ **Must-try Jharkhand cuisine:**\\n\\n**Traditional dishes:**\\n• Dhuska with Ghugni (crispy rice pancake)\\n• Thekua (sweet snack)\\n• Bamboo shoot curry\\n• Pitha (rice cake)\\n• Handia (traditional rice beer)\\n\\n**Where to eat:**\\n• Local tribal households\\n• Ranchi's heritage restaurants\\n• Street food at Albert Ekka Chowk\\n\\n🏠 I can book authentic cooking sessions with tribal families. Want to learn traditional recipes?",
        transport: "🚗 **Transportation in Jharkhand:**\\n\\n**Getting here:**\\n• ✈️ Ranchi Airport (connected to major cities)\\n• 🚂 Ranchi Railway Station (well connected)\\n• 🚌 State buses from neighboring states\\n\\n**Local transport:**\\n• App-based cabs (Ola/Uber available)\\n• Auto-rickshaws\\n• Shared jeeps for hill areas\\n• Government buses\\n\\n📍 **Real-time transport updates:**\\nAll major routes currently accessible\\n\\nWhere are you traveling from? I can suggest the best route!",
        default: `🤖 I understand you're asking about "${userMessage}". Let me help you with that!\\n\\nI can assist you with:\\n• Tourist attractions and itineraries\\n• Cultural experiences and festivals\\n• Accommodation booking\\n• Transportation guidance\\n• Local food recommendations\\n• Weather updates\\n• Budget planning\\n\\nCould you be more specific about what you'd like to know? You can also choose from the quick questions below! 😊`
      },
      hindi: {
        waterfalls: "🏞️ झारखंड में अद्भुत झरने हैं! मैं सुझाता हूं:\\n\\n1. **हुंडरू फॉल्स** - 98 मीटर ऊंचा, रोमांच प्रेमियों के लिए बिल्कुल सही\\n2. **जोन्हा फॉल्स** - खूबसूरत स्विमिंग स्पॉट\\n3. **दसम फॉल्स** - फोटोग्राफी के लिए बेहतरीन\\n4. **हिरनी फॉल्स** - कम भीड़, शांति के लिए परफेक्ट\\n\\nक्या आपको इनमें से किसी का विस्तृत रास्ता चाहिए? मैं रियल-टाइम पहुंच की स्थिति भी चेक कर सकता हूं!",
        culture: "🎭 प्रामाणिक आदिवासी संस्कृति का अनुभव करें:\\n\\n✨ **अवश्य करने योग्य सांस्कृतिक गतिविधियां:**\\n• रांची में आदिवासी विरासत संग्रहालय जाएं\\n• सरहुल त्योहार में भाग लें (मार्च)\\n• आदिवासी होमस्टे में रहें\\n• डोकरा धातु कला सीखें\\n• पारंपरिक सोहराई चित्रकला का अनुभव करें\\n\\n🏡 मैं सत्यापित होमस्टे बुक कर सकता हूं जहां आप आदिवासी परिवारों के साथ रह सकते हैं और उनकी परंपराएं सीख सकते हैं। रुचि है?",
        budget: "💰 आपके लिए बजट-अनुकूल विकल्प:\\n\\n**3-दिन का बजट यात्रा कार्यक्रम (₹8,000-12,000):**\\n• रहना: आदिवासी होमस्टे (₹1,500/रात)\\n• खाना: स्थानीय ढाबे (₹300/दिन)\\n• परिवहन: साझा कैब/बसें\\n• गतिविधियां: मुफ्त मंदिर दर्शन, प्रकृति सैर\\n\\n**पैसे बचाने के तरीके:**\\n• समूह में यात्रा करें\\n• हमारे प्लेटफॉर्म से सत्यापित दरों पर बुक करें\\n• ऑफ-सीजन महीने चुनें (जुलाई-सितंबर)\\n\\nक्या मैं आपके लिए विस्तृत बजट यात्रा कार्यक्रम बनाऊं?",
        weather: "🌤️ **झारखंड जाने का सबसे अच्छा समय:**\\n\\n**अक्टूबर से मार्च** - बेहतरीन मौसम! 🌟\\n• तापमान: 15-28°C\\n• साफ आसमान, दर्शनीय स्थलों के लिए आदर्श\\n• सभी झरने पहुंच योग्य\\n\\n**अप्रैल से जून** - गर्म लेकिन सहनीय\\n• तापमान: 25-40°C\\n• पहाड़ी स्थानों के लिए अच्छा\\n\\n**जुलाई से सितंबर** - मानसून का मौसम\\n• भारी बारिश, हरी-भरी प्रकृति\\n• कुछ रास्ते बंद हो सकते हैं\\n\\nवर्तमान मौसम: धूप, 28°C 🌞\\nआप कब जाने की योजना बना रहे हैं?",
        food: "🍽️ **झारखंड का अवश्य चखने योग्य भोजन:**\\n\\n**पारंपरिक व्यंजन:**\\n• घुगनी के साथ धुस्का (कुरकुरा चावल पैनकेक)\\n• ठेकुआ (मिठाई)\\n• बांस के अंकुर की सब्जी\\n• पिठा (चावल का केक)\\n• हांडिया (पारंपरिक चावल की बीयर)\\n\\n**कहां खाएं:**\\n• स्थानीय आदिवासी घर\\n• रांची के विरासत रेस्तरां\\n• अल्बर्ट एक्का चौक पर स्ट्रीट फूड\\n\\n🏠 मैं आदिवासी परिवारों के साथ प्रामाणिक खाना पकाने के सत्र बुक कर सकता हूं। पारंपरिक व्यंजन सीखना चाहते हैं?",
        transport: "🚗 **झारखंड में परिवहन:**\\n\\n**यहां पहुंचना:**\\n• ✈️ रांची एयरपोर्ट (प्रमुख शहरों से जुड़ा)\\n• 🚂 रांची रेलवे स्टेशन (अच्छी तरह जुड़ा)\\n• 🚌 पड़ोसी राज्यों से राज्य बसें\\n\\n**स्थानीय परिवहन:**\\n• ऐप-आधारित कैब (ओला/उबर उपलब्ध)\\n• ऑटो-रिक्शा\\n• पहाड़ी क्षेत्रों के लिए साझा जीप\\n• सरकारी बसें\\n\\n📍 **रियल-टाइम परिवहन अपडेट:**\\nसभी प्रमुख मार्ग वर्तमान में पहुंच योग्य\\n\\nआप कहां से यात्रा कर रहे हैं? मैं सबसे अच्छा रूट सुझा सकता हूं!",
        default: `🤖 मैं समझ गया कि आप "${userMessage}" के बारे में पूछ रहे हैं। मैं इसमें आपकी मदद करता हूं!\\n\\nमैं आपकी सहायता कर सकता हूं:\\n• पर्यटन स्थल और यात्रा कार्यक्रम\\n• सांस्कृतिक अनुभव और त्योहार\\n• आवास बुकिंग\\n• परिवहन मार्गदर्शन\\n• स्थानीय भोजन सुझाव\\n• मौसम अपडेट\\n• बजट योजना\\n\\nक्या आप अधिक विशिष्ट बता सकते हैं कि आप क्या जानना चाहते हैं? आप नीचे दिए गए त्वरित प्रश्नों में से भी चुन सकते हैं! 😊`
      },
      santhali: {
        waterfalls: "🏞️ ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱨᱮ ᱵᱟᱹᱲᱛᱤ ᱡᱷᱟᱨᱱᱟ ᱢᱮᱱᱟᱜᱼᱟ! ᱤᱧ ᱞᱟᱹᱭ ᱮᱫᱟ:\\n\\n1. **ᱦᱩᱸᱰᱽᱨᱩ ᱡᱷᱟᱨᱱᱟ** - ᱙᱘ ᱢᱤᱴᱚᱨ ᱩᱥᱩᱞ\\n2. **ᱡᱚᱱᱦᱟ ᱡᱷᱟᱨᱱᱟ** - ᱱᱟᱹᱭ ᱠᱷᱮᱞ ᱞᱟᱹᱜᱤᱫ\\n3. **ᱫᱚᱥᱚᱢ ᱡᱷᱟᱨᱱᱟ** - ᱪᱤᱛᱟᱹᱨ ᱞᱟᱹᱜᱤᱫ ᱵᱟᱹᱲᱛᱤ\\n4. **ᱦᱤᱨᱱᱤ ᱡᱷᱟᱨᱱᱟ** - ᱠᱚᱢ ᱦᱚᱲ, ᱥᱟᱸᱛᱤ ᱞᱟᱹᱜᱤᱫ\\n\\nᱪᱮᱫ ᱟᱢ ᱱᱚᱶᱟ ᱠᱚ ᱢᱩᱸᱫᱽ ᱠᱷᱚᱱ ᱡᱟᱦᱟᱸ ᱛᱮᱫ ᱞᱟᱹᱜᱤᱫ ᱴᱷᱟᱶ ᱮᱢ ᱢᱟᱱᱟᱣᱟ? ᱤᱧ ᱨᱤᱭᱟᱞ-ᱴᱟᱭᱤᱢ ᱥᱮᱱᱚᱜ ᱞᱮᱠᱟᱱ ᱦᱚᱸ ᱧᱮᱞ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ!",
        default: `🤖 ᱤᱧ ᱵᱩᱡᱷᱟᱹᱣ ᱠᱮᱫᱟ ᱟᱢ "${userMessage}" ᱵᱟᱵᱚᱫ ᱞᱟᱹᱭ ᱮᱫᱟ᱾ ᱤᱧ ᱱᱚᱶᱟ ᱨᱮ ᱟᱢᱟᱜ ᱜᱚᱸᱲᱚᱭ ᱠᱟᱱᱟ!\\n\\nᱤᱧ ᱟᱢᱟᱜ ᱜᱚᱸᱲᱚᱭ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ:\\n• ᱧᱮᱞᱚᱜ ᱴᱷᱟᱶ ᱟᱨ ᱫᱟᱬᱟ ᱦᱩᱞᱟᱹᱭ\\n• ᱞᱟᱠᱪᱟᱨ ᱯᱟᱨᱠᱷᱟᱣ ᱟᱨ ᱯᱟᱨᱟᱵᱽ\\n• ᱛᱟᱦᱮᱸᱱ ᱴᱷᱟᱶ ᱵᱩᱠᱤᱝ\\n• ᱥᱮᱱᱚᱜ ᱦᱚᱨ ᱜᱟᱨᱚ\\n• ᱴᱷᱟᱶᱨᱮ ᱡᱚᱡᱚᱢ ᱵᱟᱰᱟᱭ\\n• ᱦᱟᱹᱞᱤ ᱚᱝᱥᱟᱨ\\n• ᱠᱷᱚᱨᱚᱪ ᱦᱩᱞᱟᱹᱭ\\n\\nᱪᱮᱫ ᱟᱢ ᱵᱟᱹᱲᱛᱤ ᱥᱟᱹᱨᱤ ᱞᱮᱠᱟᱛᱮ ᱞᱟᱹᱭ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱡᱮ ᱟᱢ ᱪᱮᱫ ᱵᱟᱰᱟᱭ ᱥᱟᱱᱟ? ᱟᱢ ᱞᱟᱛᱟᱨ ᱮᱢ ᱟᱠᱟᱱ ᱞ᱂ᱜᱮ ᱠᱩᱞᱤ ᱠᱚ ᱠᱷᱚᱱ ᱦᱚᱸ ᱵᱟᱪᱷᱟᱣ ᱫᱟᱲᱮᱭᱟᱜ-ᱟ! 😊`
      },
      mundari: {
        waterfalls: "🏞️ ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱨᱮ ᱵᱟᱹᱲᱛᱤ ᱡᱷᱟᱨᱱᱟ ᱢᱮᱱᱟᱜ-ᱟ! ᱤᱧ ᱞᱟᱹᱭ ᱮᱫᱟ:\\n\\n1. **ᱦᱩᱸᱰᱽᱨᱩ ᱡᱷᱟᱨᱱᱟ** - ᱙᱘ ᱢᱤᱴᱚᱨ ᱩᱥᱩᱞ, ᱨᱚᱢᱚᱡᱽ ᱠᱷᱚᱡᱟᱭ ᱠᱚ ᱞᱟᱹᱜᱤᱫ\\n2. **ᱡᱚᱱᱦᱟ ᱡᱷᱟᱨᱱᱟ** - ᱥᱩᱸᱫᱚᱨ ᱱᱟᱹᱭ ᱜᱷᱟᱴ\\n3. **ᱫᱚᱥᱚᱢ ᱡᱷᱟᱨᱱᱟ** - ᱪᱤᱛᱟᱹᱨ ᱞᱟᱹᱜᱤᱫ ᱱᱟᱯᱟᱭ\\n4. **ᱦᱤᱨᱱᱤ ᱡᱷᱟᱨᱱᱟ** - ᱠᱚᱢ ᱦᱚᱲ ᱢᱮ, ᱥᱟᱱᱛᱤ ᱞᱟᱹᱜᱤᱫ ᱴᱷᱤᱠ\\n\\nᱪᱮᱫ ᱟᱢ ᱱᱚᱶᱟ ᱠᱚ ᱠᱷᱚᱱ ᱡᱟᱦᱟᱸᱭ ᱛᱮᱫ ᱞᱟᱹᱜᱤᱫ ᱞᱟᱹᱭ ᱠᱟᱞᱟᱢ ᱢᱟᱱᱟᱣᱟ? ᱤᱧ ᱨᱤᱭᱟᱞ-ᱴᱟᱭᱤᱢ ᱥᱮᱱᱚᱜ ᱞᱮᱠᱟᱱ ᱦᱚᱸ ᱧᱮᱞ ᱫᱟᱲᱮᱭᱟᱜ-ᱟ!",
        default: `🤖 ᱤᱧ ᱵᱩᱡᱷᱟᱹᱣ ᱞᱮᱱᱟ ᱟᱢ "${userMessage}" ᱵᱟᱵᱚᱫ ᱞᱟᱹᱭ ᱮᱫᱟ᱾ ᱤᱧ ᱱᱚᱶᱟ ᱨᱮ ᱟᱢᱟᱜ ᱜᱚᱸᱲᱚᱭ ᱠᱟᱱᱟ!\\n\\nᱤᱧ ᱟᱢᱟᱜ ᱜᱚᱸᱲᱚᱭ ᱫᱟᱲᱮᱭᱟᱜ-ᱟ:\\n• ᱧᱮᱞᱚᱜ ᱴᱷᱟᱶ ᱟᱨ ᱫᱟᱬᱟ ᱦᱩᱞᱟᱹᱭ\\n• ᱞᱟᱠᱪᱟᱨ ᱯᱟᱨᱠᱷᱟᱣ ᱟᱨ ᱯᱟᱨᱟᱵᱽ\\n• ᱛᱟᱦᱮᱸᱱ ᱴᱷᱟᱶ ᱵᱩᱠᱤᱝ\\n• ᱥᱮᱱᱚᱜ ᱦᱚᱨ ᱯᱟᱨᱚᱢ\\n• ᱴᱷᱟᱶᱨᱮ ᱡᱚᱡᱚᱢ ᱵᱟᱰᱟᱭ\\n• ᱦᱟᱹᱞᱤ ᱨᱩᱛᱩ ᱠᱷᱚᱵᱚᱨ\\n• ᱴᱟᱠᱟ ᱦᱩᱞᱟᱹᱭ\\n\\nᱪᱮᱫ ᱟᱢ ᱵᱟᱹᱲᱛᱤ ᱥᱟᱹᱨᱤ ᱞᱮᱠᱟᱛᱮ ᱞᱟᱹᱭ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱡᱮ ᱟᱢ ᱪᱮᱫ ᱵᱟᱰᱟᱭ ᱥᱟᱱᱟ? ᱟᱢ ᱞᱟᱛᱟᱨ ᱮᱢ ᱟᱠᱟᱱ ᱞ᱂ᱜᱮ ᱠᱩᱞᱤ ᱠᱚ ᱠᱷᱚᱱ ᱦᱚᱸ ᱵᱟᱪᱷᱟᱣ ᱫᱟᱲᱮᱭᱟᱜ-ᱟ! 😊`
      }
    };

    // Determine response category based on user message
    let category = 'default';
    if (lowerMessage.includes("waterfall") || lowerMessage.includes("falls") || lowerMessage.includes("झरने") || lowerMessage.includes("ᱡᱷᱟᱨᱱᱟ")) {
      category = 'waterfalls';
    } else if (lowerMessage.includes("culture") || lowerMessage.includes("tribal") || lowerMessage.includes("सांस्कृतिक") || lowerMessage.includes("आदिवासी") || lowerMessage.includes("ᱞᱟᱠᱪᱟᱨ") || lowerMessage.includes("ᱟᱹᱫᱤᱵᱟᱹᱥᱤ")) {
      category = 'culture';
    } else if (lowerMessage.includes("budget") || lowerMessage.includes("cheap") || lowerMessage.includes("affordable") || lowerMessage.includes("बजट") || lowerMessage.includes("सस्ता") || lowerMessage.includes("ᱠᱚᱢ ᱠᱷᱚᱨᱚᱪ") || lowerMessage.includes("ᱠᱚᱢ ᱴᱟᱠᱟ")) {
      category = 'budget';
    } else if (lowerMessage.includes("weather") || lowerMessage.includes("time") || lowerMessage.includes("season") || lowerMessage.includes("मौसम") || lowerMessage.includes("समय") || lowerMessage.includes("ᱦᱚᱭ ᱫᱟᱜ") || lowerMessage.includes("ᱚᱠᱛᱚ")) {
      category = 'weather';
    } else if (lowerMessage.includes("food") || lowerMessage.includes("eat") || lowerMessage.includes("cuisine") || lowerMessage.includes("भोजन") || lowerMessage.includes("खाना") || lowerMessage.includes("ᱡᱚᱡᱚᱢ")) {
      category = 'food';
    } else if (lowerMessage.includes("transport") || lowerMessage.includes("travel") || lowerMessage.includes("reach") || lowerMessage.includes("परिवहन") || lowerMessage.includes("यात्रा") || lowerMessage.includes("ᱥᱮᱱᱚᱜ") || lowerMessage.includes("ᱫᱟᱬᱟ")) {
      category = 'transport';
    }

    return responses[language][category] || responses[language]['default'];
  };

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    const newUserMessage = {
      id: Date.now(),
      type: "user",
      content: currentMessage,
      timestamp: new Date(),
      language: selectedLanguage
    };

    setMessages(prev => [...prev, newUserMessage]);
    setCurrentMessage("");
    setIsTyping(true);

    // Simulate AI response with typing indicator
    setTimeout(() => {
      const botResponse = generateBotResponse(currentMessage, selectedLanguage);
      const newBotMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
        language: selectedLanguage
      };
      
      setMessages(prev => [...prev, newBotMessage]);
      setIsTyping(false);
      
      // Speak the response if speech is enabled
      if (speechEnabled) {
        try {
          // Extract only the main content for speech (remove markdown and emojis for better TTS)
          const cleanResponse = botResponse
            .replace(/[🏞️🎭✨💰🌤️🍽️🚗🤖📍🌟⛰️🛍️🏠🎯]/g, '')
            .replace(/\*\*/g, '')
            .replace(/\n/g, ' ')
            .replace(/•/g, '')
            .substring(0, 200); // Limit length for speech
          
          // Only speak if there's actual content
          if (cleanResponse.trim()) {
            setTimeout(() => speakText(cleanResponse, selectedLanguage), 500);
          }
        } catch (error) {
          console.warn('Error preparing speech:', error);
        }
      }
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    setCurrentMessage(question);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full p-4 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
        <div className="absolute -top-12 -left-32 bg-black text-white px-3 py-1 rounded-lg text-sm">
          🎤 Voice-enabled AI Assistant! 👋
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card className="shadow-2xl border-blue-100">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Bot className="h-6 w-6" />
              <div>
                <span>Johar AI Assistant</span>
                <div className="text-xs opacity-90">Multilingual Travel Guide</div>
              </div>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSpeech}
                className="text-white hover:bg-white/20"
                title={speechEnabled ? "Turn off speech" : "Turn on speech"}
              >
                {speechEnabled ? (
                  isSpeaking ? <Volume2 className="h-4 w-4 animate-pulse" /> : <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          {/* Language Selector */}
          <div className="p-3 border-b bg-gray-50">
            <div className="flex flex-wrap gap-2">
              {[
                { code: "english", name: "English", flag: "🇬🇧" },
                { code: "hindi", name: "हिंदी", flag: "🇮🇳" },
                { code: "santhali", name: "संताली", flag: "🏛️" },
                { code: "mundari", name: "मुंडारी", flag: "🎭" }
              ].map((lang) => (
                <Badge
                  key={lang.code}
                  variant={selectedLanguage === lang.code ? "default" : "outline"}
                  className="cursor-pointer text-xs"
                  onClick={() => setSelectedLanguage(lang.code)}
                >
                  {lang.flag} {lang.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="h-80 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === "user" ? "bg-blue-600" : "bg-gradient-to-r from-purple-500 to-pink-500"}`}>
                      {message.type === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <div className={`rounded-lg p-3 relative ${message.type === "user" ? "bg-blue-600 text-white" : "bg-gray-100"}`}>
                      <div className="text-sm whitespace-pre-line">{message.content}</div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </div>
                        {message.type === "bot" && speechEnabled && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              try {
                                const cleanText = message.content
                                  .replace(/[🏞️🎭✨💰🌤️🍽️🚗🤖📍🌟⛰️🛍️🏠🎯]/g, '')
                                  .replace(/\*\*/g, '')
                                  .replace(/\n/g, ' ')
                                  .replace(/•/g, '')
                                  .substring(0, 200);
                                speakText(cleanText, message.language);
                              } catch (error) {
                                console.warn('Error playing message:', error);
                              }
                            }}
                            className="h-6 w-6 p-0 hover:bg-gray-200"
                            title="Listen to this message"
                            disabled={isSpeaking}
                          >
                            <Volume2 className={`h-3 w-3 ${isSpeaking ? 'animate-pulse' : ''}`} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="rounded-lg p-3 bg-gray-100">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Questions */}
          <div className="p-3 border-t bg-gray-50">
            <div className="text-xs text-gray-600 mb-2">
              {selectedLanguage === 'hindi' ? 'त्वरित प्रश्न:' : 
               selectedLanguage === 'santhali' ? 'ᱞᱚᱜᱽᱜᱮ ᱠᱩᱞᱤ:' :
               selectedLanguage === 'mundari' ? 'ᱞᱚᱜᱽᱜᱮ ᱠᱩᱞᱤ:' : 'Quick questions:'}
            </div>
            <div className="flex flex-wrap gap-1">
              {predefinedQuestions[selectedLanguage]?.slice(0, 3).map((q, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="cursor-pointer text-xs hover:bg-blue-50"
                  onClick={() => handleQuickQuestion(q.text)}
                >
                  {q.text}
                </Badge>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-3 border-t">
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Input
                  placeholder={
                    selectedLanguage === 'hindi' ? 'झारखंड पर्यटन के बारे में पूछें...' :
                    selectedLanguage === 'santhali' ? 'ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱧᱮᱞᱡᱚᱝ ᱵᱟᱵᱚᱫ ᱠᱩᱞᱤ ᱢᱮ...' :
                    selectedLanguage === 'mundari' ? 'ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱧᱮᱞᱡᱚᱝ ᱵᱟᱵᱚᱫ ᱠᱩᱞᱤ ᱢᱮ...' :
                    'Ask about Jharkhand tourism...'
                  }
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="pr-10"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleListening}
                  className={`absolute right-1 top-1 h-8 w-8 p-0 ${isListening ? 'text-red-500 animate-pulse' : ''}`}
                  title={isListening ? "Stop listening" : "Start voice input"}
                  disabled={!recognitionRef.current}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!currentMessage.trim()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}