export interface AnalyticsSummary {
  rows: number;
  columns: string[];
}

export interface KPIObject {
  [key: string]: number | string;
}

export interface ChartDataPoints {
  type: 'line' | 'bar' | 'area' | 'scatter' | 'pie';
  title: string;
  x: (string | number)[];
  y: (string | number)[];
}

export interface AnalyticsData {
  summary: AnalyticsSummary;
  kpis: KPIObject;
  insights: string[];
  graphs: ChartDataPoints[];
  forecast: number[];
}

export interface ChartDataItem {
  name: string | number;
  value: number;
  [key: string]: string | number;
}
