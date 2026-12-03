let piegEchart1 = echarts.init(document.getElementById('pie-g1'));
function initPieChart1(xq) {

    let option = {
        series: [{
            type: 'liquidFill',
            data: [xq, xq],
            color: ['#FF7B33','rgba(255, 123, 51, .15)'],
            center: ['50%', '50%'],
            radius: '80%',
            label: {
                normal: {
                    show:false,
                    color: '#ffffff',
                    fontSize: 16,
                    formatter: function(param) {
                        return (Math.floor(param.value * 10000) / 100);
                    },
                }
            },
            itemStyle: {
                normal: {
                    shadowBlur: 0
                }
            },
            backgroundStyle: {
                color: 'rgba(4,24,74,0)',
            },
            outline: {
                borderDistance: 0,
                itemStyle: {
                    borderWidth: 1,
                    borderColor: '#FF7B33',
                    shadowBlur: '50',
                    shadowColor: 'rgba(178, 246, 249, 0.5)'
                }
            }
        }]
    }
    piegEchart1.setOption(option);
}
let piegEchart2 = echarts.init(document.getElementById('pie-g2'));
function initPieChart2(xq) {
   
    let option = {
        series: [{
            type: 'liquidFill',
            data: [xq, xq],
            color: ['rgba(51, 150, 255, .15)','#3396FF',],
            center: ['50%', '50%'],
            radius: '80%',
            label: {
                normal: {
                    show:false,
                    textStyle: {
                        color: '#ffffff',
                        insideColor: 'yellow',
                        fontSize: 16
                    }
                }
            },
            itemStyle: {
                normal: {
                    shadowBlur: 0
                }
            },
            backgroundStyle: {
                color: 'rgba(4,24,74,0)',
            },
            outline: {
                borderDistance: 0,
                itemStyle: {
                    borderWidth: 1,
                    borderColor: '#3396FF',
                    shadowBlur: '50',
                    shadowColor: 'rgba(7, 103, 255, 0.3)'
                }
            }
        }]
    }
    piegEchart2.setOption(option);  
}
initPieChart1(0.3551)
initPieChart2(0.3551)
let arr = [{total: "1.54", name: "2021-03-13 18"},
{total: "2.41", name: "2021-03-13 19"},
{total: "3.54", name: "2021-03-13 20"},
{total: "10.78", name: "2021-03-13 21"},
{total: "1.64", name: "2021-03-13 22"},
{total: "1.54", name: "2021-03-13 23"},
{total: "5.48", name: "2021-03-14 00"}]
let informationChart = echarts.init(document.getElementById('informationChart'));
function initinformationChart(v) {
    var x=[];
    var y=[];
    for (var i = 0; i < v.length; i++) {
        x.push(v[i].name);
        y.push(v[i].total)
    }

    let option = {
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            show: false
        },
        grid: {
            left: '5%',
            right: '12%',
            top: '15%',
            bottom: '8%',
            containLabel: true
        },
        xAxis: [{
            type: 'category',
            axisLine: { //坐标轴轴线 默认 true,
                show: false
            },
            axisTick: { //坐标轴刻度
                show: false,
                lineStyle: {
                    color: '#9AA1BD',
                    width: 1,
                    type: 'solid'
                }
            },
            axisLabel: { //坐标轴刻度标签
                show: true,
                // interval: 4,
                color: '#9AA1BD',
                formatter: function (params) {
                    return params.split(' ')[0] + '\n' + params.split(' ')[1]
                }
            },
            boundaryGap: false,
            data: x,
    
        }],
        yAxis: [{
            type: 'value',
            axisLine: { //坐标轴轴线 默认 true,
                show: false
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#EEEEEE',
                    width: 1,
                    type: 'solid'
                }
            },
            axisTick: { //坐标轴刻度
                show: false
            },
            axisLabel: { //坐标轴刻度标签
                show: true,
                color: '#9AA1BD'
            },
        }],
    
        series: [{
            name: '热度趋势',
            type: 'line',
            smooth: true,
            showAllSymbol: true,
            symbol: 'emptyCircle',
            symbolSize: 6,
            data: y,
            markPoint: {
                data: [{
                    type: 'max',
                    name: '最大值',
                    symbolSize: 0.1,
                    label: {
                        normal: {
                            show: true,
                            position: 'top',
                            formatter: '{c}',
                            borderRadius: 30,
                            distance: 5,
                            padding: [6, 10],
                            backgroundColor: '#FF7B33',
                            // borderColor: '#FF7B33',
                            // borderWidth: 1,
                            textStyle: {
                                fontSize: '12',
                                color: '#ffffff',
                            }
                        }
                    }
                }]
            },
    
            itemStyle: {
                normal: {
                    color: '#FF7B33'
                }
            },
            lineStyle: {
                normal: {
                    color: '#FF7B33',
                    width: 3,
                    type: 'solid'
                }
            },
            smooth: false,
            markLine: {
                silent: true,
                symbol: 'none',
                symbolSize: 6,
                data: [{
                    type: 'average',
                    name: '热度均值',
    
                }],
                precision: 2,
                label: {
                    normal: {
                        position: "end",
                        show: true,
                        color: '#3396FF',
    
                    }
                },
                lineStyle: {
                    normal: {
                        color: '#3396FF',
                        width: 3,
                    }
                }
            },
        }
        ]
    };
    // var opt = $.extend(true, {}, option);
    // var x=[];
    // var y=[];
    // for (var i = 0; i < v.length; i++) {
    //     opt.xAxis[0].data[i] = v[i].name;
    //     x.push(v[i].name);
    //     opt.series[0].data[i] = v[i].total;
    //     y.push(v[i].total)
    // }
    informationChart.setOption(option); 
}
initinformationChart(arr)
let pieEchartend = echarts.init(document.getElementById('pieEchartend'));
function initpieEchartend() {
   
    let option = {
        tooltip: {
            trigger: 'item',
            formatter: "{b} : {d}% <br/> {c}"
        },
        legend: {
            show: true,
            orient: 'vertical',
            right: 0,
            itemHeight: 10,
            itemWidth: 14,
            align: 'auto',
            textStyle: {
                fontSize: 10,
                color: '#666'
            }
        },
        series: [{
            type: 'pie',
            radius: ['50%', '65%'],
            center: ['50%', '50%'],
            color: ['#2F71D6', '#858DA6', '#EF5E5F'],
            data: [{
                value: 335,
                name: '非敏感'
            },
                {
                    value: 310,
                    name: '中性'
                },
                {
                    value: 310,
                    name: '敏感'
                }
            ],
            labelLine: {
                normal: {
                    show: true,
                    length: 8,
                    length2: 8,
                    lineStyle: {
                        width: 2
                    }
                }
            },
            label: {
                normal: {
                    formatter: '{b}\n{d}%\n({c})',
                    textStyle: {
                        fontSize: 12
                    }
                }
            }
        }]
    };
    pieEchartend.setOption(option); 
}
initpieEchartend()
let lineEchartend = echarts.init(document.getElementById('lineEchartend'));
function initlineEchartend() {
  
    let option = {
        grid: {
            top: 35,
            bottom: 15,
            left:15,
            right:15,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['新闻', '政务', '报刊'],
            axisLine: {
                show: false
            },
            axisTick: {
                show: false,
            },
            axisLabel: {
                show: true,
                interval: 0,
                color: '#8F8F8F',
                fontSize: 12,
            }
        },
        yAxis: [{
            name: '',
            type: 'value',
            nameTextStyle: {
                fontSize: 8,
                color: '#fff'
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                show: true,
                color: '#8F8F8F',
                fontSize: 12,
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#EEEEEE',
                    width: 1,
                    type: 'solid'
                }
            },
        }],
        legend: {
            show: false,
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'line',
                lineStyle: {
                    opacity: 0
                }
            }
        },
        series: [{
            name: '',
            type: 'bar',
            barWidth: 20,
            label: {
                normal: {
                    show: true,
                    position: 'top',
                    color: '#666'
                }
            },
            itemStyle: {
                normal: {
                    color: {
                        
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: '#D9E4F8',
                        },
                            {
                                offset: 1,
                                color: '#2F71D6',
                            },
                        ]
                    }
                },
            },
            data: [120, 132, 100],
        }],
    }
    lineEchartend.setOption(option); 
}
initlineEchartend()
//重新定义所有图表自适应容器大小
setTimeout(function() {
	window.onresize = function() {
		piegEchart1.resize();
		piegEchart2.resize();
		informationChart.resize();
		pieEchartend.resize();
		lineEchartend.resize();
	    
	}

});