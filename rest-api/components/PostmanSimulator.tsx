import React, { useState } from 'react';
import { HttpMethod, User, ApiResponse } from '../types';
import { Play, Plus, Trash2, RotateCw } from 'lucide-react';

interface PostmanSimulatorProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

export const PostmanSimulator: React.FC<PostmanSimulatorProps> = ({ users, setUsers }) => {
  const [method, setMethod] = useState<HttpMethod>(HttpMethod.GET);
  const [url, setUrl] = useState('http://localhost:5000/users');
  const [body, setBody] = useState('{\n  "name": "New User",\n  "email": "new@example.com",\n  "age": 25\n}');
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendRequest = () => {
    setLoading(true);
    setResponse(null);

    // Simulate network delay
    setTimeout(() => {
      let status = 200;
      let data: any = null;
      let error = null;

      try {
        const pathParts = url.split('/');
        const resource = pathParts[3]; // "users"
        const id = pathParts[4]; // user ID if present

        if (!url.startsWith('http://localhost:5000/users')) {
           throw new Error("404 Not Found");
        }

        if (resource === 'users') {
          switch (method) {
            case HttpMethod.GET:
              status = 200;
              data = users;
              break;

            case HttpMethod.POST:
              try {
                const parsedBody = JSON.parse(body);
                if (!parsedBody.name || !parsedBody.email) {
                  status = 400;
                  data = { error: "Name and Email are required" };
                } else {
                  const newUser: User = {
                    _id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
                    name: parsedBody.name,
                    email: parsedBody.email,
                    age: parsedBody.age || 0
                  };
                  setUsers(prev => [...prev, newUser]);
                  status = 201;
                  data = newUser;
                }
              } catch (e) {
                status = 400;
                data = { error: "Invalid JSON body" };
              }
              break;

            case HttpMethod.PUT:
              if (!id) {
                status = 404;
                data = { error: "Cannot PUT without ID" };
              } else {
                const existingIndex = users.findIndex(u => u._id === id);
                if (existingIndex === -1) {
                  status = 404;
                  data = { error: "User not found" };
                } else {
                  try {
                    const parsedBody = JSON.parse(body);
                    const updatedUser = { ...users[existingIndex], ...parsedBody, _id: id };
                    setUsers(prev => {
                      const newUsers = [...prev];
                      newUsers[existingIndex] = updatedUser;
                      return newUsers;
                    });
                    status = 200;
                    data = updatedUser;
                  } catch (e) {
                    status = 400;
                    data = { error: "Invalid JSON body" };
                  }
                }
              }
              break;

            case HttpMethod.DELETE:
              if (!id) {
                status = 404;
                data = { error: "Cannot DELETE without ID" };
              } else {
                const exists = users.find(u => u._id === id);
                if (!exists) {
                   status = 404;
                   data = { error: "User not found" };
                } else {
                   setUsers(prev => prev.filter(u => u._id !== id));
                   status = 200;
                   data = { message: "User deleted successfully" };
                }
              }
              break;
          }
        } else {
          status = 404;
          data = { error: "Not Found" };
        }
      } catch (e: any) {
        status = e.message.includes('404') ? 404 : 500;
        data = { error: e.message || "Internal Server Error" };
      }

      setResponse({
        status,
        data,
        time: Math.floor(Math.random() * 50) + 20,
        size: JSON.stringify(data).length + ' B'
      });
      setLoading(false);
    }, 600);
  };

  const getMethodColor = (m: HttpMethod) => {
    switch (m) {
      case HttpMethod.GET: return 'text-green-500';
      case HttpMethod.POST: return 'text-yellow-500';
      case HttpMethod.PUT: return 'text-blue-500';
      case HttpMethod.DELETE: return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-400';
    if (status >= 400 && status < 500) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-700">
       {/* Top Bar - Request Builder */}
       <div className="p-4 border-b border-slate-700 bg-slate-800">
         <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 flex items-center bg-slate-900 border border-slate-600 rounded-md overflow-hidden">
               <select 
                 value={method}
                 onChange={(e) => setMethod(e.target.value as HttpMethod)}
                 className={`bg-slate-900 font-mono font-bold px-3 py-2 outline-none border-r border-slate-700 ${getMethodColor(method)}`}
               >
                 {Object.values(HttpMethod).map(m => <option key={m} value={m}>{m}</option>)}
               </select>
               <input 
                 type="text" 
                 value={url}
                 onChange={(e) => setUrl(e.target.value)}
                 className="flex-1 bg-transparent text-slate-200 px-3 py-2 outline-none font-mono text-sm"
                 placeholder="Enter request URL"
               />
            </div>
            <button 
              onClick={handleSendRequest}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? <RotateCw className="animate-spin" size={18}/> : <Play size={18} fill="currentColor" />}
              Send
            </button>
         </div>
       </div>

       {/* Body / Params Editor */}
       <div className="flex-1 flex flex-col min-h-0">
          <div className="flex border-b border-slate-700">
             <button className="px-4 py-2 text-sm font-medium text-blue-400 border-b-2 border-blue-500">Body (JSON)</button>
             <button className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200">Headers</button>
             <button className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200">Auth</button>
          </div>
          <div className="flex-1 bg-slate-900 p-0 overflow-hidden relative">
             <textarea 
               value={body}
               onChange={(e) => setBody(e.target.value)}
               className="w-full h-full bg-slate-900 text-slate-300 p-4 font-mono text-sm outline-none resize-none"
               spellCheck={false}
               disabled={method === HttpMethod.GET || method === HttpMethod.DELETE}
             />
             {(method === HttpMethod.GET || method === HttpMethod.DELETE) && (
               <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center pointer-events-none">
                 <span className="text-slate-500 italic">Body not used for {method} requests</span>
               </div>
             )}
          </div>
       </div>

       {/* Response Viewer */}
       <div className="h-1/2 border-t border-slate-700 flex flex-col bg-slate-800">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700 bg-slate-850">
             <h3 className="text-sm font-medium text-slate-300">Response</h3>
             {response && (
               <div className="flex gap-4 text-xs font-mono">
                 <span className="flex gap-1">Status: <span className={`font-bold ${getStatusColor(response.status)}`}>{response.status}</span></span>
                 <span className="text-slate-400">Time: <span className="text-slate-200">{response.time}ms</span></span>
                 <span className="text-slate-400">Size: <span className="text-slate-200">{response.size}</span></span>
               </div>
             )}
          </div>
          <div className="flex-1 overflow-auto p-4 bg-slate-900">
            {response ? (
              <pre className="font-mono text-sm text-green-400 whitespace-pre-wrap">
                {JSON.stringify(response.data, null, 2)}
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-600">
                 <Play size={48} className="mb-2 opacity-20" />
                 <p>Hit Send to see response</p>
              </div>
            )}
          </div>
       </div>
    </div>
  );
};
