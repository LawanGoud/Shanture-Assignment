import React from 'react';
import ReactECharts from 'echarts-for-react';
export default function ChartCard({ title, series, categories }){
  const option = {
    title: { text: title, textStyle:{ color:'#e6e8eb' } },
    tooltip: { trigger:'axis' },
    xAxis: { type:'category', data:categories, axisLine:{ lineStyle:{ color:'#3b445a' } } },
    yAxis: { type:'value', axisLine:{ lineStyle:{ color:'#3b445a' } } },
    series: [{ name:title, type:'line', data:series, smooth:true, areaStyle:{ opacity:0.1 } }],
    grid: { left:40, right:20, top:50, bottom:30 }
  };
  return <div className="card"><ReactECharts option={option} style={{height:320}}/></div>;
}
