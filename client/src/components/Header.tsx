import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { mockStats } from '@/lib/mockData';

interface PortfolioStats {
  totalCount: number;
  totalQuantity: number;
  avgQuantity: number;
  maxCrypto: string | null;
  minCrypto: string | null;
}

/**
 * Header - Top stats bar showing portfolio overview
 * 
 * Design: Modern Fintech Minimalism
 * - Clean stat cards with teal accents
 * - Real-time data from backend API
 * - Smooth loading states
 */
export function Header() {
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch('http://localhost:8080/cryptos/stats', {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const data = await response.json();
        setStats({
          totalCount: data.nombreTotal,
          totalQuantity: data.quantiteTotale,
          avgQuantity: data.quantiteMoyenne,
          maxCrypto: data.cryptoMaxQuantite,
          minCrypto: data.cryptoMinQuantite,
        });
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn('Failed to fetch stats from backend, using demo data:', error);
      setStats({
        totalCount: mockStats.nombreTotal,
        totalQuantity: mockStats.quantiteTotale,
        avgQuantity: mockStats.quantiteMoyenne,
        maxCrypto: mockStats.cryptoMaxQuantite,
        minCrypto: mockStats.cryptoMinQuantite,
      });
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ label, value, icon: Icon, trend }: any) => (
    <div className="bg-card rounded-lg p-4 border border-border hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-foreground mt-2">{value}</p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
          {trend > 0 ? (
            <TrendingUp className="w-4 h-4 text-green-600" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-600" />
          )}
          <span>{Math.abs(trend)}% from last month</span>
        </div>
      )}
    </div>
  );

  if (loading && !stats) {
    return (
      <header className="bg-background border-b border-border">
        <div className="container py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-secondary rounded-lg h-24 animate-pulse" />
            ))}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-background border-b border-border">
      <div className="container py-6">
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-foreground">Portfolio Overview</h2>
            {stats && (
              <div className="flex items-center gap-1 px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-xs text-amber-700">Demo Data</span>
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">Track your cryptocurrency holdings</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            label="Total Holdings"
            value={stats?.totalCount || 0}
            icon={TrendingUp}
          />
          <StatCard
            label="Total Quantity"
            value={stats?.totalQuantity?.toFixed(2) || '0.00'}
            icon={TrendingUp}
          />
          <StatCard
            label="Average Quantity"
            value={stats?.avgQuantity?.toFixed(2) || '0.00'}
            icon={TrendingUp}
          />
          <StatCard
            label="Top Holding"
            value={stats?.maxCrypto || 'N/A'}
            icon={TrendingUp}
          />
        </div>
      </div>
    </header>
  );
}
