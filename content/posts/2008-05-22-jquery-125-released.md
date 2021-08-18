---
title: jQuery 1.2.5 发布
author: Shawphy
type: post
date: 2008-05-22T03:58:20+00:00
url: /2008/05/jquery-125-released.html
views:
  - 1416
categories:
  - jQuery

---
前几天发布了1.2.4，结果没过一天就发布了1.2.5  
而实际访问SVN会发现两个版本之间，jQuery主体丝毫没有什么变化过。  
我就纳闷了。jQuery搞什么飞机啊……

http://docs.jquery.com/Release:jQuery_1.2.5  
发布信息里只有一条：jQuery 1.2.5 was available only one day after 1.2.4

囧……

然后就引导我们看1.2.4的发布记录：  
http://docs.jquery.com/Release:jQuery_1.2.4

可以找到如下网址：  
http://www.nabble.com/1.2.4-missing-patches&#8211;td17354452s27240.html

里边提到，看来是john的电脑貌似有点冲突，所以make坏了。做了一个bad build。  
缺了http://dev.jquery.com/ticket/2567这个补丁。  
而现在他正在外面游山玩水~~~大概12天后回来

好了，那就用1.2.5吧。修正了众多<a target="_blank" href="http://dev.jquery.com/report/27">Bug</a>。  
下载地址：  
<a target="_blank" href="http://code.google.com/p/jqueryjs/downloads/detail?name=jquery-1.2.5.min.js">Minified</a>, <a target="_blank" href="http://code.google.com/p/jqueryjs/downloads/detail?name=jquery-1.2.5.pack.js">Packed</a>, <a target="_blank" href="http://code.google.com/p/jqueryjs/downloads/detail?name=jquery-1.2.5.js">Uncompressed </a>