import {
  Bar
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function BarChart({ analytics = [] }) {

  const data = {
    labels: analytics?.map((item) => item.category),

    datasets: [
      {
        label: "Expenses",
        data: analytics?.map((item) => item.total),
        backgroundColor: "#3b82f6",
      },
    ],
  };

  
}

export default BarChart;