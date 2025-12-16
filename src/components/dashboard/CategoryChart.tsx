import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const categoryData = [
  { name: 'Quality', count: 32, color: 'hsl(217, 91%, 60%)' },
  { name: 'Downtime', count: 28, color: 'hsl(0, 84%, 60%)' },
  { name: 'Safety', count: 15, color: 'hsl(38, 92%, 50%)' },
  { name: 'Cost', count: 42, color: 'hsl(142, 76%, 46%)' },
  { name: 'Energy', count: 21, color: 'hsl(280, 68%, 60%)' },
];

export function CategoryChart() {
  return (
    <div className="glass-card p-4 h-[320px]">
      <h3 className="font-semibold mb-4">Kaizen by Category</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={categoryData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 22%)" />
          <XAxis type="number" stroke="hsl(215, 20%, 65%)" />
          <YAxis
            type="category"
            dataKey="name"
            stroke="hsl(215, 20%, 65%)"
            width={70}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(222, 47%, 14%)',
              border: '1px solid hsl(217, 33%, 22%)',
              borderRadius: '8px',
            }}
          />
          <Bar
            dataKey="count"
            fill="hsl(174, 72%, 46%)"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
