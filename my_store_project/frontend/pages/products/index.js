import { ArrowPathIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import Loader from '../../components/Loader';
import MessageBox from '../../components/MessageBox';
import ProductCard from '../../components/ProductCard';
import Button from '../../components/Button';
import { getPaginationItems } from '../../services/api';
import { getCategories, getProducts } from '../../services/products';

const initialFilters = {
  search: '',
  category: '',
  min_price: '',
  max_price: '',
  availability: '',
  ordering: 'newest',
  page: 1,
};

function FilterField({ id, label, hint, children }) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-full flex-col gap-2 rounded-[24px] border border-bronze/55 bg-bronze/5 p-3 shadow-[0_0_22px_rgba(212,175,55,0.08)] transition hover:border-[#EFBF04] hover:bg-bronze/10"
    >
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">{label}</span>
      {children}
      {hint && <span className="text-xs leading-5 text-stone">{hint}</span>}
    </label>
  );
}

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    count: 0,
    next: null,
    previous: null,
    currentPage: 1,
  });
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const hasActiveFilters =
    filters.search ||
    filters.category ||
    filters.min_price ||
    filters.max_price ||
    filters.availability ||
    filters.ordering !== initialFilters.ordering;

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    const category = typeof router.query.category === 'string' ? router.query.category : '';
    setFilters((currentFilters) => {
      if (currentFilters.category === category && currentFilters.page === 1) {
        return currentFilters;
      }

      return {
        ...currentFilters,
        category,
        page: 1,
      };
    });
  }, [router.isReady, router.query.category]);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const data = await getProducts(filters);
        setProducts(getPaginationItems(data));
        setPagination({
          count: data.count || 0,
          next: data.next || null,
          previous: data.previous || null,
          currentPage: filters.page,
        });
        setError('');
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [filters]);

  function handleFilterChange(event) {
    const { name, value } = event.target;
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
      page: 1,
    }));
  }

  function resetFilters() {
    setFilters(initialFilters);
  }

  return (
    <div className="space-y-8">
      <div className="section-heading">
        <div>
          <h1>Products</h1>
          <p>Browse the store catalog and narrow products by name, category, price, and stock.</p>
        </div>
      </div>

      <section className="glass-card overflow-hidden ring-1 ring-bronze/40">
        <div className="flex flex-col gap-4 border-b border-bronze/20 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-bronze text-sand">
              <FunnelIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-3xl">Find products</h2>
              <p className="text-sm text-stone">Use the filters below to quickly find the right item.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-bronze/35 bg-sand/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
              {pagination.count} result{pagination.count === 1 ? '' : 's'}
            </span>
            <Button variant="ghost" className="gap-2" onClick={resetFilters} disabled={!hasActiveFilters}>
              <ArrowPathIcon className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-2 xl:grid-cols-6 sm:p-6">
          <FilterField id="product-search" label="Search" hint="Type a product name or keyword.">
            <input
              id="product-search"
              name="search"
              placeholder="Example: laptop"
              value={filters.search}
              onChange={handleFilterChange}
            />
          </FilterField>

          <FilterField id="product-category" label="Category" hint="Show products from one category.">
            <select id="product-category" name="category" value={filters.category} onChange={handleFilterChange}>
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </FilterField>

          <FilterField id="product-min-price" label="Min price" hint="Lowest price to show.">
            <input
              id="product-min-price"
              name="min_price"
              type="number"
              min="0"
              placeholder="$0"
              value={filters.min_price}
              onChange={handleFilterChange}
            />
          </FilterField>

          <FilterField id="product-max-price" label="Max price" hint="Highest price to show.">
            <input
              id="product-max-price"
              name="max_price"
              type="number"
              min="0"
              placeholder="$500"
              value={filters.max_price}
              onChange={handleFilterChange}
            />
          </FilterField>

          <FilterField id="product-availability" label="Stock" hint="Choose available or sold out.">
            <select
              id="product-availability"
              name="availability"
              value={filters.availability}
              onChange={handleFilterChange}
            >
              <option value="">All stock states</option>
              <option value="in_stock">In stock</option>
              <option value="out_of_stock">Out of stock</option>
            </select>
          </FilterField>

          <FilterField id="product-ordering" label="Sort by" hint="Control the product order.">
            <select id="product-ordering" name="ordering" value={filters.ordering} onChange={handleFilterChange}>
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </FilterField>
        </div>
      </section>

      {error && <MessageBox variant="error">{error}</MessageBox>}
      {loading && <Loader label="Loading products..." />}

      {!loading && products.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-stone">
            Showing <span className="font-semibold text-ink">{products.length}</span> of{' '}
            <span className="font-semibold text-ink">{pagination.count}</span> products.
          </p>
          {hasActiveFilters && (
            <p className="rounded-full border border-bronze/25 bg-mist/80 px-4 py-2 text-xs uppercase tracking-[0.2em] text-bronze">
              Filtered results
            </p>
          )}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!loading && products.length === 0 && <MessageBox>No products found for these filters.</MessageBox>}

      {!loading && pagination.count > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            variant="secondary"
            onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}
            disabled={!pagination.previous}
          >
            Previous
          </Button>
          <span className="text-sm uppercase tracking-[0.25em] text-stone">Page {pagination.currentPage}</span>
          <Button
            variant="secondary"
            onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
            disabled={!pagination.next}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
