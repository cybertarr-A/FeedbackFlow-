import React from 'react';

const FeedbackCard = ({ feedback, onAnalyze }) => {
    const { user, message, timestamp, sentiment, classification } = feedback;

    const getSentimentColor = (s) => {
        if (s === 'positive') return 'text-success bg-success/10 border-success/20';
        if (s === 'negative') return 'text-warning bg-warning/10 border-warning/20';
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    };

    return (
        <div
            onClick={() => onAnalyze(feedback)}
            className="glass-card p-5 cursor-pointer group border-l-4 border-l-transparent hover:border-l-accent relative overflow-hidden"
        >
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                        {user.substring(0, 2)}
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-white/90">{user}</h4>
                        <span className="text-xs text-white/40">{new Date(timestamp).toLocaleTimeString()}</span>
                    </div>
                </div>
                {sentiment && (
                    <span className={`text-xs px-2 py-1 rounded-full border ${getSentimentColor(sentiment)} uppercase tracking-wider font-bold`}>
                        {sentiment}
                    </span>
                )}
            </div>

            <p className="text-white/80 text-sm leading-relaxed mb-4 group-hover:text-white transition-colors">
                "{message}"
            </p>

            <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                    {classification && (
                        <span className="text-xs px-2 py-1 rounded bg-white/5 text-white/60 border border-white/5">
                            #{classification}
                        </span>
                    )}
                </div>
                <span className="text-accent text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                    Analyze with AI →
                </span>
            </div>
        </div>
    );
};

export default FeedbackCard;
