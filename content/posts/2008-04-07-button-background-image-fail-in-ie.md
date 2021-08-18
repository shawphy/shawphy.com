---
title: button 背景图片IE下不认
author: Shawphy
type: post
date: 2008-04-07T15:57:59+00:00
url: /2008/04/button-background-image-fail-in-ie.html
views:
  - 6521
categories:
  - CSS

---
今日出现个离奇的问题  
IE下设置了button 如下css  
button{border: none;background-image: url(button\_gray\_4.gif);}

结果发现IE下按钮始终是系统默认样式，并非我设定的样式。

捣鼓了半天，发现如果这样设  
button{border: none;background: url(button\_gray\_4.gif);}

就又离奇的行了。真是莫名的……  
同时也发现，这个跟最开始的dtd声明有关，如果去除了顶部的  
  
，也就有效了。。。无语啊。。。

而如果对button 的border先设一个的话，也会有效：比如  
<span style="color:Red">border: 1px;</span>border:none;background-image: url(button\_gray\_4.gif);

但如果图片不存早的话，表现效果也不相同……

<coolcode lang="html">  
  
  
</p> 

  
<button class="btn1">无背景图</button>  
<button class="btn2">有背景图</button>  
<button class="btn3">有背景图</button>  
  
</html>  
</coolcode>