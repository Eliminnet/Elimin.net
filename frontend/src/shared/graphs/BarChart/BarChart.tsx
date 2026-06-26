import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	Title,
	Tooltip,
	Legend,
	type ChartData,
	type ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import "./BarChart.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type BarChartProps = {
	data: ChartData<"bar">;
};

const options: ChartOptions<"bar"> = {
	responsive: true,
	maintainAspectRatio: false,
	indexAxis: "y" as const,
	scales: {
		y: {
			display: false,
		},
		x: {
			beginAtZero: true,
			grid: {
				display: false,
			},
			border: {
				display: false,
			},
			ticks: {
				display: false,
			},
		},
	},
	plugins: {
		legend: {
			display: false,
		},
		tooltip: {
			xAlign: "left",
		},
	},
};

const BarChart = ({ data }: BarChartProps) => {
	return <Bar data={data} options={options}></Bar>;
};

export default BarChart;
