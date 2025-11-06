import { useEffect, useState } from 'react';
import { StatusBar } from './StatusBar';
import { TabBar } from './TabBar';

interface Photo {
  id: string;
  imageUrl: string;
  caption?: string;
  user: {
    name: string;
    username: string;
  };
}

interface DiscoverProps {
  fetchPhotos: () => Promise<Photo[]>;
}

export function Discover({ fetchPhotos }: DiscoverProps) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const data = await fetchPhotos();
      setPhotos(data);
    } catch (error) {
      console.error('Failed to load photos:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white relative w-[375px] h-[812px] overflow-y-auto" data-name="Discover">
      <StatusBar />
      
      <div className="pt-[76px] px-[16px] pb-[100px]">
        <h1 className="font-['Comfortaa:Regular',sans-serif] font-normal text-[36px] text-black tracking-[-0.54px] mb-6">
          Discover
        </h1>

        {/* Horizontal scrolling carousel */}
        <div className="mb-8">
          <h2 className="text-[15px] font-['Roboto:Regular',sans-serif] mb-4">What's new today</h2>
          <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
            {photos.slice(0, 4).map((photo) => (
              <div key={photo.id} className="flex-none w-[343px]">
                <div className="w-full h-[343px] bg-gray-200 rounded-lg overflow-hidden">
                  <img src={photo.imageUrl} alt={photo.caption} className="w-full h-full object-cover" />
                </div>
                <div className="mt-2">
                  <p className="font-['Roboto:Bold',sans-serif] text-[13px]">{photo.user.name}</p>
                  <p className="font-['Roboto:Regular',sans-serif] text-[11px] text-gray-600">@{photo.user.username}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo grid */}
        <div>
          <h2 className="text-[15px] font-['Roboto:Regular',sans-serif] mb-4">Browse all</h2>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`bg-gray-200 rounded-lg overflow-hidden ${
                    index % 5 === 0 || index % 5 === 3 ? 'h-[310px]' : 'h-[220px]'
                  }`}
                >
                  <img src={photo.imageUrl} alt={photo.caption} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="mt-8 w-full h-[52px] bg-black border-2 border-black rounded-[6px] font-['Roboto:Black',sans-serif] font-black text-[13px] text-white uppercase tracking-[0.52px]">
          See more
        </button>
      </div>

      <TabBar />
    </div>
  );
}

