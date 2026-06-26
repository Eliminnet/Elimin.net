import {
	Chart as ChartJS,
	Tooltip,
	Legend,
	RadialLinearScale,
	ArcElement,
	LogarithmicScale,
	type ChartData,
	type ChartOptions,
} from "chart.js";
import { PolarArea } from "react-chartjs-2";

import "./PolarChart.css";

ChartJS.register(
	Legend,
	Tooltip,
	RadialLinearScale,
	ArcElement,
	LogarithmicScale,
);

type PolarChartProps = {
	data: ChartData<"polarArea">;
};

const options: ChartOptions<"polarArea"> = {
	responsive: true,
	scales: {
		r: {
			beginAtZero: true,
			ticks: {
				display: false,
			},
			grid: {
				color: "#444a6f",
			},
		},
	},
	plugins: {
		legend: {
			display: false,
		},
	},
};

const PolarChart = ({ data }: PolarChartProps) => {
	const transformedData = {
		...data,
		datasets: data.datasets.map((ds) => ({
			...ds,
			data: ds.data.map((val) => (val <= 0 ? 0 : Math.log10(val))),
		})),
	};

	console.log(transformedData.datasets[0].backgroundColor);

	return <PolarArea data={transformedData} options={options} />;
};

export default PolarChart;
