---
title: jQuery新手常见问题FAQ
author: Shawphy
type: post
date: 2008-03-03T04:05:08+00:00
url: /2008/03/jquery-faq.html
views:
  - 2238
categories:
  - jQuery

---
在论坛看到不少新手总是问到一些常见问题，在此整理一下：不定时更新

Q1，在IE下动画会闪一下，效果不理想  
A，加上DTD定义即可  
比如<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

Q2，为什么官方的说  
Download jQuery 1.2.3 (**<font color="Red">15kb</font>**, Minified and Gzipped)，但我下在下来却有  
jquery-1.2.3.min.js&nbsp;&nbsp;** <font color="Red">52.8 KB </font>**  
A，显然，他是用了Gzip了（一种服务器端压缩技术，自己GOOGLE）。而不是官网写错了没更新或者是骗人的~

Q3,js的写法:document.getElementById(&#8216;save&#8217;).disabled=true;  
在jquery中我是这样写的$("#save").disabled = true;&nbsp;&nbsp;为什么没效果呢

A,这个是典型的问题，其实因为$("#save")出来的其实是jQuery对象，而不是普通DOM对象  
这是新手常见的问题。  
解决方法有2：  
1，用JQ写法，$("#save").attr("disabled","true");  
2，转成DOM写法$("#save")[0].disabled=true;  
当然，$("#save")[0]也可以写成$("#save").get(0)。他返回的也是DOM元素

Q4，在框架页中，如何操作父窗口的对象  
A，引用UPC的方法  
__  
没找到很好的方法  
只好用DOM方法与jquery方法结合的方式实现了

1.在父窗口中操作 选中IFRAME中的所有单选钮  
$(window.frames["iframe1"].document).find("input[type=&#8217;radio&#8217;]").attr("checked","true");

2.在IFRAME中操作 选中父窗口中的所有单选钮  
$(window.parent.document).find("input[type=&#8217;radio&#8217;]").attr("checked","true");

iframe框架的：

~~~html
<iframe src="test.html" id="iframe1" width="700" height="300" frameborder="0" scrolling="auto"></iframe>
~~~

IE7中测试通过 回去你自己试试吧

实现的原理其实很简单 就是用到了$(DOM对象)可以转换成jquery对象  
==================================================

不过我的方法是  
window.parent.jQuery("input[name=validate]").val("&amp;lt;%=Session("GetCode")%&amp;gt;");  
这段是来自我博客的自动填写验证码的，有兴趣可分析下我的FOOTER里的那个框架。  
其实本质上和UPC的方法是一样的。大家可以借鉴参考