import React, { useState } from 'react';
import { SERVER_JS_CODE, USER_MODEL_CODE, ENV_CODE, PACKAGE_JSON_CODE } from '../constants';
import { Copy, Check } from 'lucide-react';

export const CodeViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState('server.js');
  const [copied, setCopied] = useState(false);

  const files: Record<string, string> = {
    'server.js': SERVER_JS_CODE,
    'models/User.js': USER_MODEL_CODE,
    '.env': ENV_CODE,
    'package.json': PACKAGE_JSON_CODE
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
      <div className="flex items-center justify-between bg-slate-800 border-b border-slate-700 px-2">
        <div className="flex gap-1">
          {Object.keys(files).map(fileName => (
            <button
              key={fileName}
              onClick={() => setActiveTab(fileName)}
              className={`px-4 py-3 text-sm font-mono border-b-2 transition-colors ${
                activeTab === fileName 
                  ? 'border-indigo-500 text-white bg-slate-700/50' 
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-700/30'
              }`}
            >
              {fileName}
            </button>
          ))}
        </div>
        <button 
          onClick={handleCopy}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          title="Copy code"
        >
          {copied ? <Check size={18} className="text-green-400"/> : <Copy size={18} />}
        </button>
      </div>
      <div className="flex-1 overflow-auto p-4 bg-[#1e1e1e]">
        <pre className="font-mono text-sm leading-relaxed text-blue-100">
          <code>{files[activeTab]}</code>
        </pre>
      </div>
    </div>
  );
};
