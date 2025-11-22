import React, { useState, useEffect, useRef } from 'react';
import Layout from './layout/Layout';
import DashboardStats from './components/DashboardStats';
import FeedbackCard from './components/FeedbackCard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [feed, setFeed] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const feedEndRef = useRef(null);

  // Connect to SSE Stream
  useEffect(() => {
    const eventSource = new EventSource('http://localhost:5001/api/stream');

    eventSource.onmessage = (event) => {
      const newFeedback = JSON.parse(event.data);
      setFeed((prev) => [newFeedback, ...prev].slice(0, 50)); // Keep last 50
    };

    return () => {
      eventSource.close();
    };
  }, []);

  const handleAnalyze = async (feedback) => {
    setSelectedFeedback(feedback);
    setAiResponse('');
    setIsGenerating(true);

    try {
      // 1. Analyze (Sentiment/Class) - In a real app, this might happen on ingestion, 
      // but here we do it on-demand or assume it's already done.
      // We'll simulate the "Generation" part primarily here.

      const response = await fetch('http://localhost:5001/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: feedback.message }),
      });

      const data = await response.json();

      // Typewriter effect simulation
      let i = 0;
      const text = data.suggestion;
      const interval = setInterval(() => {
        setAiResponse(text.substring(0, i));
        i++;
        if (i > text.length) {
          clearInterval(interval);
          setIsGenerating(false);
        }
      }, 30);

    } catch (error) {
      console.error("Error generating:", error);
      setAiResponse("Failed to generate insight.");
      setIsGenerating(false);
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && (
        <>
          <DashboardStats />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
            {/* Live Feed Column */}
            <div className="lg:col-span-2 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Live Feed</h2>
                <span className="text-xs text-accent animate-pulse">● Listening for events...</span>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {feed.length === 0 && (
                  <div className="text-center text-white/30 py-20">Waiting for incoming feedback...</div>
                )}
                {feed.map((item) => (
                  <FeedbackCard
                    key={item.id}
                    feedback={{
                      ...item,
                      sentiment: item.initialSentiment, // Using the mock sentiment for now
                      classification: 'General' // Default until we hook up real AI
                    }}
                    onAnalyze={handleAnalyze}
                  />
                ))}
                <div ref={feedEndRef} />
              </div>
            </div>

            {/* AI Inspector Column */}
            <div className="glass-panel p-6 flex flex-col">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <span className="mr-2">🤖</span> AI Inspector
              </h2>

              {selectedFeedback ? (
                <div className="flex-1 flex flex-col">
                  <div className="mb-6 p-4 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-sm text-white/50 mb-2">Analyzing Feedback:</p>
                    <p className="italic text-white/90">"{selectedFeedback.message}"</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-white/40">Detected Sentiment</span>
                      <div className="flex items-center mt-1">
                        <div className={`h-2 flex-1 rounded-full bg-gray-700 overflow-hidden`}>
                          <div
                            className={`h-full ${selectedFeedback.initialSentiment === 'positive' ? 'bg-success' : selectedFeedback.initialSentiment === 'negative' ? 'bg-warning' : 'bg-gray-400'}`}
                            style={{ width: '85%' }}
                          ></div>
                        </div>
                        <span className="ml-3 text-sm font-mono">85%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 bg-black/20 rounded-lg p-4 border border-white/5 relative overflow-hidden">
                    <span className="text-xs uppercase tracking-wider text-accent mb-2 block">GPT-2 Suggested Response</span>
                    <p className="text-sm leading-relaxed text-white/80 font-mono">
                      {aiResponse}
                      {isGenerating && <span className="animate-pulse">|</span>}
                    </p>
                  </div>

                  <div className="mt-4 flex space-x-3">
                    <button className="btn-primary flex-1 py-2 text-sm">Approve Draft</button>
                    <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition-colors">Discard</button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-white/30 text-center">
                  <div className="text-4xl mb-4 opacity-50">👈</div>
                  <p>Select a feedback item from the feed to generate AI insights.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'feed' && (
        <div className="flex flex-col h-full">
          <h2 className="text-xl font-semibold mb-4">Full Feed History</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {feed.map((item) => (
              <FeedbackCard
                key={item.id}
                feedback={{
                  ...item,
                  sentiment: item.initialSentiment,
                  classification: 'General'
                }}
                onAnalyze={() => setActiveTab('dashboard')} // Redirect to dashboard to analyze
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="glass-panel p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Settings</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <h3 className="font-medium">Dark Mode</h3>
                <p className="text-sm text-white/50">Toggle system theme</p>
              </div>
              <div className="w-12 h-6 bg-accent rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <h3 className="font-medium">AI Model</h3>
                <p className="text-sm text-white/50">Select generation model</p>
              </div>
              <select className="bg-black/20 border border-white/10 rounded px-3 py-1 text-sm outline-none">
                <option>GPT-2 (Default)</option>
                <option>DistilGPT-2</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <h3 className="font-medium">Notifications</h3>
                <p className="text-sm text-white/50">Email alerts for negative feedback</p>
              </div>
              <div className="w-12 h-6 bg-gray-600 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default App;
