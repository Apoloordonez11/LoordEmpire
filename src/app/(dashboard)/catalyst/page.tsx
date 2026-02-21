'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

const data = [
  { name: 'Node A', value: 400 },
  { name: 'Node B', value: 300 },
  { name: 'Node C', value: 200 },
  { name: 'Node D', value: 278 },
  { name: 'Node E', value: 189 },
];

function CatalystDashboard() {
  return (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-bold text-foreground mb-2">Catalyst Manifold</h1>
      <p className="text-foreground/80 mb-8 font-inter">Shape the data flow. Visualize the network.</p>

      <Card className="bg-background/80 border-chart-2/50">
        <CardHeader>
          <CardTitle className="text-chart-2">Data Node Throughput</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}


export default function CatalystPage() {
    const { loading } = useAuthGuard('catalyst');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Catalyst...</div>;
    }

    return <CatalystDashboard />;
}
