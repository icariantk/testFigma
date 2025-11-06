import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { StatusBar } from './StatusBar';
import { TabBar } from './TabBar';

interface Chat {
  id: string;
  otherParticipant: {
    id: string;
    name: string;
    username: string;
  };
  lastMessage?: {
    content: string;
    createdAt: string;
  };
}

interface ChatsProps {
  fetchChats: () => Promise<Chat[]>;
}

export function Chats({ fetchChats }: ChatsProps) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      const data = await fetchChats();
      setChats(data);
    } catch (error) {
      console.error('Failed to load chats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white relative w-[375px] h-[812px]" data-name="Chats">
      <StatusBar />
      
      <div className="absolute h-[88px] left-0 top-0 w-full bg-white border-b border-gray-200">
        <div className="absolute left-1/2 top-[55px] transform -translate-x-1/2">
          <h1 className="font-['SF_Pro_Text:Semibold',sans-serif] text-[22px] text-black">Chats</h1>
        </div>
      </div>

      <div className="pt-[88px] pb-[83px] overflow-y-auto h-full">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : chats.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No chats yet</div>
        ) : (
          chats.map((chat) => (
            <Link
              key={chat.id}
              to={`/chats/${chat.id}`}
              className="block"
            >
              <div className="px-4 py-4 border-b border-gray-100 hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-['Roboto:Bold',sans-serif] text-[18px] text-black truncate">
                      {chat.otherParticipant.name}
                    </p>
                    <p className="font-['Roboto:Regular',sans-serif] text-[15px] text-gray-600 truncate mt-1">
                      {chat.lastMessage?.content || 'No messages yet'}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      <TabBar />
    </div>
  );
}

