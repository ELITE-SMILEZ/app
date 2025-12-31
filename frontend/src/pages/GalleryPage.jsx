import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ArrowRight, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { memoryPhotos } from '../mock';

const GalleryPage = () => {
  const navigate = useNavigate();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Camera className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Beautiful Memories
          </h1>
          <p className="text-lg text-gray-600">
            Every moment with you is a treasure worth keeping
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {memoryPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
              onClick={() => setSelectedPhoto(photo)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-xl bg-white p-2">
                <div className="aspect-square overflow-hidden rounded-xl">
                  <img
                    src={photo.placeholder}
                    alt={photo.caption}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6 rounded-2xl">
                  <p className="text-white font-medium text-center">{photo.caption}</p>
                </div>
              </div>
              <p className="text-center mt-3 text-gray-700 font-medium">{photo.caption}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate('/reasons')}
            size="lg"
            className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
          >
            See Why I Love You
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedPhoto.placeholder}
              alt={selectedPhoto.caption}
              className="w-full rounded-2xl shadow-2xl"
            />
            <p className="text-white text-center mt-4 text-xl font-medium">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;