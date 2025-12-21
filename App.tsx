
import React, { useState } from 'react';
import SongInput from './components/SongInput';
import PersonalityReport from './components/PersonalityReport';
import ChatBot from './components/ChatBot';
import { analyzePersonality, generateVibeImage } from './services/geminiService';
import { PersonalityReport as ReportType, Song } from './types';
import { Music, ArrowLeft, Waves, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<ReportType | null>(null);
  const [vibeImage, setVibeImage] = useState<string>("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleAnalyze = async (input: Song[] | string) => {
    setIsLoading(true);
    try {
      const data = await analyzePersonality(input);
      setReport(data);
      const img = await generateVibeImage(data.corePersonality);
      setVibeImage(img);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Please ensure you have a valid internet connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setReport(null);
    setVibeImage("");
    setIsChatOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc]">
      <nav className="p-6 md:px-12 flex justify-between items-center bg-white/60 backdrop-blur-xl sticky top-0 z-40 border-b border-gray-100/50">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={reset}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-500 shadow-xl shadow-indigo-200">
            <Music className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Sonic<span className="text-indigo-600">Soul</span></h1>
        </div>
        {report && (
          <button onClick={reset} className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" /> Start Over
          </button>
        )}
      </nav>

      <main className="flex-1 flex flex-col items-center py-12 px-4 relative">
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-indigo-200/30 rounded-full blur-[100px] -z-10 animate-float"></div>
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-cyan-100/30 rounded-full blur-[120px] -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

        {!report && !isLoading ? (
          <div className="w-full max-w-4xl space-y-12 text-center animate-in fade-in duration-1000">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mb-2">
                <Waves className="w-4 h-4 animate-pulse" />
                <span>AI-Powered Soul Mapping</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                Music is the <br /> <span className="gradient-text">Window to your Soul.</span>
              </h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Input your favorites and let our AI decipher your core personality, worldviews, and lifestyle inclinations.
              </p>
            </div>
            <SongInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        ) : null}

        {isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 min-h-[60vh]">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <Sparkles className="w-8 h-8 text-indigo-600 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">Decoding Your Rhythm...</h3>
              <p className="text-gray-400 max-w-xs mx-auto italic">Identifying patterns in your musical DNA to map your personality.</p>
            </div>
          </div>
        )}

        {report && !isLoading && (
          <PersonalityReport 
            report={report} 
            vibeImage={vibeImage} 
            onUpdateImage={setVibeImage}
            onChatOpen={() => setIsChatOpen(true)}
          />
        )}
      </main>

      {isChatOpen && report && <ChatBot report={report} onClose={() => setIsChatOpen(false)} />}
      
      <footer className="py-8 text-center text-gray-400 text-sm border-t border-gray-100 bg-white/50">
        <p>© {new Date().getFullYear()} SonicSoul. Unlocking identities through sound.</p>
      </footer>
    </div>
  );
};

export default App;
