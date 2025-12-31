
import React from 'react';
import { Language } from '../types';

interface CertificateProps {
  userName: string;
  languageName: string;
  onClose: () => void;
}

export const Certificate: React.FC<CertificateProps> = ({ userName, languageName, onClose }) => {
  const handleDownload = () => {
    alert("Certificate ready for download! (Demo simulation)");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white text-gray-900 w-full max-w-2xl p-8 rounded-xl shadow-2xl border-8 border-indigo-600 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-100 rounded-full"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full"></div>
        
        <div className="relative z-10 text-center border-4 border-double border-indigo-200 p-8">
          <h1 className="font-bungee text-4xl text-indigo-800 mb-2">Bravocoder</h1>
          <p className="text-indigo-600 font-bold tracking-widest uppercase mb-8">Certificate of Completion</p>
          
          <p className="text-xl italic text-gray-600 mb-2">This is to certify that</p>
          <h2 className="text-4xl font-bold text-gray-800 mb-6 underline decoration-indigo-500">{userName}</h2>
          
          <p className="text-lg text-gray-700 max-w-md mx-auto mb-8">
            Has successfully conquered all challenges and mastered the foundations of 
            <span className="font-bold text-indigo-700"> {languageName}</span>. 
            Demonstrating exceptional courage and logic in the field of programming.
          </p>
          
          <div className="flex justify-between items-end mt-12">
            <div className="text-left">
              <div className="w-32 h-1 bg-gray-300 mb-1"></div>
              <p className="text-sm font-mono text-gray-500">Bravocoder Academy</p>
            </div>
            <div className="bg-indigo-600 text-white p-4 rounded-full font-bungee text-xl rotate-12">
              SEAL
            </div>
            <div className="text-right">
              <div className="w-32 h-1 bg-gray-300 mb-1"></div>
              <p className="text-sm font-mono text-gray-500">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        
        <div className="flex gap-4 mt-8 justify-center">
          <button 
            onClick={handleDownload}
            className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Download Image
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
