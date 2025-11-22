import React from 'react';

const DashboardStats = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
                title="Total Feedback"
                value="1,284"
                trend="+12%"
                trendUp={true}
                icon="📝"
            />
            <StatCard
                title="Avg Sentiment"
                value="4.2/5"
                trend="+0.8"
                trendUp={true}
                icon="❤️"
            />
            <StatCard
                title="Critical Issues"
                value="3"
                trend="-2"
                trendUp={false} // Good that it's down, but visually we might want to handle this differently. For now simple logic.
                icon="⚠️"
                isWarning
            />
        </div>
    );
};

const StatCard = ({ title, value, trend, trendUp, icon, isWarning }) => (
    <div className="glass-panel p-6 flex items-center justify-between relative overflow-hidden">
        <div className="absolute -right-4 -top-4 text-9xl opacity-5 select-none grayscale">
            {icon}
        </div>
        <div>
            <p className="text-white/50 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-white">{value}</h3>
            <div className={`flex items-center mt-2 text-sm ${trendUp ? 'text-success' : 'text-warning'}`}>
                <span className="font-bold mr-1">{trend}</span>
                <span className="opacity-60">vs last week</span>
            </div>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${isWarning ? 'bg-warning/20 text-warning' : 'bg-accent/20 text-accent'}`}>
            {icon}
        </div>
    </div>
);

export default DashboardStats;
