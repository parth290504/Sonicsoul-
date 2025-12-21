
import React, { useState } from 'react';
import { Song } from '../types';
import { Music, Plus, Trash2, Link as LinkIcon, Sparkles } from 'lucide-react';

interface SongInputProps {
  onAnalyze: (songs: Song[] | string) => void;
  isLoading: boolean;
}

const SongInput: React.FC<SongInputProps> = ({ onAnalyze, isLoading }) => {
  const [mode, setMode] = useState<'manual' | 'link'>('manual');
  const [link, setLink] = useState('');
  const [songs, setSongs] = useState<Song[]>([
    { id: '1', title: '', artist: '' },
    { id: '2', title: '', artist: '' },
    { id: '3', title: '', artist: '' },
    { id: '4', title: '', artist: '' },
    { id: '5', title: '', artist: '' },
  ]);

  const addSong = () => {
    setSongs([...songs, { id: Date.now().toString(), title: '', artist: '' }]);
  };

  const updateSong = (id: string, field: 'title' | 'artist', value: string) => {
    setSongs(songs.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeSong = (id: string) => {
    if (songs.length <= 5) return;
    setSongs(songs.filter(s => s.id !== id));
  };

  const handleManualSubmit = () => {
    const validSongs = songs.filter(s => s.title.trim() && s.artist.trim());
    if (validSongs.length < 5) {
      alert("Please enter at least 5 songs with their artists.");
      return;
    }
    onAnalyze(validSongs);
  };

  const handleLinkSubmit = () => {
    if (!link.trim().includes('http')) {
      alert("Please enter a valid playlist link.");
      return;
    }
    onAnalyze(link);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={() => setMode('manual')}
          className={`px-6 py-2 rounded-full transition-all duration-300 font-medium ${
            mode === 'manual' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          Manual Entry
        </button>
        <button
          onClick={() => setMode('link')}
          className={`px-6 py-2 rounded-full transition-all duration-300 font-medium ${
            mode === 'link' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          Playlist Link
        </button>
      </div>

      <div className="glass p-8 rounded-3xl custom-shadow">
        {mode === 'manual' ? (
          <div className="space-y-4">
            <p className="text-gray-500 text-sm mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              Tell us about 5 or more songs that define your current vibe.
            </p>
            {songs.map((song, index) => (
              <div key={song.id} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Song Title"
                    value={song.title}
                    onChange={(e) => updateSong(song.id, 'title', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-indigo-300 focus:bg-white outline-none transition-all"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Artist"
                    value={song.artist}
                    onChange={(e) => updateSong(song.id, 'artist', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-indigo-300 focus:bg-white outline-none transition-all"
                  />
                </div>
                {songs.length > 5 && (
                  <button
                    onClick={() => removeSong(song.id)}
                    className="p-3 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addSong}
              className="w-full py-3 mt-4 flex items-center justify-center gap-2 text-indigo-600 hover:bg-indigo-50 rounded-xl border border-dashed border-indigo-200 transition-all"
            >
              <Plus className="w-5 h-5" /> Add Another Song
            </button>
            <button
              onClick={handleManualSubmit}
              disabled={isLoading}
              className="w-full py-4 mt-8 bg-indigo-600 text-white rounded-2xl font-semibold shadow-xl hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? 'Decoding Your Soul...' : 'Generate My Profile'}
              {!isLoading && <Sparkles className="w-5 h-5" />}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <LinkIcon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold">Paste Your Playlist</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Paste a link to your Spotify, Apple Music, or YouTube playlist.
              </p>
            </div>
            <input
              type="text"
              placeholder="https://open.spotify.com/playlist/..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-indigo-300 focus:bg-white outline-none transition-all text-center"
            />
            <button
              onClick={handleLinkSubmit}
              disabled={isLoading}
              className="w-full py-4 mt-4 bg-indigo-600 text-white rounded-2xl font-semibold shadow-xl hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {isLoading ? 'Analyzing Playlist...' : 'Analyze Vibe'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SongInput;
