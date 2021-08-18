---
title: jQuery 1.3更新的内容
author: Shawphy
type: post
date: 2008-12-24T17:59:28+00:00
url: /2008/12/whats-new-in-jquery-1-3.html
views:
  - 4136
categories:
  - jQuery

---
前两天jQuery更新出了jQuery 1.3的beta版，今天有空看了看到底更新了点什么  
看了下代码，选择器用上了新的引擎[Sizzle][1]咯。（Sizzle为何？见下面简介）  
得益于新的引擎，选择器支持:not(div,p)这种了多重的not了  
增加了一个closest方法，用来找最近的一个匹配选择器的父元素。  
LiveQuery似乎也集成了，用$(elem).live(type,fn)就能注册事件了，新添加的元素也同样享受这个服务～无须[重新帮定][2]了。不想要的时候让他die()就行了。  
更多的还没来得及看，不过看到了JavaEye上的[文章][3]，把这次的更新都说全了。可以移步去看看。[Cloudream][4]在两个月前就对jQuery 1.3的alpha有所阐述了，建议也可以看看。  
这次刚刚升级的大版本Bug一般都会很多，所以请不要急着用于产品中，建议等到明年3、4月份的时候有没有新的修正版出来的时候再升级到1.3版。

补充内容：  
Sizzle是jQuery作者John Resig新写的DOM选择器引擎。其速度号称业界第一……  
不过简单看了一下，对于支持document.querySelectorAll的浏览器就主要用这个了（比如IE8），支持getElementsByClassName的也会优先用这个(Firefox等)。  
也还有一些其他优化。  
如果只想要用一个出色的选择器工具而不想要引入jQuery，可以考虑直接用Sizzle，超好用。压缩后才3、4K。完全可以基于此开发一套自己的脚本库。

 [1]: http://github.com/jeresig/sizzle/tree/master
 [2]: http://shawphy.com/2008/07/bind-handle-on-the-new-added-elements-part-a.html
 [3]: http://www.javaeye.com/news/4610-jquery-1-3-beta-release-integrated-sizzle
 [4]: http://www.5iya.com/blog/post/jquery-1-3-jquery-ui.asp