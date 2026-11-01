import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { Chart, ChartConfiguration, ChartData } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  imports: [BaseChartDirective],
  selector: 'vira-telemtry-chart',
  styleUrl: './telemtry-chart.css',
  templateUrl: './telemtry-chart.html',
})
export class TelemtryChart {
  chartData: ChartData<'line'> = {
    labels: [
      "24 مهر",
      "25 مهر",
      "26 مهر",
      "27 مهر",
      "28 مهر",
      "29 مهر",
      "30 مهر",
      "1 شهریور",
      "2 شهریور",
      "3 شهریور",
      "4 شهریور",
    ],
    datasets: [
      {
        label: 'مصرف',
        data: [12, 19, 14, 22, 27],
        borderColor: '#4f46e5',
        tension: 0.3,
      },
    ],
  };

  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };
}
