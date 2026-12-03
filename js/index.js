// 第二个页面的echarts图表
function circleChart(id,data,type) {
    var myChart =  echarts.init(document.getElementById(id));
     let downimg= "data:image/png;base64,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"
	 let upimg ="data:image/png;base64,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"
    let max = 100;
    var option = {        
    title: [
        {
            text:  data,
            show: true,
            x: 'center',
            y: 'center',
            textStyle: {
                color: type=="up"?'#FE4D4D':'#00F7DD',
                fontSize: 18,
            },
        },
    ],
    graphic: {
        elements: [
            {
                type: "image",
                z: 4,
                style: {
                    image:type == 'up' ? upimg : downimg,
                    width: 10,
                    height: 13
                },
                left: 'center',
                top: '32%'
            }
            
        ]
    },
    polar: {
        center: ['50%', '50%'],
        radius: ['78%', '86%'],
    },
    angleAxis: {
        max: max,
        show: false,
    },
    radiusAxis: {
        type: 'category',
        show: true,
        axisLabel: {
            show: false,
        },
        axisLine: {
            show: false,
        },
        axisTick: {
            show: false,
        },
    },
    series: [
        {
            name: '',
            type: 'bar',
            roundCap: true,
            showBackground: true,
            backgroundStyle: {
                color: '#22252f',
            },
            data: [data],
            coordinateSystem: 'polar',
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                        {
                            offset: 0,
                            color: '#005DCF',
                        },
                        {
                            offset: 1,
                            color: '#00CCFF',
                        },
                    ]),
                },
            },
        },
        {
            name: '',
            type: 'gauge',
            radius: '70%',
            startAngle: 314,
            axisLine: {
                lineStyle: {
                    color: [
                        [
                            1,
                            new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: 'rgba(0, 182, 253, .2)',
                                },
                                
                                {
                                    offset: 0.5,
                                    color: 'rgba(0, 182, 253, .2)',
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(0, 182, 253, .2)',
                                },
                            ]),
                        ],
                    ],
                    width: 1,
                },
            },
            axisLabel: {
                show: false,
            },
            axisTick: {
                show: false,
            },
            splitLine: {
                show: false,
            },
            itemStyle: {
                show: false,
            },
            detail: {
                show: false,
            },
            data: [],
            pointer: {
                show: false,
            },
        },
    ],
};
    myChart.setOption(option);
    window.onresize = myChart.resize;
    window.addEventListener("resize", function() {
        myChart.resize()
    })
}
circleChart('circle-chart',80.5, 'up')
circleChart('circle-chart1',40.5, 'down')
circleChart('circle-chart2',80.5, 'up')
circleChart('circle-chart3',40.5, 'down')

function SecondPage2chart() {
    var data = {
        first: [
            [50, 10, 22, 14, 45, 38, 61, 70, 80]
        ],
        second: [
            [40, 30, 50, 53, 75, 60, 22, 15, 40],
            [22, 42, 67, 13, 45, 40, 14, 65, 78],
            [10, 15, 43, 37, 45, 20, 23, 55, 42],
        ]
    }
    var myChart =  echarts.init(document.getElementById('single-line-chart'));
    var option = {
        title: {
            text: "万/小时",
            left: "18px",
            top: "0",
            textStyle: {
                color: "#fff",
                fontSize: 12,
                fontWeight: '400'
            }
        },
        color: ['#00f1de'],
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
	            var result = params[0].name + '<br>';
	            params.forEach(function(item) {
	                result += '<span style="display:inline-block;margin-right:5px;border-radius:10px;width:9px;height:9px;background-color:' + item.color + '"></span>';
	                result += item.seriesName + ": " + '<span class="growth">' + item.data + "万/小时</span><br>"	                               
	            });
	            return result;
	        },
            axisPointer: {
                lineStyle: {
                    color: '#fff'
                }
            },
        },
        grid: {
            left: '5%',
            right: '5%',
            top: '22%',
            bottom: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['08:43', '08:43', '08:43', '08:43', '08:43', '08:43', '08:43', '08:43'],
            splitLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLine: {
                show: false
            },
            axisLabel: {
                color: "#999"
            },
        },
        yAxis: {
            type: 'value',
            // max: max_value>=100? max_value + 100: max_value+10,
            // max: max_value > 100 ? max_value * 2 : max_value + 10,
            // interval: 10,
            // nameLocation: "center",
            axisLabel: {
                color: '#999',
                textStyle: {
                    fontSize: 12
                },
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#32346c'
                }
            },
            axisTick: {
                show: false
            },
            axisLine: {
                show: false
            },
        },
        series: [
            {
                name: '',
                type: 'line',
                smooth: true,
                data: data.first[0]
            },
            {
                name: '',
                type: 'line',
                smooth: true,
                color: ['#73A0FA'],
                data: data.first[1]
            },
            {
                name: '',
                type: 'line',
                smooth: true,
                color: [ '#FFB761'],
                data: data.first[2]
            },
        ],
        "dataZoom": [{
            "show": true,
            "height": 20,
             bottom: 5,
             filterMode: 'empty',
            "start": 0,
            "end": 100,
            handleIcon: 'path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z',
            handleSize: '110%',
            handleStyle:{
                color:"#04d5c0",       
            },
            textStyle:{
                color:"#fff"
            },
               borderColor:"#04d5c0"                   
        }, {
            "type": "inside",
            "show": true,
            "height": 15,
            "start": 1,
            "end": 35
        }],
    };
    myChart.setOption(option);
    window.onresize = myChart.resize;
    window.addEventListener("resize", function() {
        myChart.resize()
    })
    // echart tab切换
    $(".chart-nav li").click(function(e) {
        e.preventDefault()
        $(".chart-nav li").removeClass('active')
        $(this).addClass("active").siblings().removeClass("active")
        var arr = data[$(this).attr("data_type")]
        option.series[0].data = arr[0]
        option.series[1].data = arr[1]
        option.series[2].data = arr[2]
        myChart.setOption(option)
    }) 
}
// 第三个页面的echarts列表
function e1() {
        var myChart =  echarts.init(document.querySelector('#main'));
        var option = {
        tooltip: {
            show: 'true',
            trigger: 'axis',
            axisPointer: { //去掉移动的指示线
                type: 'none'
            },
            backgroundColor: 'rgba(0,0,0,0.7)', // 背景
            padding: [8, 10], //内边距
            extraCssText: 'box-shadow: 0 0 3px rgba(255, 255, 255, 0.4);', //添加阴影
            formatter: params => {
                let rander = params.map(item => `<div>${'大型通道'}: ${item.value}</div><div>${'已使用通道数'}: ${50}</div><div>${'通道使用率'}: ${item.value}%</div>`).join('')
                return rander   
            }
        },
        grid: {
            top: '8%',
            right: '1%',
            left: '1%',
            bottom: '6%',
            containLabel: true,
        },
        xAxis: [{
            data: ['总任务', '小型通道', ' 中型通道', '大型通道', '备用通道'],
            axisLine: {
              show:false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                interval:0,  
                margin: 10,
                color: '#e2e9ff',
                textStyle: {
                    fontSize: 14
                },
            },         
        },
        {
            type: 'category',
            show: true,
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                interval:0,  
                margin: 10,
                color: '#e2e9ff',
                textStyle: {
                    fontSize: 14
                },
            },
            data: [100, 100, 100, 100, 100]
        }
    ],
        yAxis: [{
            max: 100,
            axisLine: {
                show:false
              },
              axisTick: {
                  show: false
                },
          type: 'value',
            axisLabel: {
                show:false,
                formatter: '{value}',
                color: '#e2e9ff',
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(255,255,255,0.12)'
                }
            }
        }],   
        series: [{
            type: 'bar',
            showBackground: true,
            backgroundStyle: {
                 color: '#002b34',
            },
            barWidth: '20px',
            data: [60, 70, 80, 53, 45, 100],
            itemStyle: {
                normal: {
                    show: true,
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#00FDDD'
                    }, {
                        offset: 1,
                        color: '#00CCDE'
                    }]),
                    borderWidth: 0,
                },
                emphasis: {
                    shadowBlur: 15,
                    shadowColor: 'rgba(105,123, 214, 0.7)'
                }
            },
            label: {
                show: true,
                position: "top",
                distance: 2,
                color: "#fff"
            },    
        }],
        };
        var main = echarts.init(document.getElementById('main')) // 父级自适应布局
        myChart.setOption(option); // 输出结果
        setTimeout(function() {
        window.onresize = function() {
            main.resize()
        }
        }, 200)
        window.addEventListener("resize", function() {
            myChart.resize()
        })
}
// 第四个页面的echarts列表(1)
function e2(id, data){
// 路径配置
var myChart = echarts.init(document.getElementById(id));
var legendName = data.map((item) => {
    return item.name
})
var xLabel = data.map((item) => {
    return item.xLabel
})
const colorList = ["#68f8dc", "#82d72e", "#ed4b4e", "#ef981d", "#3567ff" ]
var seriesData = [];
for(let i in data) {
    seriesData.push(
        {
            name: data[i].name,
            type: 'line',
            symbol: 'circle', // 默认是空心圆（中间是白色的），改成实心圆
            showAllSymbol: true,
            symbolSize: 0,
            smooth: true,
            lineStyle: {
                normal: {
                    width: 2,
                },
            },
            tooltip: {
                show: true
            },
            data: data[i].value
        },
    )
}
var option = {
    tooltip: {
        trigger: 'axis',
        backgroundColor:'rgba(42, 44, 47, 0.9)',
        borderWidth: 0,
        textStyle: {
            color: "#fff",
        },
        axisPointer: {
            lineStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [{
                        offset: 0,
                        color: 'rgba(126,199,255,0)' // 0% 处的颜色
                    }, {
                        offset: 0.5,
                        color: 'rgba(126,199,255,1)' // 100% 处的颜色
                    }, {
                        offset: 1,
                        color: 'rgba(126,199,255,0)' // 100% 处的颜色
                    }],
                    global: false // 缺省为 false
                }
            },
        },
    },
    legend: {
        align: "left",
        top: "5%",
        type:'plain',
        textStyle:{
            color:'#fff',
            fontSize:12
        },
        // icon:'rect',
        itemGap:35,
        itemWidth:40,
        itemHeight:3,
        icon:'path://M0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z',
        data: legendName
    },
    grid: {
        left: '5%',
        right: '5%',
        top: '22%',
        bottom: '12%',
        containLabel: true
    },
    xAxis: [{
        type: 'category',
        boundaryGap: false,
        axisLine: { //坐标轴轴线相关设置。数学上的x轴
            show: false,
            lineStyle: {
                color: '#233653'
            },
        },
        axisLabel: { //坐标轴刻度标签的相关设置
            textStyle: {
                color: '#556165',
                fontSize: 12
            },
        },
        splitLine: {
            show: false,
            lineStyle: {
                color: '#192a44'
            },
        },
        axisTick: {
            show: false,
        },
        data: xLabel
    }],
    yAxis: [{
        nameTextStyle: {
            color: "#fff",
            fontSize: 12,
        },
        splitLine: {
            show: true,
            lineStyle: {
                color: '#32346c'
            },
        },
        axisLabel: {
            show: true,
            textStyle: {
                color: '#556165',
            },
        },
        axisTick: {
            show: false,
        },
        axisLine: {
            show: false
        }
    }],
color: colorList,
series: seriesData,
"dataZoom": [{
    "show": true,
    "height": 20,
     bottom: 5,
     filterMode: 'empty',
    "start": 0,
    "end": 100,
    handleIcon: 'path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z',
    handleSize: '110%',
    handleStyle:{
        color:"#04d5c0",       
    },
    textStyle:{
        color:"#fff"
    },
       borderColor:"#04d5c0"                   
}, {
    "type": "inside",
    "show": true,
    "height": 15,
    "start": 1,
    "end": 35
}],
};
var chartsArr = []
myChart.setOption(option); // 输出结果
chartsArr.push(myChart)
setTimeout(function() {
    window.addEventListener("resize", function() {
        for(var i = 0; i < chartsArr.length; i++) {
            chartsArr[i].resize()
        }
     })
}, 200)

}
const data = [
    {name:'吉利', value: ["60", "0", "210", "175", "425", "380","600", "60"], xLabel: "3.33:09"},
    {name:'奥迪', value: ["800", "485", "610", "400", "720", "550", "800", "360"], xLabel: "3.33:11"},
    {name:'大众', value: ["200", "400", "300", "100", "690", "50", "400", "200"], xLabel: "3.33:13"},
    {name:'凯迪拉克', value: ["380", "560", "480", "455", "300", "570", "500", "520"], xLabel: "3.33:15"},
    {name:'福特', value: ["80", "200", "225", "800", "570", "230", "150", "180"], xLabel: "3.33:17"},

    {xLabel: "3.33:19"},
    {xLabel: "3.33:21"},
    {xLabel: "3.33:23"},
]
const data1 = [
    {name:'吉利', value: ["30", "10", "22", "10", "15", "38", "21", "30"], xLabel: "3.33:09"},
    {name:'奥迪', value: ["10", "38", "22", "40", "32", "21", "19","30"], xLabel: "3.33:11"},
    {name:'大众', value: ["20", "40", "29", "24", "39", "30", "39","20"], xLabel: "3.33:13"},
    {name:'凯迪拉克', value: ["35", "17", "19", "38", "29", "23", "40","10"], xLabel: "3.33:15"},
    {name:'福特', value: ["10", "17", "29", "28","39","23","10","10"], xLabel: "3.33:17"},
    {xLabel: "3.33:19"},
    {xLabel: "3.33:21"},
    {xLabel: "3.33:23"},
]
e2('main1', data)
e2('main2', data)
e2('main3', data1)
window.addEventListener("load", function() {
    SecondPage2chart()
    e1()
})
// 时间插件
$('input[name="config-demo"]').daterangepicker({
    timePicker: true, //显示时间
    timePicker24Hour: true, //时间制
    startDate: moment().hours(0).minutes(0).seconds(0), //设置开始日期
    "opens": "left",
    ranges: {
     // '今天': [moment(), moment()],
     '昨天': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
     '上周': [moment().subtract(6, 'days'), moment()],
     '前30天': [moment().subtract(29, 'days'), moment()],
     '本月': [moment().startOf('month'), moment().endOf('month')],
     '上月': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
    },
    showWeekNumbers: true,
    locale: {
     applyLabel: '确定', //确定按钮文本
     cancelLabel: '取消', //取消按钮文本
     customRangeLabel: '自定义',
     daysOfWeek: ['日', '一', '二', '三', '四', '五', '六'],
     monthNames: ['一月', '二月', '三月', '四月', '五月', '六月',
      '七月', '八月', '九月', '十月', '十一月', '十二月'
     ],
    },
   }, 
   $('input[name="config-demo"]').on('apply.daterangepicker', function(ev, picker) {
    $(this).val(picker.startDate.format('YYYY-MM-DD') +' - '+picker.endDate.format('YYYY-MM-DD'));
     }),
    $('input[name="config-demo"]').on('cancel.daterangepicker', function(ev, picker) {
    $(this).val('');
     }),
     );