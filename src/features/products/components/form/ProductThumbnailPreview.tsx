import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProductThumbnailPreviewProps {
  thumbnailUrl: string;
}

const ProductThumbnailPreview = (props: ProductThumbnailPreviewProps) => {
  const { thumbnailUrl } = props;

  const [hasError, setHasError] = useState(false);

  const trimmedUrl = thumbnailUrl.trim();
  const showPreviewImage = Boolean(trimmedUrl) && !hasError;

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
        Thumbnail Preview
      </p>
      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-950">
        {showPreviewImage ? (
          <img
            src={trimmedUrl}
            alt="Product thumbnail preview"
            onError={() => setHasError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-center text-gray-400 dark:text-gray-500">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs">
              {trimmedUrl
                ? 'Unable to load image preview'
                : 'Enter a valid image URL to preview'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductThumbnailPreview;
