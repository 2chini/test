import React from 'react';
import { GALLERY_IMG_1, GALLERY_IMG_2, GALLERY_IMG_3 } from '../images/assets';
import { Download, Heart, Maximize2 } from 'lucide-react';

const IMAGES = [
  { id: 1, src: GALLERY_IMG_1, title: 'Concert Vibes' },
  { id: 2, src: GALLERY_IMG_2, title: 'Neon City' },
  { id: 3, src: GALLERY_IMG_3, title: 'Meme Art' },
  { id: 4, src: "https://loremflickr.com/600/800/cyberpunk", title: 'Cyberpunk' },
  { id: 5, src: "https://loremflickr.com/600/400/cat,funny", title: 'Funny Cat' },
  { id: 6, src: "https://loremflickr.com/600/600/food,korean", title: 'Delicious' },
  { id: 7, src: "https://loremflickr.com/500/800/car,sport", title: 'Super Car' },
  { id: 8, src: "https://loremflickr.com/600/500/nature,mountain", title: 'Nature' },
];

const Gallery: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-white mb-2">짤방 창고</h1>
        <p className="text-slate-400">긴 글은 사절한다. 오직 이미지로 승부하는 공간.</p>
      </div>

      {/* Masonry-ish Layout using CSS Columns */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {IMAGES.map((img) => (
          <div key={img.id} className="break-inside-avoid relative group rounded-xl overflow-hidden bg-surface">
            <img 
              src={img.src} 
              alt={img.title} 
              className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-500" 
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
               <h3 className="text-white font-bold mb-2">{img.title}</h3>
               <div className="flex justify-between items-center">
                  <button className="text-white hover:text-red-500 transition-colors">
                    <Heart size={20} />
                  </button>
                  <div className="flex gap-2">
                    <button className="text-white hover:text-primary transition-colors">
                      <Download size={20} />
                    </button>
                    <button className="text-white hover:text-primary transition-colors">
                      <Maximize2 size={20} />
                    </button>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;