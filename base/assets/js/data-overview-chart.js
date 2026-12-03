function initChart(data, ids) {
    let legend_data = [];
    let login_time_data = [];
    let use_time_data = [];
    let login_time_data_total = 0;
    let use_time_data_total = 0;
    for (let i = 0; i < data.length; i++) {
        login_time_data_total += data[i].frequency
        use_time_data_total += data[i].time
    }
    for (let i = 0; i < data.length; i++) {
        legend_data.push(data[i].name)
        login_time_data.push({
            name: data[i].name,
            value: data[i].frequency,
            percent: (data[i].frequency / login_time_data_total).toFixed(4)
        })
        use_time_data.push({
            name: data[i].name,
            value: data[i].time,
            percent: (data[i].time / use_time_data_total).toFixed(4)
        })
    }

    // 登录次数 饼图 部分
    var group_login_time = echarts.init(document.getElementById(ids[0]));
    const colorList = ['#5069A1 ', '#4487BB', '#32A2C7', '#3EAFB3', '#6664A4', '#A84763']
    var login_time_option = {
        tooltip: {
            trigger: 'item',
        },
        legend: {
            type: 'scroll',
            orient: 'vertical',
            right: '10%',
            top: 'center',
            itemGap: 30,
            selectedMode: true,
            icon: 'pin',
            data: legend_data,
            textStyle: {
                color: '#77899c',
                rich: {
                    uname: {
                        width: 120
                    },
                    unum: {

                        width: 40,
                        align: 'right'
                    }
                }
            },
            formatter(name) {
                var index = 0;
                legend_data.forEach(function(value,i){
                    if(value == name){
                        index = i;
                    }
                })
                return `{uname|${name}}{unum|${(login_time_data[index].percent*100).toFixed(2)+'%'}}`
            }
        },
        color: colorList,
        series: [
            {
                name: '登录次数',
                type: 'pie',
                radius: ['40%', '60%'],
                center: ['30%', '50%'],
                label: {
                    show: false
                },
                labelLine: {
                    show: false
                },
                itemStyle: {
                    borderWidth: 2,
                    borderColor: '#ffffff'
                },
                data:login_time_data
            }
        ]
    };
    group_login_time.clear()
    group_login_time.setOption(login_time_option);
    //点击前解绑，防止点击事件触发多次
    group_login_time.off('click');
    group_login_time.on('click', echartsPieClick);
// 使用时长 饼图 部分
    var group_use_time = echarts.init(document.getElementById(ids[1]));
    var use_time_option = {
        tooltip: {
            trigger: 'item',
        },
        legend: {
            type: 'scroll',
            orient: 'vertical',
            right: '10%',
            top: 'center',
            itemGap: 30,
            selectedMode: true,
            icon: 'pin',
            data: legend_data,
            textStyle: {
                color: '#77899c',
                rich: {
                    uname: {
                        width: 120
                    },
                    unum: {
                        
                        width: 40,
                        align: 'right'
                    }
                }
            },
            formatter(name) {
                var index = 0;
                legend_data.forEach(function(value,i){
                    if(value == name){
                        index = i;
                    }
                })
                return `{uname|${name}}{unum|${(use_time_data[index].percent*100).toFixed(2)+'%'}}`
            }
        },
        color: colorList,
        series: [
            {
                name: '使用时长',
                type: 'pie',
                radius: ['40%', '60%'],
                center: ['30%', '50%'],
                label: {
                    show: false
                },
                labelLine: {
                    show: false
                },
                itemStyle: {
                    borderWidth: 2,
                    borderColor: '#ffffff'
                },
                data:use_time_data
            }
        ]
    };
    group_use_time.clear()
    group_use_time.setOption(use_time_option);
    //点击前解绑，防止点击事件触发多次
    group_use_time.off('click');
    group_use_time.on('click', echartsPieClick);
}

