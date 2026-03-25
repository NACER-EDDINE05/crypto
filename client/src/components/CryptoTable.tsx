import { useState, useEffect, useMemo } from 'react';
import { Edit2, Trash2, Plus, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { SearchFilter, FilterOptions } from './SearchFilter';
import { ExportButton } from './ExportButton';
import { mockCryptos } from '@/lib/mockData';

interface Crypto {
  id: number;
  nom: string;
  symbole: string;
  quantiteDetenue: number;
}

/**
 * CryptoTable - Main table displaying cryptocurrency holdings with search and filter
 * 
 * Design: Modern Fintech Minimalism
 * - Clean table layout with alternating row backgrounds
 * - Integrated search and advanced filters
 * - Inline edit and delete actions
 * - Add new crypto dialog
 * - Smooth transitions and hover effects
 */
export function CryptoTable() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ nom: '', symbole: '', quantiteDetenue: '' });
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    sortBy: 'name',
    sortOrder: 'asc',
  });

  useEffect(() => {
    fetchCryptos();
  }, []);

  const fetchCryptos = async () => {
    try {
      setLoading(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch('http://localhost:8080/cryptos', {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const data = await response.json();
        setCryptos(data);
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn('Failed to fetch cryptos from backend, using demo data:', error);
      setCryptos(mockCryptos);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort cryptos based on current filters
  const filteredCryptos = useMemo(() => {
    let result = [...cryptos];

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (crypto) =>
          crypto.nom.toLowerCase().includes(query) ||
          crypto.symbole.toLowerCase().includes(query)
      );
    }

    // Quantity range filter
    if (filters.quantityMin !== undefined) {
      result = result.filter((crypto) => crypto.quantiteDetenue >= filters.quantityMin!);
    }
    if (filters.quantityMax !== undefined) {
      result = result.filter((crypto) => crypto.quantiteDetenue <= filters.quantityMax!);
    }

    // Sorting
    result.sort((a, b) => {
      let aVal: any = a[filters.sortBy as keyof Crypto];
      let bVal: any = b[filters.sortBy as keyof Crypto];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      }

      if (aVal < bVal) return filters.sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return filters.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [cryptos, filters]);

  const handleAdd = async () => {
    if (!formData.nom || !formData.symbole || !formData.quantiteDetenue) return;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch('http://localhost:8080/cryptos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: formData.nom,
          symbole: formData.symbole.toUpperCase(),
          quantiteDetenue: parseFloat(formData.quantiteDetenue),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        setFormData({ nom: '', symbole: '', quantiteDetenue: '' });
        setShowAddDialog(false);
        fetchCryptos();
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn('Backend unavailable, adding to demo data:', error);
      const newCrypto = {
        id: Math.max(...cryptos.map(c => c.id), 0) + 1,
        nom: formData.nom,
        symbole: formData.symbole.toUpperCase(),
        quantiteDetenue: parseFloat(formData.quantiteDetenue),
      };
      setCryptos([...cryptos, newCrypto]);
      setFormData({ nom: '', symbole: '', quantiteDetenue: '' });
      setShowAddDialog(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this cryptocurrency?')) return;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(`http://localhost:8080/cryptos/${id}`, {
        method: 'DELETE',
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        fetchCryptos();
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn('Backend unavailable, deleting from demo data:', error);
      setCryptos(cryptos.filter(c => c.id !== id));
    }
  };

  if (loading) {
    return (
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-foreground">Your Holdings</h3>
            {cryptos.length > 0 && cryptos[0].id <= 5 && (
              <div className="flex items-center gap-1 px-2 py-1 bg-amber-50 border border-amber-200 rounded">
                <AlertCircle className="w-3 h-3 text-amber-600" />
                <span className="text-xs text-amber-700">Demo</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <ExportButton data={filteredCryptos} />
            <Button
              onClick={() => setShowAddDialog(true)}
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4" />
              Add Crypto
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchFilter
          onSearch={(query) => setFilters({ ...filters, searchQuery: query })}
          onFilterChange={setFilters}
          onReset={() =>
            setFilters({
              searchQuery: '',
              sortBy: 'name',
              sortOrder: 'asc',
            })
          }
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">Symbol</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-foreground uppercase tracking-wide">Quantity</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-foreground uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCryptos.map((crypto, index) => (
              <tr
                key={crypto.id}
                className={`border-b border-border transition-colors hover:bg-secondary/50 ${
                  index % 2 === 0 ? 'bg-background' : 'bg-secondary/20'
                }`}
              >
                <td className="px-6 py-4 text-sm font-medium text-foreground">{crypto.nom}</td>
                <td className="px-6 py-4 text-sm font-mono text-muted-foreground">{crypto.symbole}</td>
                <td className="px-6 py-4 text-sm font-mono text-right text-foreground">
                  {crypto.quantiteDetenue.toFixed(8)}
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:bg-primary/10"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => handleDelete(crypto.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredCryptos.length === 0 && (
        <div className="p-12 text-center">
          {cryptos.length === 0 ? (
            <p className="text-muted-foreground">No cryptocurrencies found. Add one to get started!</p>
          ) : (
            <p className="text-muted-foreground">No results match your search criteria.</p>
          )}
        </div>
      )}

      {/* Results Count */}
      {filteredCryptos.length > 0 && (
        <div className="px-6 py-3 bg-secondary/30 border-t border-border text-xs text-muted-foreground">
          Showing {filteredCryptos.length} of {cryptos.length} cryptocurrencies
        </div>
      )}

      {/* Add Crypto Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Cryptocurrency</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="nom">Name</Label>
              <Input
                id="nom"
                placeholder="e.g., Bitcoin"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="symbole">Symbol</Label>
              <Input
                id="symbole"
                placeholder="e.g., BTC"
                value={formData.symbole}
                onChange={(e) => setFormData({ ...formData, symbole: e.target.value.toUpperCase() })}
              />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                step="0.00000001"
                placeholder="0.00000000"
                value={formData.quantiteDetenue}
                onChange={(e) => setFormData({ ...formData, quantiteDetenue: e.target.value })}
              />
            </div>
            <div className="flex gap-2 justify-end pt-4">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleAdd} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Add Cryptocurrency
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
