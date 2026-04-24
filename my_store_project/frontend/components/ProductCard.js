import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

export default function ProductCard({ product }) {
  return (
    <article className="group glass-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-60 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
          />
        ) : (
          <div className="flex h-60 items-center justify-center bg-gradient-to-br from-bronze/25 via-mist to-sand px-4 text-center text-sm uppercase tracking-[0.35em] text-stone sm:h-72">
            Premium pick
          </div>
        )}
        <div className="absolute left-3 top-3 rounded-full border border-bronze/40 bg-sand/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-bronze shadow-sm sm:left-4 sm:top-4 sm:text-[11px] sm:tracking-[0.25em]">
          {product.category.name}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="break-words text-xl sm:text-2xl">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-stone sm:min-h-[3rem]">
              {product.description || 'Clean design, reliable quality, and a product story worth showing.'}
            </p>
          </div>
          <span className="inline-flex self-start rounded-full bg-bronze px-3 py-2 text-sm font-semibold text-sand">
            ${product.price}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs uppercase tracking-[0.25em] text-stone">
            {product.stock > 0 ? `${product.stock} in stock` : 'Sold out'}
          </span>
          <Link href={`/products/${product.id}`} className="button-primary w-full justify-center gap-2 sm:w-auto">
            View
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
