
import {
  Pie
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function PieChart({
  analytics,
  darkMode,
}) {

  const data = {

    labels: analytics.map(
      (item) => item.category
    ),

    datasets: [

      {
        data: analytics.map(
          (item) => item.total
        ),

        backgroundColor: [
          "#3b82f6",
          "#8b5cf6",
          "#22c55e",
          "#f59e0b",
          "#ef4444",
          "#06b6d4",
        ],

        borderWidth: 0,

        hoverOffset: 15,
      },

    ],

  };

  const options = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {

        position: "bottom",

        labels: {

          color: darkMode
            ? "#ffffff"
            : "#000000",

          font: {
            size: 14,
          },

          padding: 20,
        },

      },

      tooltip: {

        backgroundColor: darkMode
          ? "#1e293b"
          : "#ffffff",

        titleColor: darkMode
          ? "#ffffff"
          : "#000000",

        bodyColor: darkMode
          ? "#ffffff"
          : "#000000",

        borderColor: "#3b82f6",

        borderWidth: 1,

        padding: 12,

      },

    },

    cutout: "65%",
  };

  return (

    <div
      className={
        darkMode

          ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-gray-700 w-full h-[520px]"

          : "bg-white p-6 rounded-3xl shadow-2xl border border-gray-200 w-full h-[520px]"
      }
    >

      {/* HEADER */}

      <div className="flex items-center justify-between mb-2">

        <h2
          className={
            darkMode
              ? "text-2xl font-bold text-white"
              : "text-2xl font-bold text-black"
          }
        >
          📊 Expense Distribution
        </h2>

        <span className="bg-cyan-500/20 text-cyan-400 px-4 py-1 rounded-full text-sm font-semibold">
          Analytics
        </span>

      </div>

      {/* PIE CHART */}

      <div className="relative h-[430px] w-full flex items-center justify-center -mt-4">

        <Pie
          data={data}
          options={options}
        />

      </div>

    </div>

  );

}

export default PieChart;