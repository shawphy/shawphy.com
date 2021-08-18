---
title: jQuery中不为人知的秘密之一
author: Shawphy
type: post
date: 2008-07-16T07:29:51+00:00
url: /2008/07/the-missing-manual-in-jquery-1.html
views:
  - 14762
categories:
  - jQuery
tags:
  - jQuery

---
jQuery的向来以其完善的文档著称，而不像早期的Prototype那样库写的很牛，而文档很糟糕，其他使用者不得不看他的源码以了解一些功能。  
但是，不得不说，文档的更新速度是远没有其程序变化的快的。  
这个专题就是用于介绍一些隐藏在jQuery源码内部的事情。

今天先揭秘2条

1，序列化一个对象  
类似于Prototype中的$H(obj).toQueryString()  
jQuery中也有一个内部函数，用于在ajax时候序列化对象用：  
jQuery.param

<coolcode lang="javascript">  
var obj={A:1,B:2,C:3};  
jQuery.param(obj); //A=1&B=2&C=3  
</coolcode>

2，获取原始的event对象  
用过jQuery都知道，jQuery提供了一个事件对象，用于在事件处理函数中使用，并且这个对象已经将ie中的事件修复成了标准的W3C事件。具体可以参考我[这篇日志][1]

但他并没有完全统一所有事件，比如获取mousemove的event事件中鼠标的相对坐标的位置，ie和ff分别用的x和layerX来实现，而jQuery没有给统一。我们只能使用原始的event对象再自己判断，此时就可以使用  
e.originalEvent  
这样就得到了原始的event对象了  
在ie中，这个指向的是window.event，而在其他浏览器中，就是传递给事件处理函数的第一个参数。

像上面那个例子，我就用了如下的代码，用于获取鼠标的相对坐标。  
<coolcode lang="javascript">  
$(&#8220;#menuWrap&#8221;).mousemove(function(e) {  
var xx=e.originalEvent.x||e.originalEvent.layerX||0;  
});  
</coolcode>  
可以参考我写的一个[简单的菜单][2]。  
这个页面看上去动作还有点僵硬，是由于动画函数的问题。  
关于动画函数，将在以后详细讲解。

 [1]: http://shawphy.com/2008/05/jquery-fix-the-event-model-in-ie.html
 [2]: http://shawphy.com/demo/menu/menu.html