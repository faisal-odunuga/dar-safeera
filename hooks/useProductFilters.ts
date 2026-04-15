import { useState, useMemo, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { products } from '@/lib/products';

export function useProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const filters = useMemo(() => ({
    Collection: searchParams.get('Collection') || '',
    Color: searchParams.get('Color') || '',
    Fabric: searchParams.get('Fabric') || ''
  }), [searchParams]);

  const uniqueOptions = useMemo(() => {
    return {
      Collection: Array.from(new Set(products.map(p => p.category))),
      Color: Array.from(new Set(products.map(p => p.color))),
      Fabric: Array.from(new Set(products.map(p => p.material)))
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCollection = !filters.Collection || p.category === filters.Collection;
      const matchColor = !filters.Color || p.color === filters.Color;
      const matchFabric = !filters.Fabric || p.material === filters.Fabric;
      return matchCollection && matchColor && matchFabric;
    });
  }, [filters]);

  const updateFilter = useCallback((filterType: string, value: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    if (value) {
      newParams.set(filterType, value);
    } else {
      newParams.delete(filterType);
    }
    
    if (searchParams.toString() !== newParams.toString()) {
      router.push(`${pathname}?${newParams.toString()}`);
    }
    setActiveDropdown(null);
  }, [router, pathname, searchParams]);

  return {
    filters,
    activeDropdown,
    setActiveDropdown,
    uniqueOptions,
    filteredProducts,
    updateFilter
  };
}
