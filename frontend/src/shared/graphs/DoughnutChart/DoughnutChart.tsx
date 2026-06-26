import {
	Chart as ChartJS,
	ArcElement,
	Legend,
	Tooltip,
	type ChartData,
	type ChartOptions,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import "./DoughnutChart.css";

ChartJS.register(ArcElement, Tooltip, Legend);

type DoughnutChartProps = {
	data: ChartData<"doughnut">;
};

const options: ChartOptions<"doughnut"> = {
	responsive: true,
	cutout: "60%",
	plugins: {
		legend: {
			display: false,
		},
	},
};

const DonutChart = ({ data }: DoughnutChartProps) => {
	return <Doughnut data={data} options={options} />;
};

export default DonutChart;
