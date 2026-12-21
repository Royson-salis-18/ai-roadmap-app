import { Radar } from 'react-chartjs-2';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';

export default function StatsDashboard({ radarData, heatData, points, streak }) {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Radar data={radarData}/>
      <CalendarHeatmap
        startDate={new Date(new Date().setFullYear(new Date().getFullYear()-1))}
        endDate={new Date()}
        values={heatData}
        classForValue={v => v.count ? "bg-emerald-500" : "bg-slate-100"}
      />
      <div className="col-span-2 mt-4 flex items-center justify-between bg-gray-900 text-white rounded p-4">
        <span>🔥 Streak: {streak} days</span>
        <span>⭐ Points: {points}</span>
      </div>
    </div>
  );
}
