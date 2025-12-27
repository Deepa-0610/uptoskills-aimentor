import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../lib/api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const AIMentor = () => {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setAnswer('');
    try {
      const { data } = await axios.post(`${API_BASE_URL}/api/ai/ask`, { prompt });
      setAnswer(data.answer);
    } catch (error) {
      console.error("AI Error:", error);
      setAnswer("Sorry, I couldn't get an answer at this time.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#020817] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-blue-400">AI Mentor</h1>
            
            <form onSubmit={handleAsk} className="mb-8">
              <div className="flex flex-col gap-4">
                <textarea
                  className="w-full p-4 rounded-lg bg-[#1e293b] border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-400"
                  placeholder="Ask me anything about your courses or skills..."
                  rows="4"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  {loading ? "Thinking..." : "Ask Mentor"}
                </button>
              </div>
            </form>

            {answer && (
              <div className="p-6 rounded-lg bg-[#1e293b] border border-slate-700 animate-in fade-in duration-500">
                <h2 className="text-xl font-semibold mb-4 text-blue-300">Response:</h2>
                <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                  {answer}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AIMentor;
