const tabledata = [
    {name:"va-1001",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1002",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1003",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1004",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:1,crawlStatus:1,analysisStatus:1,totalStatus:1,createdTime:"2021-07-20"},
    {name:"va-1005",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1006",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1007",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50022220,hatchWay:"大型通道",Priority:1,synchStatus:1,crawlStatus:1,analysisStatus:1,totalStatus:1,createdTime:"2021-07-20"},
    {name:"va-1008",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1009",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1010",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1011",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1012",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1013",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1014",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:2,crawlStatus:2,analysisStatus:2,totalStatus:2,createdTime:"2021-07-20"},
    {name:"va-1015",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1016",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:2,crawlStatus:2,analysisStatus:2,totalStatus:2,createdTime:"2021-07-20"},
    {name:"va-1017",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1018",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1019",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
    {name:"va-1020",taskname:"w1yqtsjdyqt128415210720154724690",expectedAmount:50000000,hatchWay:"大型通道",Priority:1,synchStatus:0,crawlStatus:0,analysisStatus:0,totalStatus:0,createdTime:"2021-07-20"},
]
Analysisdata(tabledata)
function Analysisdata(data) {
    var html = ''
    var arr = tabledata[tabledata.length - 1]
    console.log(arr);
    for(var i = 0; i < data.length; i++) {
        var dropClass = i > (data.length - 5) ? "dropup" : "dropdown"
        html = html + `
         <tr>
        <td class="text-center bl">
            <i class="inline-block"></i>
          ${i + 1}  
          </td>
        <td class="text-center">${data[i].name}</td>
        <td class="col-md-3 text-center">${data[i].taskname}</td>
        <td class="text-center">${data[i].expectedAmount}</td>
        <td class="text-center">${data[i].hatchWay}</td>
        <td class="text-center" id="firstSpeed">${data[i].Priority}</td>
        <td class="text-center channel-color wait">${data[i].synchStatus === 0 ? "等待执行".fontcolor("#db8f20") : "执行中".fontcolor("#56ceba")}</td>
        <td class="text-center channel-color wait">${data[i].crawlStatus === 0 ? "等待执行".fontcolor("#db8f20") : "执行中".fontcolor("#56ceba")}</td>
        <td class="text-center channel-color wait">${data[i].analysisStatus === 0 ? "等待执行".fontcolor("#db8f20") : "执行中".fontcolor("#56ceba")}</td>
        <td class="text-center channel-color wait">${data[i].totalStatus === 0 ? "等待执行".fontcolor("#db8f20") : "执行中".fontcolor("#56ceba")}</td>
        <td class="text-center">${data[i].createdTime}</td>
        <td class="br text-center"> 
        <div class="dropdown ${dropClass} text-center">
        <button type="button" class=" btn btn-info dropdown-toggle  waves-effect waves-light" id="exampleLeftDropdownSubMenu"  aria-expanded="true" data-toggle="dropdown">
        ┋
        </button>
        <ul class="dropdown-menu page1-drop dropdown-menu-right" aria-labelledby="exampleLeftDropdownSubMenu" role="menu">
          <li role="presentation"><a href="javascript:;" role="menuitem" tabindex="-1" class=" waves-effect waves-classic" onclick="stop(this)">停止</a></li>
          <li role="presentation"><a href="javascript:;" role="menuitem" tabindex="-1" class=" waves-effect waves-classic" onclick="restart(this)">重置</a></li>
          <li role="presentation"><a href="javascript:;" role="menuitem" tabindex="-1" class=" waves-effect waves-classic" onclick="cut_restart(this)">断点重置</a></li>
          <li role="presentation"><a href="javascript:;" role="menuitem" tabindex="-1" class=" waves-effect waves-classic" onclick="replace(this)">分析重新固话</a></li>
          <li role="presentation" class="waves-effect waves-classic"  tabindex="-1" data-target="#myModal" data-toggle="modal" type="button">
          <a href="javascript:void(0)" class="waves-effect waves-classic cutinLine" onclick="openmenu(this)">插队</a>
          </li>
          <li role="presentation"><a href="javascript:void(0)" role="menuitem" tabindex="-1" class=" waves-effect waves-classic" onclick="addChannel(this)">加入备用通道</a></li>
          </li>
        </ul>
      </div>
        </td>
      </tr> 
        `
        $("#analysis_table").html(html)
    }
}
// 停止任务
function stop(me) {
  swal({
    title: "确定要停止该任务吗?",
    type: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DD6B55",
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    closeOnConfirm: false,
    closeOnCancel: true,
    dangerMode: true,
  },
  function(isConfirm) {
    if(isConfirm) {
      swal("已停止", "","success")
      $(me).parents("tr").find(".wait").html("已停止").css("color", "#757575")
    }
  }
  )
}
// 重置
function restart() {
  swal({
    title: "确定要重置该任务吗?",
    type: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DD6B55",
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    closeOnConfirm: false,
    closeOnCancel: true,
    dangerMode: true,
  },
  function(isConfirm) {
    if(isConfirm) {
      swal("已重置", "","success")
      window.location.reload();
    }
  }
  )
}
// 断点重置
function cut_restart() {
  swal({
    title: "确定要断点重置吗?",
    type: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DD6B55",
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    closeOnConfirm: false,
    closeOnCancel: true,
    dangerMode: true,
  },
  function(isConfirm) {
    if(isConfirm) {
      swal("成功", "","success")
    }
  }
  )
}
// 分析重新固话
function replace() {
  swal({
    title: "确定要重新分析吗?",
    type: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DD6B55",
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    closeOnConfirm: false,
    closeOnCancel: true,
    dangerMode: true,
  },
  function(isConfirm) {
    if(isConfirm) {
      swal("分析成功", "","success")
    }
  })
}
// 插队
function openmenu(me) {
    taskIndex = $(me).parents("tr").index()
    $(".confirmbtn").on("click", function() {
      let val = $("#cutLine").val()
      if(val <= 1) {
        return $(me).val(1)
      }else if(val > 100) {
        return $(me).val(100)
      }
      $("#analysis_table tr").eq(taskIndex).find("#firstSpeed").text(val)
    })
}
// 加入备用通道
function addChannel() {
  swal({
    title: "确定要加入备用通道吗?",
    type: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DD6B55",
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    closeOnConfirm: false,
    closeOnCancel: true,
    dangerMode: true,
  },
  function(isConfirm) {
    if(isConfirm) {
      swal("成功", "","success")
    }
  })
}
// 数字动画