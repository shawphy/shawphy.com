---
title: 用闭包制作简单动画效果
author: Shawphy
type: post
date: 2008-06-09T13:42:33+00:00
url: /2008/06/closure-and-animation.html
views:
  - 2935
categories:
  - jQuery

---
刚才用书上看来的写了一下，貌似还蛮好玩的  
http://shawphy.com/demo/closure/animate.html  
大家看那个小红方框  
ie6请点上面链接查看效果,或者弹开后刷新一下看效果  
<coolcode lang="javascript">  
function tipUpdown(obj){  
var objorg=obj.css(&#8220;top&#8221;).replace(/px/,&#8221;&#8221;)-0;  
for(var i=0;i<10;i++){ (function(){ var b=i; setTimeout(function(){ obj.css({"top":b\*1+objorg+"px"}) },b\*20); setTimeout(function(){ obj.css({"top&":b\*1+objorg+"px"}) },400-b\*20); })(); }; }; setInterval("tipUpdown($('#ab'))",1000) </coolcode>