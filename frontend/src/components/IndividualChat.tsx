import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StatusBar } from './StatusBar';
import { TabBar } from './TabBar';

interface Message {
  id: string;
  content: string;
  sender: {
    id: string;
    name: string;
  };
  createdAt: string;
}

interface IndividualChatProps {
  fetchMessages: (chatId: string) => Promise<Message[]>;
  sendMessage: (chatId: string, content: string) => Promise<void>;
  currentUserId: string;
}

export function IndividualChat({ fetchMessages, sendMessage, currentUserId }: IndividualChatProps) {
  const { chatId } = useParams<{ chatId: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (chatId) {
      loadMessages();
    }
  }, [chatId]);

  const loadMessages = async () => {
    try {
      const data = await fetchMessages(chatId!);
      setMessages(data);
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await sendMessage(chatId!, newMessage);
      setNewMessage('');
      await loadMessages();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <div className="bg-white relative w-[375px] h-[812px]" data-name="Individual Chat">
      <StatusBar />
      
      <div className="absolute h-[88px] left-0 top-0 w-full bg-white border-b border-gray-200">
        <button
          onClick={() => navigate('/chats')}
          className="absolute left-4 top-[55px] text-blue-500"
        >
          ← Back
        </button>
        <div className="absolute left-1/2 top-[55px] transform -translate-x-1/2">
          <h1 className="font-['SF_Pro_Text:Semibold',sans-serif] text-[22px] text-black">Chat</h1>
        </div>
      </div>

      <div className="pt-[88px] pb-[150px] px-4 overflow-y-auto h-full">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => {
              const isCurrentUser = message.sender.id === currentUserId;
              return (
                <div
                  key={message.id}
                  className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isCurrentUser && (
                    <div className="w-7 h-7 bg-gray-300 rounded-full mr-2 flex-shrink-0" />
                  )}
                  <div
                    className={`max-w-[75%] p-4 rounded-lg ${
                      isCurrentUser
                        ? 'bg-black text-white'
                        : 'bg-white border-2 border-black text-black'
                    }`}
                  >
                    <p className="font-['Roboto:Regular',sans-serif] text-[15px]">
                      {message.content}
                    </p>
                  </div>
                  {isCurrentUser && (
                    <div className="w-7 h-7 bg-gray-300 rounded-full ml-2 flex-shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="absolute bottom-[83px] left-0 right-0 p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 h-[44px] px-4 border-2 border-black rounded-full font-['Roboto:Regular',sans-serif] text-[15px]"
          />
          <button
            type="submit"
            className="w-[44px] h-[44px] bg-black rounded-full text-white flex items-center justify-center"
          >
            →
          </button>
        </div>
      </form>

      <TabBar />
    </div>
  );
}

