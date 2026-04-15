import { useState, useMemo, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { products } from '@/lib/products';

export function useProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const filters = useMemo(() => ({
    Collection: searchParams.get('collection') || '',
    Color: searchParams.get('color') || '',
    Fabric: searchParams.get('fabric') || ''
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
      const matchCollection = !filters.Collection || p.category.toLowerCase() === filters.Collection.toLowerCase();
      const matchColor = !filters.Color || p.color.toLowerCase() === filters.Color.toLowerCase();
      const matchFabric = !filters.Fabric || p.material.toLowerCase() === filters.Fabric.toLowerCase();
      return matchCollection && matchColor && matchFabric;
    });
  }, [filters]);

  const updateFilter = useCallback((filterType: string, value: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    const queryKey = filterType.toLowerCase();
    
    if (value) {
      newParams.set(queryKey, value.toLowerCase());
    } else {
      newParams.delete(queryKey);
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
