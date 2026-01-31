
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab = 'home', onTabChange }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center p-4">
      <div className="w-full max-w-md pb-28">
        {children}
      </div>
      
      {/* Floating Tab Bar */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/95 backdrop-blur-xl border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.06)] rounded-[40px] px-6 py-4 flex justify-between items-center gap-2 pointer-events-auto max-w-[340px] w-full mx-4">
          
          <TabButton 
            active={activeTab === 'home'} 
            onClick={() => onTabChange?.('home')}
            icon={<svg className="w-6 h-6" fill={activeTab === 'home' ? "currentColor" : "none"} stroke="currentColor" strokeWidth={activeTab === 'home' ? "0" : "2"} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>}
          />

          <TabButton 
            active={activeTab === 'chat'} 
            onClick={() => onTabChange?.('chat')}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>}
          />

          <TabButton 
            active={activeTab === 'workout'} 
            onClick={() => onTabChange?.('workout')}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7h-1.5C4.007 7 3 8.007 3 9.25v5.5C3 15.993 4.007 17 5.25 17h1.5C7.993 17 9 15.993 9 14.75v-5.5C9 8.007 7.993 7 6.75 7zM18.75 7h-1.5C16.007 7 15 8.007 15 9.25v5.5c0 1.243 1.007 2.25 2.25 2.25h1.5c1.243 0 2.25-1.007 2.25-2.25v-5.5C21 8.007 19.993 7 18.75 7z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6" />
              </svg>
            }
          />

          <TabButton 
            active={activeTab === 'nutrition'} 
            onClick={() => onTabChange?.('nutrition')}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2M16.126 5.868c-.9-.565-2.212-.868-4.126-.868-1.914 0-3.226.303-4.126.868-1.936 1.213-2.508 4.562-1.547 8.496.703 2.877 2.551 5.99 5.209 6.577.302.067.626.067.928 0 2.658-.587 4.506-3.7 5.209-6.577.961-3.934.389-7.283-1.547-8.496z" />
              </svg>
            }
          />

          <TabButton 
            active={activeTab === 'settings'} 
            onClick={() => onTabChange?.('settings')}
            icon={<svg className="w-6 h-6" fill={activeTab === 'settings' ? "currentColor" : "none"} stroke="currentColor" strokeWidth={activeTab === 'settings' ? "0" : "2"} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>}
          />

        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-full transition-all duration-300 flex items-center justify-center ${active ? 'bg-[#E9F7EF] text-[#10B981]' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
  >
    {icon}
  </button>
);
