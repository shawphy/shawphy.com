---
title: jQuery中不为人知的秘密之三——判断元素上是否绑定了事件
author: Shawphy
type: post
date: 2008-12-17T08:26:37+00:00
url: /2008/12/the-missing-manual-in-jquery-3-whether-a-element-has-been-binded-a-event-handler-to.html
views:
  - 12404
categories:
  - jQuery
tags:
  - jQuery

---
好久没写博客了，抱歉抱歉，最近半年很忙很忙。  
正好群里 [Q.Lee.lulu][1] 问起怎样判断有没有绑定一个事件。  
我研究了一下之后发现，jQuery都将事件缓存起来了，其实也是为了防止内存溢出以及页面unload的时候的速度，也包括多函数触发，方便管理等诸多好处，具体可以参考[此文][2]。  
jQuery会在window.unload的时候卸载所有绑定过的事件，释放内存的。

OK，言归正传。判断元素上是否绑定过事件用如下语句

<coolcode lang="javascript">  
jQuery.data(elem,&#8221;events&#8221;)[type] //老版本也能用  
$(elem).data(&#8220;events&#8221;)[type] //1.2.3以后才能用  
</coolcode>  
返回值：  
一个Object，可以用for in来遍历。或者undefined。  
参数：  
elem是一个DOM对象，type是事件类型。  
举例：  
判断id为foo的元素上是否绑定了click事件  
<coolcode lang="javascript">  
if( $(&#8220;#foo&#8221;).data(&#8220;events&#8221;)[&#8220;click&#8221;] ){  
//your code  
}  
</coolcode>

 [1]: http://qleelulu.cnblogs.com/
 [2]: http://jljlpch.javaeye.com/blog/232932