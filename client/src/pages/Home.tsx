import { DashboardLayout } from '@/components/DashboardLayout';
import { CryptoTable } from '@/components/CryptoTable';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';
import { mockCryptos } from '@/lib/mockData';

/**
 * Home - Main dashboard page
 * 
 * Design: Modern Fintech Minimalism
 * - Portfolio overview with stats
 * - Holdings table with CRUD operations
 * - Portfolio distribution chart
 * - Clean, professional layout
 */
export default function Home() {
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChartData();
  }, []);

  const fetchChartData = async () => {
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
        const chartData = data.map((crypto: any) => ({
          name: crypto.symbole,
          quantity: parseFloat(crypto.quantiteDetenue.toFixed(2)),
        }));
        setChartData(chartData);
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn('Failed to fetch chart data from backend, using demo data:', error);
      const chartData = mockCryptos.map((crypto) => ({
        name: crypto.symbole,
        quantity: parseFloat(crypto.quantiteDetenue.toFixed(2)),
      }));
      setChartData(chartData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Main Holdings Table */}
        <CryptoTable />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Portfolio Distribution Chart */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Portfolio Distribution</h3>
            {loading ? (
              <div className="h-80 bg-secondary rounded animate-pulse" />
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--foreground)" />
                  <YAxis stroke="var(--foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: `1px solid var(--border)`,
                      borderRadius: '0.5rem',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                  <Legend />
                  <Bar dataKey="quantity" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-80 flex items-center justify-center text-muted-foreground">
                No data available
              </div>
            )}
          </div>

          {/* Quick Stats Card */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <h3 className="text-lg font-bold text-foreground">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Assets</span>
                <span className="text-lg font-bold text-foreground">{chartData.length}</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Quantity</span>
                <span className="text-lg font-bold text-foreground font-mono">
                  {chartData.reduce((sum, item) => sum + item.quantity, 0).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Average Quantity</span>
                <span className="text-lg font-bold text-foreground font-mono">
                  {chartData.length > 0
                    ? (chartData.reduce((sum, item) => sum + item.quantity, 0) / chartData.length).toFixed(2)
                    : '0.00'}
                </span>
              </div>
              <div className="pt-2">
                <p className="text-xs text-muted-foreground">
                  Last updated: {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
