import React from 'react';

const Layout = ({ children, activeTab, onTabChange }) => {
    return (
        <div className="flex min-h-screen text-white font-sans overflow-hidden">
            {/* Sidebar - Simplified for this demo */}
            <aside className="w-20 lg:w-64 glass-panel m-4 flex flex-col items-center lg:items-start py-8 lg:px-6 hidden md:flex">
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary mb-10">
                    <span className="hidden lg:block">FeedbackFlow</span>
                    <span className="lg:hidden">FF</span>
                </div>

                <nav className="flex flex-col space-y-6 w-full">
                    <NavItem
                        icon="📊"
                        label="Dashboard"
                        id="dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={onTabChange}
                    />
                    <NavItem
                        icon="💬"
                        label="Live Feed"
                        id="feed"
                        active={activeTab === 'feed'}
                        onClick={onTabChange}
                    />
                    <NavItem
                        icon="⚙️"
                        label="Settings"
                        id="settings"
                        active={activeTab === 'settings'}
                        onClick={onTabChange}
                    />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Header */}
                <header className="h-20 flex items-center justify-between px-8">
                    <h1 className="text-2xl font-semibold text-white/90">
                        {activeTab === 'dashboard' && 'Customer Intelligence'}
                        {activeTab === 'feed' && 'Live Feedback Stream'}
                        {activeTab === 'settings' && 'System Settings'}
                    </h1>
                    <div className="flex items-center space-x-4">
                        <div className="glass-card px-4 py-2 text-sm text-white/70">
                            <span className="w-2 h-2 rounded-full bg-green-400 inline-block mr-2 animate-pulse"></span>
                            System Operational
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center font-bold">
                            JS
                        </div>
                    </div>
                </header>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto p-8 pt-0">
                    {children}
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active, onClick, id }) => (
    <button
        onClick={() => onClick(id)}
        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 w-full ${active ? 'bg-white/10 text-accent shadow-lg shadow-accent/10' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
    >
        <span className="text-xl">{icon}</span>
        <span className="hidden lg:block font-medium">{label}</span>
    </button>
);

export default Layout;
