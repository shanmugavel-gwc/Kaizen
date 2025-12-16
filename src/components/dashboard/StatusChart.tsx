import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const statusData = [
  { name: 'New', value: 12, color: 'hsl(217, 91%, 60%)' },
  { name: 'Under Review', value: 8, color: 'hsl(280, 68%, 60%)' },
  { name: 'Approved', value: 15, color: 'hsl(174, 72%, 46%)' },
  { name: 'In Progress', value: 23, color: 'hsl(38, 92%, 50%)' },
  { name: 'Implemented', value: 18, color: 'hsl(142, 76%, 46%)' },
  { name: 'Verified', value: 10, color: 'hsl(142, 76%, 36%)' },
  { name: 'Standardized', value: 7, color: 'hsl(262, 83%, 58%)' },
  { name: 'Closed', value: 45, color: 'hsl(215, 20%, 45%)' },
];

export function StatusChart() {
  return (
    <div className="glass-card p-4 h-[320px]">
      <h3 className="font-semibold mb-4">Kaizen by Status</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={statusData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {statusData.map((entry, index) => (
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
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            wrapperStyle={{ fontSize: '12px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
