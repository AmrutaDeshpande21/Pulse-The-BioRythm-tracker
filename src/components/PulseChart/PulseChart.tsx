import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './PulseChart.module.css';

interface PulseChartProps {
  data: Array<{ date: string; value: number }>;
}

const PulseChart: React.FC<PulseChartProps> = ({ data }) => {
  return (
    <div className={styles.chartContainer}>
      <h2 className={styles.chartTitle}>BioRhythm Data</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#00FFFF" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PulseChart;