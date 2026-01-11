import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { AdminAnalyticsService } from '../../../services/admin-analytics.service';

@Component({
  selector: 'app-charts',
  templateUrl: './charts.html',
  styleUrls: ['./charts.css']
})
export class ChartsComponent implements AfterViewInit {

  constructor(private analytics: AdminAnalyticsService) {}

  ngAfterViewInit(): void {
    this.analytics.getMonthlySales().subscribe(data => {
      this.drawChart('monthlyChart', 'Monthly Revenue', data);
    });

    this.analytics.getTopBooks().subscribe(data => {
      this.drawChart('booksChart', 'Top Selling Books', data);
    });

    this.analytics.getCategorySales().subscribe(data => {
      this.drawChart('categoryChart', 'Category Sales', data);
    });

    this.analytics.getOrderStatus().subscribe(data => {
      this.drawChart('statusChart', 'Order Status', data);
    });
  }

  drawChart(id: string, label: string, data: any[]): void {
    const canvas = document.getElementById(id) as HTMLCanvasElement;
    if (!canvas) return;

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: data.map(d => d[0]),
        datasets: [{
          label: label,
          data: data.map(d => d[1])
        }]
      }
    });
  }
}
