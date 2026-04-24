import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  ArrowTrendingUpIcon,
  CubeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SwatchIcon,
} from '@heroicons/react/24/outline';

import Loader from '../components/Loader';
import MessageBox from '../components/MessageBox';
import ProductCard from '../components/ProductCard';
import { getPaginationItems } from '../services/api';
import { getCategories, getProducts } from '../services/products';

const highlights = [
  {
    title: 'Product catalog',
    description: 'Customers can browse products, view details, check stock, and filter the collection.',
    icon: SparklesIcon,
  },
  {
    title: 'Cart and checkout',
    description: 'The store supports adding items to the cart, updating quantities, and placing orders.',
    icon: SwatchIcon,
  },
  {
    title: 'Admin reports',
    description: 'The dashboard tracks orders, total sales, revenue over time, and top-selling products.',
    icon: ShieldCheckIcon,
  },
];

const promotions = [
  {
    eyebrow: 'Store feature',
    title: 'Manage products',
    description: 'Admins can add products, organize categories, set prices, and control stock levels.',
  },
  {
    eyebrow: 'Customer flow',
    title: 'Browse to checkout',
    description: 'Users can create an account, log in, add products to the cart, and complete checkout.',
  },
  {
    eyebrow: 'Admin analytics',
    title: 'Track store performance',
    description: 'Reports show order counts, completed sales, revenue history, and best-selling items.',
  },
];

const storeBenefits = [
  {
    title: 'Free Shipping',
    description: 'On orders over $200',
    icon: CubeIcon,
  },
  {
    title: 'Premium Quality',
    description: 'Handcrafted excellence',
    icon: SparklesIcon,
  },
  {
    title: 'Exclusive Designs',
    description: 'Limited edition pieces',
    icon: ArrowTrendingUpIcon,
  },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          getProducts({ featured: 'true', ordering: 'newest', page: 1 }),
          getCategories(),
        ]);
        let productItems = getPaginationItems(productsResponse);
        if (productItems.length === 0) {
          const fallbackProducts = await getProducts({ ordering: 'newest', page: 1 });
          productItems = getPaginationItems(fallbackProducts);
        }
        setProducts(productItems.slice(0, 4));
        setCategories(categoriesResponse.slice(0, 4));
        setError('');
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  return (
    <div className="space-y-10">
      <section className="glass-card grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6 p-8 sm:p-10 lg:p-12">
          <span className="inline-flex rounded-full border border-bronze/35 bg-bronze/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-bronze">
            E-commerce store project
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl leading-none sm:text-6xl lg:text-7xl">
              A complete online store for products, carts, checkout, and orders.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-stone sm:text-lg">
              
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="button-primary gap-2">
              Browse collection
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/register" className="button-secondary">
              Create account
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] border border-bronze/25 bg-sand/70 p-4">
              <p className="font-display text-4xl">{products.length || 4}</p>
              <p className="text-sm text-stone">Featured products</p>
            </div>
            <div className="rounded-[24px] border border-bronze/25 bg-sand/70 p-4">
              <p className="font-display text-4xl">{categories.length || 4}</p>
              <p className="text-sm text-stone">Curated categories</p>
            </div>
            <div className="rounded-[24px] border border-bronze/25 bg-sand/70 p-4">
              <p className="font-display text-4xl">24/7</p>
              <p className="text-sm text-stone">Always-on browsing</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 bg-gradient-to-br from-bronze/10 to-sand p-8 sm:p-10">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-[28px] border border-bronze/25 bg-mist/90 p-5 shadow-card">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-bronze text-sand">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-3xl">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-stone">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid overflow-hidden rounded-[24px] border border-bronze/30 bg-mist/90 shadow-card md:grid-cols-3">
        {storeBenefits.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex min-h-[11rem] flex-col items-center justify-center border-b border-bronze/25 px-6 py-8 text-center last:border-b-0 md:min-h-48 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <Icon className="h-14 w-14 text-bronze" />
            <h2 className="mt-6 text-2xl font-semibold tracking-normal text-ink">{title}</h2>
            <p className="mt-3 text-lg text-stone">{description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="section-heading">
          <div>
            <h2>Shop by products</h2>
            <p>Browse featured products from the store catalog with images, prices, stock, and details.</p>
          </div>
          <Link href="/products" className="button-secondary">
            View all products
          </Link>
        </div>

        {error && <MessageBox variant="error">{error}</MessageBox>}
        {loading ? <Loader label="Loading featured products..." /> : null}

        <div className="grid gap-6 lg:grid-cols-12">
          {products.map((product, index) => (
            <div key={product.id} className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="section-heading">
          <div>
            <h2>Shop by categories</h2>
            <p>Choose a category to open matching products in the catalog.</p>
          </div>
          <Link href="/products" className="button-secondary">
            Browse catalog
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={{ pathname: '/products', query: { category: category.slug } }}
              className="glass-card group p-5 transition duration-300 hover:-translate-y-1 hover:border-[#EFBF04] hover:shadow-glow"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-bronze">Category</p>
              <h3 className="mt-2 text-3xl group-hover:text-[#EFBF04]">{category.name}</h3>
              <p className="mt-2 text-sm text-stone">{category.product_count} products available</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-bronze">
                Shop category
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="section-heading">
          <div>
            <h2>Store features</h2>
            
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {promotions.map((promotion) => (
            <div
              key={promotion.title}
              className="rounded-[28px] border border-bronze/25 bg-gradient-to-br from-mist to-bronze/10 p-6 shadow-card"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-bronze">{promotion.eyebrow}</p>
              <h3 className="mt-3 text-3xl">{promotion.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone">{promotion.description}</p>
              <Link
                href="/products"
                className="mt-5 inline-flex text-sm font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
              >
                View products
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
