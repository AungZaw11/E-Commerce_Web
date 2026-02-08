import React, { useState } from 'react';
interface ImageGalleryProps {
  images: string[];
  alt: string;
}
export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);
  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
        <img
          src={images[activeImage]}
          alt={alt}
          className="h-full w-full object-cover object-center" />

      </div>
      {images.length > 1 &&
      <div className="grid grid-cols-4 gap-4">
          {images.map((image, index) =>
        <button
          key={index}
          onClick={() => setActiveImage(index)}
          className={`
                relative aspect-square overflow-hidden rounded-lg bg-slate-100 
                ${activeImage === index ? 'ring-2 ring-amber-500' : 'ring-1 ring-slate-200 hover:ring-slate-300'}
              `}>

              <img
            src={image}
            alt={`${alt} view ${index + 1}`}
            className="h-full w-full object-cover object-center" />

            </button>
        )}
        </div>
      }
    </div>);

}