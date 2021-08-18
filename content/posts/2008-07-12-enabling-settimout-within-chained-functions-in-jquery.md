---
title: jQuery的链式动画写法中加入setTimeout
author: Shawphy
type: post
date: 2008-07-12T08:59:53+00:00
url: /2008/07/enabling-settimout-within-chained-functions-in-jquery.html
views:
  - 17170
categories:
  - jQuery

---
今日闲逛，看到一个简单的封装，用于在两次animate之间，加入一定的时间间隔的等待。  
原文地址：<http://docs.jquery.com/Cookbook/wait>  
你还可以在里边看到demo  
<coolcode lang="javascript">  
$.fn.wait = function(time, type) {  
time = time || 1000;  
type = type || &#8220;fx&#8221;;  
return this.queue(type, function() {  
var self = this;  
setTimeout(function() {  
$(self).dequeue();  
}, time);  
});  
};  
</coolcode>  
具体用法是，.wait( [time], [type] )  
第一个参数是时间，默认是1000毫秒。  
第二个参数是类型，默认是fx即动画效果  
<coolcode lang="javascript">  
function runIt() {  
$(&#8220;div&#8221;).wait()  
.animate({left:&#8217;+=200&#8242;},2000)  
.wait()  
.animate({left:&#8217;-=200&#8242;},1500,runIt);  
}  
runIt();  
</coolcode>

由于我对对queue这个函数用法不是很熟，所以我也不太清楚第二个参数还能设置除了fx之外的其他什么。  
有熟悉的朋友可以帮忙解释一下。