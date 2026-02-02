
import React, { useState, useRef } from 'react';
import { Camera, Upload, Trash2, ScanLine, AlertCircle, Loader2 } from 'lucide-react';
import { ScanStatus, ReceiptResultList } from './types';
import { extractReceiptData } from './services/geminiService';
import { preprocessImage } from './services/cvService';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [status, setStatus] = useState<ScanStatus>(ScanStatus.IDLE);
  const [result, setResult] = useState<ReceiptResultList | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
        setStatus(ScanStatus.IDLE);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImage(null);
    setResult(null);
    setError(null);
    setStatus(ScanStatus.IDLE);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleScan = async () => {
    if (!image) return;

    setStatus(ScanStatus.SCANNING);
    setError(null);

    try {
      // 1. Image Preprocessing with OpenCV
      const processedImage = await preprocessImage(image);
      
      // 2. Data Extraction with Gemini
      const extractedData = await extractReceiptData(processedImage);
      
      setResult(extractedData);
      setStatus(ScanStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to scan receipt. Please try again with a clearer image.");
      setStatus(ScanStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-md w-full text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg mb-4 text-white">
          <ScanLine size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Receipt Scanner AI</h1>
        <p className="mt-2 text-slate-600">Extract store details, amounts, and dates instantly</p>
      </div>

      <main className="max-w-md w-full space-y-6">
        {/* Upload Section */}
        <div className="relative group">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 bg-white rounded-3xl p-12 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload size={28} />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-700">Click to upload receipt</p>
                <p className="text-sm text-slate-500">Supports JPG, PNG, WEBP</p>
              </div>
            </div>
          ) : (
            <div className="relative bg-white p-2 rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
              <img 
                src={image} 
                alt="Receipt Preview" 
                className="w-full h-auto rounded-2xl object-contain max-h-[400px]" 
              />
              <button 
                onClick={clearImage}
                className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-lg transition-colors"
                title="Remove image"
              >
                <Trash2 size={20} />
              </button>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Action Button */}
        {image && status !== ScanStatus.SUCCESS && (
          <button
            onClick={handleScan}
            disabled={status === ScanStatus.SCANNING}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
              status === ScanStatus.SCANNING 
              ? 'bg-blue-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 hover:shadow-2xl hover:-translate-y-1'
            }`}
          >
            {status === ScanStatus.SCANNING ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <ScanLine size={20} />
                Analyze Receipt
              </>
            )}
          </button>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl animate-in fade-in zoom-in duration-300">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && <ResultCard data={result} />}

        {/* Success Reset */}
        {status === ScanStatus.SUCCESS && (
          <button
            onClick={clearImage}
            className="w-full py-4 px-6 rounded-2xl font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 transition-all flex items-center justify-center gap-3"
          >
            <Camera size={20} />
            Scan Another
          </button>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center">
        <p className="text-slate-400 text-sm">Powered by Gemini 3 Flash & OpenCV.js</p>
      </footer>
    </div>
  );
};

export default App;
