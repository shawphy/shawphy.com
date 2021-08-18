---
title: JQuery发布1.2.3
author: Shawphy
type: post
date: 2008-02-16T06:26:18+00:00
url: /2008/02/jquery-123-released.html
views:
  - 2296
categories:
  - jQuery

---
转载自：http://www.cnblogs.com/thinhunan/archive/2008/02/15/JQuery\_1\_2\_3\_released.html  
&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;  
发现自己对JQuery还是挺关注的  
http://jquery.com/blog/2008/02/08/jquery-123-air-namespacing-and-ui-alpha/  
主要变化：

  1. 兼容AIR（Adobe&reg; Integrated Runtime (AIR&trade;)），[<a href="http://flash.moligu.com/6" rel="bookmark" title="到《关于Adobe AIR》的永久链接">关于Adobe AIR</a> ，<a href="http://blog.moligu.com/26" rel="bookmark" title="到《Adobe AIR技术优势》的永久链接">Adobe AIR技术优势 ]</a>
  2. .data() & .removeData()  
    往对象上附加数据和移除数据,<span style="color: rgb(0, 178, 77);">$.data(element);//返回一个UniqueID$.data(element,&#8217;dataname&#8217;)或者$(element).data(dataname);//返回值 $.data(element,dataname,datavalue)或$(element).(dataname,datavalue);//设置值<br /> </span>
  3. .bind(".namespace") .unbind(&rdquo;.namespace&rdquo;)  
    JQuery1.2支持namespaced event，特定命名空间的事件，就是说多个事件响应可以分组  
    <span style="color: rgb(0, 178, 77);"><span style="color: rgb(0, 178, 77);"> $("div").bind("click.plugin", function(){});<br /> $("div").bind("mouseover.plugin", function(){});<br /> $("div").unbind(".plugin"); // All handlers removed</span></span> 
  4. .trigger(&rdquo;click!&rdquo;)  
    .trigger()用来触发事件，同样支持特定命名空间的事件方式  
         <span style="color: rgb(0, 178, 77);">$("div").bind("click", function(){ alert("hello"); });<br /> $("div").bind("click.plugin", function(){ alert("goodbye"); });<br /> $("div").trigger("click!"); // alert("hello") only</span> 
    还有一个.triggerHandler()方法，用法和trigger()差不多，但它只触发绑定的事件响应函数，不触发浏览器默认的响应方式。 </li> 
    
      * Alpha Release: jQuery UI 1.5 and jQuery Enchant 1.0[我还没去看] </ol>