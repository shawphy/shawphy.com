---
title: 在jQuery中用:contains过滤表格内容
author: Shawphy
type: post
date: 2008-02-03T17:31:14+00:00
url: /2008/02/jquery-contains-table.html
views:
  - 6760
categories:
  - jQuery

---
愈发的觉得在jQuery中写东西真是简单实惠啊。看下面咯。



<div id="more_courses">
  <div id="courses_sel&#101;ct">
    <dl>
      <dt>
        开课日期
      </dt>
      
      <dd>
        <sel&#101;ct size="6"><option>全部</option><option>2008-01-13</option><option>2008-01-30</option><option>2008-01-16</option></sel&#101;ct>
      </dd>
      
      <dt>
        上课地点
      </dt>
      
      <dd class="hide">
        <sel&#101;ct size="6"><option>全部</option><option>黄埔</option><option>徐汇</option></sel&#101;ct>
      </dd>
      
      <dt>
        上课时段
      </dt>
      
      <dd class="hide">
        <sel&#101;ct size="6"><option>全部</option><option>早上</option><option>晚上</option><option>周日全天</option></sel&#101;ct>
      </dd>
    </dl>
  </div>
  
  <div>
    <table>
      <tr>
        <th>
          开课日期
        </th>
        
        <th>
          上课地点
        </th>
        
        <th>
          上课时段
        </th>
        
        <th>
          优惠价
        </th>
        
        <th>
          报名
        </th>
      </tr>
      
      <tr>
        <td>
          2008-01-16
        </td>
        
        <td>
          徐汇
        </td>
        
        <td>
          早上
        </td>
        
        <th>
          2680
        </th>
        
        <td>
          <button onclick="location.href='#'"><span></span>我要报名</button>
        </td>
      </tr>
      
      <tr>
        <td>
          2008-01-30
        </td>
        
        <td>
          黄埔
        </td>
        
        <td>
          早上
        </td>
        
        <th>
          2680
        </th>
        
        <td>
          <button onclick="location.href='#'"><span></span>我要报名</button>
        </td>
      </tr>
      
      <tr>
        <td>
          2008-01-30
        </td>
        
        <td>
          徐汇
        </td>
        
        <td>
          周日全天
        </td>
        
        <th>
          2680
        </th>
        
        <td>
          <button onclick="location.href='#'"><span></span>我要报名</button>
        </td>
      </tr>
    </table>
  </div>
</div>

`</p>
<pre><script type="text/javascript"><br />
$(function(){<br />
$("#courses_sel&#101;ct sel&#101;ct").change(function  () {<br />
if($(this).val()=="全部"){<br />
$("#more_courses tbody tr").show();<br />
}else{<br />
$("#more_courses tbody tr").hide().filter(":contains("+$(this).val()+")").show();<br />
}<br />
});<br />
});<br />
</script><br />
<p>&nbsp;</p><br />
<div id="more_courses"><br />
<div id="courses_sel&#101;ct"><dl><dt>开课日期</dt><dd><sel&#101;ct size="6"><br />
<option>全部</option><br />
<option>2008-01-13</option><br />
<option>2008-01-30</option><br />
<option>2008-01-16</option><br />
</sel&#101;ct> </dd><dt>上课地点</dt><dd class="hide"><sel&#101;ct size="6"><br />
<option>全部</option><br />
<option>黄埔</option><br />
<option>徐汇</option><br />
</sel&#101;ct> </dd><dt>上课时段</dt><dd class="hide"><sel&#101;ct size="6"><br />
<option>全部</option><br />
<option>早上</option><br />
<option>晚上</option><br />
<option>周日全天</option><br />
</sel&#101;ct> </dd></dl></div><br />
<div><br />
<table><br />
<thead><br />
<tr><br />
<th>开课日期</th><th>上课地点</th><th>上课时段</th><th>优惠价</th><th>报名</th><br />
</tr><br />
</thead><br />
<tbody><br />
<tr><br />
<td>2008-01-16</td><br />
<td>徐汇</td><br />
<td>早上</td><br />
<th>2680</th><br />
<td><button onclick="location.href='#'"><span></span>我要报名</button></td><br />
</tr><br />
<tr><br />
<td>2008-01-30</td><br />
<td>黄埔</td><br />
<td>早上</td><br />
<th>2680</th><br />
<td><button onclick="location.href='#'"><span></span>我要报名</button></td><br />
</tr><br />
<tr><br />
<td>2008-01-30</td><br />
<td>徐汇</td><br />
<td>周日全天</td><br />
<th>2680</th><br />
<td><button onclick="location.href='#'"><span></span>我要报名</button></td><br />
</tr><br />
</tbody><br />
</table><br />
</div><br />
</div><br />
</pre>
<p>`