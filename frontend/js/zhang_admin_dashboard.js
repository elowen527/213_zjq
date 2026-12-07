// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台仪表盘：统计卡片 + ECharts 饼图 / 柱状图（数据均来自接口）
 */
(function () {
  'use strict';

  if (!zhangAdminGuard()) {
    return;
  }
  zhangAdminLayout('dashboard');

  var zhangPieChart = echarts.init(document.getElementById('zhang_chart_pie'));
  var zhangBarChart = echarts.init(document.getElementById('zhang_chart_bar'));

  var zhangPalette = ['#ff2d51', '#ff7a45', '#7a52e0', '#2196f3', '#f5a623', '#1faf7c'];

  function zhangRenderPie(zhangData) {
    zhangPieChart.setOption({
      color: zhangPalette,
      tooltip: { trigger: 'item', formatter: '{b}：{c} 场（{d}%）' },
      legend: { bottom: 0, icon: 'circle', itemWidth: 9, itemHeight: 9, textStyle: { color: '#5c5c66' } },
      series: [{
        type: 'pie',
        radius: ['42%', '68%'],
        center: ['50%', '44%'],
        itemStyle: { borderColor: '#fff', borderWidth: 2, borderRadius: 6 },
        label: { formatter: '{b}\n{c} 场', color: '#5c5c66', fontSize: 12 },
        data: zhangData.map(function (zhangItem) {
          return { name: zhangItem.name, value: Number(zhangItem.value) };
        })
      }]
    });
  }

  function zhangRenderBar(zhangTrend) {
    zhangBarChart.setOption({
      color: ['#ff2d51', '#7a52e0'],
      tooltip: { trigger: 'axis' },
      grid: { left: 46, right: 54, top: 40, bottom: 34 },
      legend: { top: 4, right: 10, icon: 'roundRect', itemWidth: 12, itemHeight: 6, textStyle: { color: '#5c5c66' } },
      xAxis: {
        type: 'category',
        data: zhangTrend.map(function (zhangItem) { return zhangItem.date; }),
        axisLine: { lineStyle: { color: '#e5e6ec' } },
        axisLabel: { color: '#9a9aa5' }
      },
      yAxis: [
        {
          type: 'value',
          name: '订单数',
          nameTextStyle: { color: '#9a9aa5' },
          splitLine: { lineStyle: { color: '#f1f2f5' } },
          axisLabel: { color: '#9a9aa5' }
        },
        {
          type: 'value',
          name: '金额',
          nameTextStyle: { color: '#9a9aa5' },
          splitLine: { show: false },
          axisLabel: { color: '#9a9aa5' }
        }
      ],
      series: [
        {
          name: '订单数',
          type: 'bar',
          barWidth: 22,
          itemStyle: { borderRadius: [6, 6, 0, 0] },
          data: zhangTrend.map(function (zhangItem) { return zhangItem.count; })
        },
        {
          name: '成交金额',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 7,
          lineStyle: { width: 3 },
          areaStyle: { opacity: 0.08 },
          data: zhangTrend.map(function (zhangItem) { return zhangItem.amount; })
        }
      ]
    });
  }

  async function zhangLoadStat() {
    var zhangResult = await zhangFetch('/api/admin/stat/overview');
    if (zhangResult.code !== 0) {
      zhangToast(zhangResult.msg, 'error');
      return;
    }
    var zhangData = zhangResult.data;
    document.getElementById('zhang_stat_show').textContent = zhangData.showCount;
    document.getElementById('zhang_stat_user').textContent = zhangData.userCount;
    document.getElementById('zhang_stat_order').textContent = zhangData.orderCount;
    document.getElementById('zhang_stat_amount').innerHTML =
      '<em>¥</em>' + Number(zhangData.totalAmount).toLocaleString('zh-CN');

    zhangRenderPie(zhangData.categoryStat || []);
    zhangRenderBar(zhangData.orderTrend || []);
  }

  window.addEventListener('resize', function () {
    zhangPieChart.resize();
    zhangBarChart.resize();
  });

  zhangLoadStat();
})();
