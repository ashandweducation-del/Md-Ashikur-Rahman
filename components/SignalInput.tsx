
import React, { useState, useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface SignalInputProps {
  onAnalyze: (description: string, image: { data: string; mimeType: string } | null) => void;
  isLoading: boolean;
}

const fileToGenerativePart = async (file: File): Promise<{ data: string; mimeType: string }> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        resolve('');
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    data: await base64EncodedDataPromise,
    mimeType: file.type,
  };
};

export const SignalInput: React.FC<SignalInputProps> = ({ onAnalyze, isLoading }) => {
  const [description, setDescription] = useState<string>('');
  const [image, setImage] = useState<{ data: string; mimeType: string } | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
          setError('File size must be less than 4MB.');
          return;
      }
      setError('');
      setFileName(file.name);
      const generativePart = await fileToGenerativePart(file);
      setImage(generativePart);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!description.trim()) {
      setError('Signal description cannot be empty.');
      return;
    }
    setError('');
    onAnalyze(description, image);
  };
  
  const handleRemoveImage = () => {
    setImage(null);
    setFileName('');
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg h-full flex flex-col">
      <h2 className="text-xl font-semibold text-cyan-300 mb-4">Signal Parameters</h2>
      <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
            Signal Description
          </label>
          <textarea
            id="description"
            rows={8}
            className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 resize-none"
            placeholder="e.g., A signal centered at 2.45 GHz with a bandwidth of 20 MHz. It appears to have rapid phase shifts..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Spectrogram / Diagram (Optional)
          </label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
            id="file-upload"
            disabled={isLoading}
          />
          <label
            htmlFor="file-upload"
            className={`flex items-center justify-center w-full px-4 py-3 bg-slate-700 border-2 border-dashed border-slate-600 rounded-md cursor-pointer hover:bg-slate-600/50 hover:border-cyan-500 transition duration-200 ${isLoading ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <UploadIcon className="w-5 h-5 mr-2 text-slate-400" />
            <span className="text-sm text-slate-300">
                {fileName ? 'Change file' : 'Upload an image'}
            </span>
          </label>
          {fileName && (
              <div className="mt-2 text-sm text-slate-400 flex justify-between items-center bg-slate-700/50 px-3 py-2 rounded-md">
                <span>{fileName}</span>
                <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="text-red-400 hover:text-red-300 text-xl font-bold"
                    disabled={isLoading}
                    aria-label="Remove image"
                >
                    &times;
                </button>
              </div>
          )}
        </div>
        
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <div className="mt-auto">
            <button
            type="submit"
            disabled={isLoading || !description.trim()}
            className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400 transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-cyan-500/30"
            >
            {isLoading ? 'Analyzing...' : 'Analyze Signal'}
            </button>
        </div>
      </form>
    </div>
  );
};
