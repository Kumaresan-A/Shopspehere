import { useState } from 'react';

interface ProductImageGalleryProps {
  title: string;
  thumbnail: string;
  images?: string[];
  isDrawer?: boolean;
}

const ProductImageGallery = (props: ProductImageGalleryProps) => {
  const { title, thumbnail, images = [], isDrawer = false } = props;

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = Array.from(
    new Set([thumbnail, ...images].filter(Boolean))
  );
  const activeImage =
    selectedImage && galleryImages.includes(selectedImage)
      ? selectedImage
      : galleryImages[0];

  return (
    <div className="space-y-3">
      <div
        className={`flex items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 ${
          isDrawer ? 'aspect-4/3 max-h-64 p-4' : 'aspect-square p-6'
        }`}
      >
        <img
          src={activeImage}
          alt={title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {galleryImages.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {galleryImages.map((imgUrl, index) => {
            const isSelected = imgUrl === activeImage;
            return (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setSelectedImage(imgUrl)}
                aria-label={`View image ${index + 1} of ${title}`}
                className={`overflow-hidden rounded-lg border-2 bg-gray-100 p-1 transition-colors dark:bg-gray-800 ${
                  isDrawer ? 'h-14 w-14' : 'h-16 w-16'
                } ${
                  isSelected
                    ? 'border-blue-600 dark:border-blue-400'
                    : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <img
                  src={imgUrl}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;
