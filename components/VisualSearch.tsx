import React, { useState, useRef } from 'react';
import { Camera, Upload, X, Loader2, Search } from 'lucide-react';
import { analyzeImageForSearch } from '../services/geminiService';

interface VisualSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (keywords: string[]) => void;
}

const VisualSearch: React.FC<VisualSearchProps> = ({ isOpen, onClose, onSearch }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setPreview(base64);
      
      // Analyze
      setIsAnalyzing(true);
      // Strip prefix for API
      const base64Data = base64.split(',')[1];
      const keywords = await analyzeImageForSearch(base64Data);
      
      setIsAnalyzing(false);
      onSearch(keywords);
      onClose(); // Close modal after search triggers
      setPreview(null); // Reset
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-slate-600" />
        </button>

        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Camera className="w-8 h-8 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Visual Discovery</h2>
          <p className="text-slate-500 mb-8">
            Upload a photo of an item you're looking for. Our AI will analyze it and find similar products in our store.
          </p>

          {!isAnalyzing ? (
            <div className="space-y-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl flex items-center justify-center transition-all shadow-lg shadow-slate-900/20"
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload Photo
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-4">
              <Loader2 className="w-10 h-10 text-green-600 animate-spin mb-4" />
              <p className="text-slate-600 font-medium">Analyzing your image...</p>
              {preview && (
                <div className="mt-4 w-24 h-24 rounded-lg overflow-hidden border-2 border-slate-200">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="bg-slate-50 px-8 py-4 text-center text-xs text-slate-400 border-t border-slate-100">
          Powered by Gemini 2.5 Flash Vision
        </div>
      </div>
    </div>
  );
};

export default VisualSearch;