import { Search, X } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useState } from 'react';

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilterChange: (filter: FilterOptions) => void;
  onReset: () => void;
}

export interface FilterOptions {
  searchQuery: string;
  sortBy: 'name' | 'symbol' | 'quantity';
  sortOrder: 'asc' | 'desc';
  quantityMin?: number;
  quantityMax?: number;
}

/**
 * SearchFilter - Search and filter controls for the crypto table
 * 
 * Design: Modern Fintech Minimalism
 * - Clean search input with icon
 * - Sort and filter options
 * - Reset button for quick clearing
 */
export function SearchFilter({ onSearch, onFilterChange, onReset }: SearchFilterProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'symbol' | 'quantity'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [quantityMin, setQuantityMin] = useState('');
  const [quantityMax, setQuantityMax] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const handleFilterChange = () => {
    onFilterChange({
      searchQuery,
      sortBy,
      sortOrder,
      quantityMin: quantityMin ? parseFloat(quantityMin) : undefined,
      quantityMax: quantityMax ? parseFloat(quantityMax) : undefined,
    });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSortBy('name');
    setSortOrder('asc');
    setQuantityMin('');
    setQuantityMax('');
    setShowAdvanced(false);
    onReset();
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or symbol..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        {(searchQuery || quantityMin || quantityMax) && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="gap-2"
          >
            <X className="w-4 h-4" />
            Clear
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      <div className="flex gap-2 items-center">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          {showAdvanced ? '▼' : '▶'} Advanced Filters
        </button>
      </div>

      {showAdvanced && (
        <div className="bg-secondary/30 border border-border rounded-lg p-4 space-y-4">
          {/* Sort Options */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as any);
                  handleFilterChange();
                }}
                className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="name">Name</option>
                <option value="symbol">Symbol</option>
                <option value="quantity">Quantity</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                Order
              </label>
              <select
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value as any);
                  handleFilterChange();
                }}
                className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>

          {/* Quantity Range Filter */}
          <div>
            <label className="block text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
              Quantity Range
            </label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="number"
                placeholder="Min quantity"
                value={quantityMin}
                onChange={(e) => {
                  setQuantityMin(e.target.value);
                  handleFilterChange();
                }}
                step="0.00000001"
              />
              <Input
                type="number"
                placeholder="Max quantity"
                value={quantityMax}
                onChange={(e) => {
                  setQuantityMax(e.target.value);
                  handleFilterChange();
                }}
                step="0.00000001"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
