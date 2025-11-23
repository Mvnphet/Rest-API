import React, { useState } from 'react';
import { BookOpen, Terminal, Database, Code, Layout, Settings } from 'lucide-react';
import { INITIAL_USERS } from './constants';
import { User } from './types';
import { PostmanSimulator } from './components/PostmanSimulator';
import { CodeViewer } from './components/CodeViewer';
import { AIChat } from './components/AIChat';

function App() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [activeView, setActiveView] = useState<'guide' | 'simulator'>('simulator');
  const [showDB, setShowDB] = useState(true);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200">
      
      {/* Sidebar Navigation */}
      <div className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 transition-all">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shrink-0">
            JS
          </div>
          <span className="ml-3 font-semibold text-white hidden lg:block">API Master</span>
        </div>

        <div className="flex-1 py-6 space-y-2 px-2">
          <button 
            onClick={() => setActiveView('guide')}
            className={`w-full flex items-center p-3 rounded-lg transition-all ${activeView === 'guide' ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <BookOpen size={20} className="shrink-0" />
            <span className="ml-3 font-medium hidden lg:block">Instructions</span>
          </button>
          
          <button 
            onClick={() => setActiveView('simulator')}
            className={`w-full flex items-center p-3 rounded-lg transition-all ${activeView === 'simulator' ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Terminal size={20} className="shrink-0" />
            <span className="ml-3 font-medium hidden lg:block">Simulator</span>
          </button>

          <div className="pt-4 mt-4 border-t border-slate-800">
            <h4 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:block mb-2">Tools</h4>
             <button 
              onClick={() => setShowDB(!showDB)}
              className={`w-full flex items-center p-3 rounded-lg transition-all ${showDB ? 'text-emerald-400 bg-emerald-900/10' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <Database size={20} className="shrink-0" />
              <span className="ml-3 font-medium hidden lg:block">Database View</span>
            </button>
          </div>
        </div>
        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center lg:text-left">
           <span className="hidden lg:inline">v1.0.0 • React + Gemini</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Header */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-lg font-medium text-white">
            {activeView === 'guide' ? 'Checkpoint Instructions & Code' : 'API Simulator & Testing'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-mono text-indigo-300 border border-slate-700">
              PORT: 5000
            </span>
          </div>
        </header>

        {/* Workspace Grid */}
        <main className="flex-1 overflow-hidden p-4">
          <div className="grid grid-cols-12 gap-4 h-full">
            
            {/* Left Panel: Main View (Guide or Simulator) */}
            <div className={`col-span-12 ${showDB ? 'lg:col-span-8' : 'lg:col-span-12'} flex flex-col gap-4 h-full`}>
               {activeView === 'guide' ? (
                 <div className="h-full flex flex-col gap-4">
                   <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-sm overflow-auto max-h-[40%]">
                      <h2 className="text-xl font-bold text-white mb-4">Objective: Create a REST API</h2>
                      <p className="text-slate-300 mb-4">In this checkpoint, you will perform a series of guided instructions to create a REST API by manipulating your database with mongoose.</p>
                      
                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold shrink-0">1</span>
                          <p className="text-sm text-slate-300">Start a new Node JS project with <code className="bg-slate-700 px-1 rounded text-indigo-300">npm init</code>.</p>
                        </div>
                        <div className="flex gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold shrink-0">2</span>
                          <p className="text-sm text-slate-300">Install Mongoose, Express and .env.</p>
                        </div>
                        <div className="flex gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold shrink-0">3</span>
                          <p className="text-sm text-slate-300">Configure environment variables in <code className="bg-slate-700 px-1 rounded text-indigo-300">.env</code>.</p>
                        </div>
                        <div className="flex gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold shrink-0">4</span>
                          <p className="text-sm text-slate-300">Create <code className="bg-slate-700 px-1 rounded text-indigo-300">models/User.js</code> and define the Mongoose schema.</p>
                        </div>
                         <div className="flex gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold shrink-0">5</span>
                          <p className="text-sm text-slate-300">In <code className="bg-slate-700 px-1 rounded text-indigo-300">server.js</code>, create GET, POST, PUT, DELETE routes.</p>
                        </div>
                      </div>
                   </div>
                   <div className="flex-1 min-h-0">
                      <CodeViewer />
                   </div>
                 </div>
               ) : (
                 <div className="h-full rounded-lg overflow-hidden border border-slate-700 shadow-xl">
                   <PostmanSimulator users={users} setUsers={setUsers} />
                 </div>
               )}
            </div>

            {/* Right Panel: Database & AI Helper */}
            {showDB && (
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 h-full">
                
                {/* Database Viewer */}
                <div className="flex-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Database size={16} className="text-emerald-400" />
                      MongoDB: users
                    </h3>
                    <span className="text-xs text-slate-400">{users.length} documents</span>
                  </div>
                  <div className="flex-1 overflow-auto p-2 space-y-2">
                    {users.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-500 text-sm italic">
                        No documents found.
                      </div>
                    ) : (
                      users.map(user => (
                        <div key={user._id} className="bg-slate-800 p-3 rounded border border-slate-700 text-xs font-mono relative group hover:border-indigo-500 transition-colors">
                          <div className="text-indigo-300 mb-1">_id: <span className="text-slate-400">{user._id}</span></div>
                          <div className="text-emerald-300">name: <span className="text-slate-200">"{user.name}"</span></div>
                          <div className="text-emerald-300">email: <span className="text-slate-200">"{user.email}"</span></div>
                          <div className="text-orange-300">age: <span className="text-slate-200">{user.age}</span></div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* AI Chat Helper */}
                <div className="h-[45%]">
                   <AIChat />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
