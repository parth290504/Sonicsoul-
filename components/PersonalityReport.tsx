
import React, { useState } from 'react';
import { PersonalityReport as ReportType } from '../types';
import { 
  Heart, 
  ShieldAlert, 
  Compass, 
  Music, 
  RefreshCw, 
  MessageCircle, 
  MapPin, 
  Coffee, 
  XCircle, 
  Share2, 
  Twitter, 
  Send, 
  Facebook, 
  Link as LinkIcon,
  Check
} from 'lucide-react';
import { editVibeImage } from '../services/geminiService';

interface ReportProps {
  report: ReportType;
  vibeImage: string;
  onUpdateImage: (newImage: string) => void;
  onChatOpen: () => void;
}

const PersonalityReport: React.FC<ReportProps> = ({ report, vibeImage, onUpdateImage, onChatOpen }) => {
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  const handleEditImage = async () => {
    if (!editPrompt.trim()) return;
    setIsEditingImage(true);
    try {
      const newImg = await editVibeImage(vibeImage, editPrompt);
      onUpdateImage(newImg);
      setEditPrompt('');
    } catch (e) {
      console.error(e);
    } finally {
      setIsEditingImage(false);
    }
  };

  const shareText = `I just got my SonicSoul personality report! My music says I'm: ${(report.traits || []).slice(0, 3).join(', ')}. Check yours at SonicSoul!`;
  const shareUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareOnWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
  };

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-12 animate-in fade-in duration-1000">
      {/* Header & Vibe Card */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 leading-tight">
            Your Musical <span className="gradient-text">DNA</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed font-light">
            {report.corePersonality}
          </p>
          <div className="flex flex-wrap gap-2">
            {(report.traits ?? []).map((trait, i) => (
              <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-100">
                {trait}
              </span>
            ))}
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-indigo-200 rounded-[2rem] blur-2xl opacity-20 transition-opacity"></div>
          <div className="relative glass p-4 rounded-[2.5rem] overflow-hidden custom-shadow">
            <img 
              src={vibeImage || 'https://picsum.photos/400/400'} 
              alt="Personality Vibe" 
              className="w-full h-auto rounded-[2rem] object-cover aspect-square shadow-inner transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="mt-4 px-2 space-y-3">
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="E.g. Add a sunset glow..."
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  className="flex-1 bg-white/50 border-none px-3 py-2 rounded-xl text-sm outline-none focus:ring-1 ring-indigo-300 transition-all"
                />
                <button 
                  onClick={handleEditImage}
                  disabled={isEditingImage}
                  className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isEditingImage ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Psychology Deep Dive */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl space-y-4 border border-indigo-50">
          <div className="flex items-center gap-3 text-indigo-600">
            <Compass className="w-5 h-5" />
            <h3 className="text-lg font-bold">Ideology & Perspective</h3>
          </div>
          <p className="text-gray-600 leading-relaxed text-sm">{report.ideology}</p>
        </div>
        
        <div className="glass p-8 rounded-3xl space-y-4 border border-orange-50 bg-orange-50/10">
          <div className="flex items-center gap-3 text-orange-600">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-lg font-bold">Inner Landscape</h3>
          </div>
          <p className="text-gray-600 leading-relaxed text-sm">{report.insecurities}</p>
        </div>
      </section>

      {/* Lifestyle & Environment */}
      <section className="space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl space-y-4 border-b-2 border-b-blue-400">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-wider">
              <Coffee className="w-4 h-4" /> Activities
            </div>
            <ul className="space-y-2 text-xs text-gray-500">
              {(report.activitiesAndSituations ?? []).slice(0, 4).map((item, i) => (
                <li key={i} className="flex gap-2"><span>•</span> {item}</li>
              ))}
            </ul>
          </div>
          <div className="glass p-6 rounded-2xl space-y-4 border-b-2 border-b-teal-400">
            <div className="flex items-center gap-2 text-teal-600 font-bold text-sm uppercase tracking-wider">
              <MapPin className="w-4 h-4" /> Locations
            </div>
            <ul className="space-y-2 text-xs text-gray-500">
              {(report.locationsToExplore ?? []).slice(0, 4).map((item, i) => (
                <li key={i} className="flex gap-2"><span>•</span> {item}</li>
              ))}
            </ul>
          </div>
          <div className="glass p-6 rounded-2xl space-y-4 border-b-2 border-b-rose-400">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> Avoidance
            </div>
            <ul className="space-y-2 text-xs text-gray-500">
              {(report.avoidedSituations ?? []).slice(0, 4).map((item, i) => (
                <li key={i} className="flex gap-2"><span>•</span> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Likes & Dislikes - STRICTLY LIMITED TO 15 ITEMS */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6 glass p-8 rounded-3xl border border-green-50">
          <h4 className="font-bold flex items-center gap-2 text-gray-900 text-sm uppercase tracking-widest">
            <Heart className="w-4 h-4 text-green-500" /> General Inclinations
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {(report.likesDislikes?.likes ?? []).slice(0, 15).map((like, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-500 text-[11px] leading-tight font-medium uppercase truncate">
                <div className="w-1 h-1 bg-green-400 rounded-full shrink-0" /> {like}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6 glass p-8 rounded-3xl border border-red-50">
          <h4 className="font-bold flex items-center gap-2 text-gray-900 text-sm uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4 text-red-400" /> Potential Aversions
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {(report.likesDislikes?.dislikes ?? []).slice(0, 15).map((dislike, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-500 text-[11px] leading-tight font-medium uppercase truncate">
                <div className="w-1 h-1 bg-red-400 rounded-full shrink-0" /> {dislike}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommendations - MINIMALIST LIST (Only Title and Artist) */}
      <section className="space-y-8 bg-gray-50/50 p-8 rounded-[3rem] border border-gray-100">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm mb-2">
            <Music className="w-6 h-6 text-indigo-500" />
          </div>
          <h3 className="text-xl font-bold tracking-tight text-gray-900">Recommended Soundscape</h3>
          <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-bold">The Essential Five</p>
        </div>
        <div className="max-w-md mx-auto divide-y divide-gray-100">
          {(report.recommendations ?? []).slice(0, 5).map((rec, i) => (
            <div key={i} className="py-4 flex items-center justify-between group">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-800 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{rec.title}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{rec.artist}</span>
              </div>
              <div className="text-[10px] font-black text-gray-100 group-hover:text-indigo-50 transition-colors select-none italic">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sharing Section */}
      <section className="pt-12 pb-24 text-center space-y-8">
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full hover:border-indigo-200 transition-all text-xs font-bold text-gray-600 shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <LinkIcon className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Link'}
          </button>
          <button 
            onClick={shareOnTwitter}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1DA1F2] text-white rounded-full hover:opacity-90 transition-all text-xs font-bold shadow-sm shadow-blue-100"
          >
            <Twitter className="w-3.5 h-3.5" /> Twitter
          </button>
          <button 
            onClick={shareOnWhatsApp}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded-full hover:opacity-90 transition-all text-xs font-bold shadow-sm shadow-green-100"
          >
            <Send className="w-3.5 h-3.5" /> WhatsApp
          </button>
        </div>
      </section>

      {/* Floating CTA */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={onChatOpen}
          className="bg-gray-900 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all text-sm font-bold tracking-tight"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Discuss Soul Profile</span>
        </button>
      </div>
    </div>
  );
};

export default PersonalityReport;
