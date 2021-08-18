---
title: 读jQuery基础教程时的需要注意的1.1和1.2版的差别
author: Shawphy
type: post
date: 2008-06-24T00:50:14+00:00
url: /2008/06/the-different-between-jquery-11-and-12-in-learning-jquery.html
views:
  - 4286
categories:
  - jQuery

---
<a href="http://www.douban.com/subject/3082293/" target="_blank">jQuery基础教程</a>这本书已经出版咯~  
这本书可以用于快速入门，大大缩短jQuery入门所需要的时间（实际上就算没有这本书，看现有的资料，1个星期也足够入门了）。  
但还是强烈建议购买此书，因为这能让你能达到看现在有资料好几个月也未必能达到的水平。  
至少我现在依然能从上面学到不少东西！

最近书到手了，翻阅了一下  
也知道由于译者比较忠于原著，所以未能对其中少部分过时的内容予以修订。  
看到他写了不少的“译者注”，但对于1.2的更新是完全没有涉及。

已知的重大变更是：  
（1），1.2以后中属性选择器均不需要@，但依然兼容1.1的选择器。  
（2），第一章里提到了XPath选择符在1.2中因为不常用且影响效率而取消了，如需使用则需要兼容1.1中的XPath插件（<http://plugins.jquery.com/project/xpath>），同样第六章和第九章涉及XML解析等也无法使用XPath语法了。关于更多xml解析的问题，可以看<http://shawphy.com/2008/01/load-xml-by-ajax-with-jquery-and-parse-it.html>  
（3），第五章，关于clone(false)的描述，在1.2中，已经整合了复制绑定事件的插件了，即增加了clone(true)功能用于连同元素绑定的事件一起复制。而取消了clone(false)这个只复制元素而不复制内容的方法。读者需要注意。可以用.clone().empty()代替。  
（4），第七章中部分地方使用了已被废弃的gt()和lt()方法。可以使用slice代替，或者用:gt和:lt选择符代替。具体请参考文档。  
（5），第十章，流行插件中，由于Dimensions插件过于流行，已经被整合进jQuery，所以你无需再另行导入。而Interface插件也已经更新换代，又官方重新编写后改名为jQuery UI。（<http://ui.jquery.com>）