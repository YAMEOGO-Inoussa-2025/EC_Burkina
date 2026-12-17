import { useState } from 'react';
import { CatalogProduct } from '../../types';
import { ProductIllustration } from './PrintIllustrations';

export function ProductVisual({ product }: { product: CatalogProduct }) {
  const [imgError, setImgError] = useState(false);

  if (!product.imageUrl || imgError) {
    return <ProductIllustration type={product.illustrationType} />;
  }

  const isContain = product.imageFit === 'contain';

  return (
    <div
      className={`w-full h-48 sm:h-52 rounded-xl overflow-hidden border border-slate-200/80 ${
        isContain ? 'bg-[#F4F8FB] p-2 flex items-center justify-center' : 'bg-[#F4F8FB]'
      }`}
    >
      <img
        src={product.imageUrl}
        alt={`${product.name} – EC BURKINA`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={
          isContain
            ? 'w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]'
            : 'w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]'
        }
      />
    </div>
  );
}
