import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const typeData = [
  { name: 'Flow Kaizen', value: 45, color: 'hsl(174, 72%, 46%)' },
  { name: 'Process Kaizen', value: 93, color: 'hsl(217, 91%, 60%)' },
];

export function TypeSplitChart() {
  return (
    <div className="glass-card p-4 h-[320px]">
      <h3 className="font-semibold mb-4">Flow vs Process Kaizen</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={typeData}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {typeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(222, 47%, 14%)',
              border: '1px solid hsl(217, 33%, 22%)',
              borderRadius: '8px',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
