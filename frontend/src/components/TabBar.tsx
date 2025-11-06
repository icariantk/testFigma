import { Link, useLocation } from 'react-router-dom';

export function TabBar() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[83px] bg-white border-t border-gray-200" data-name="Tab Bar">
      <div className="flex items-center justify-around h-full px-8">
        <Link to="/discover" className={`flex flex-col items-center ${isActive('/discover') ? 'text-black' : 'text-gray-400'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          <span className="text-xs mt-1">Discover</span>
        </Link>
        
        <Link to="/search" className={`flex flex-col items-center ${isActive('/search') ? 'text-black' : 'text-gray-400'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span className="text-xs mt-1">Search</span>
        </Link>
        
        <Link to="/chats" className={`flex flex-col items-center ${isActive('/chats') ? 'text-black' : 'text-gray-400'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="text-xs mt-1">Chats</span>
        </Link>
        
        <Link to="/profile" className={`flex flex-col items-center ${isActive('/profile') ? 'text-black' : 'text-gray-400'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span className="text-xs mt-1">Profile</span>
        </Link>
      </div>
      <div className="absolute bottom-[21px] left-1/2 transform -translate-x-1/2 w-[135px] h-[5px] bg-black rounded-[10px]" />
    </div>
  );
}

