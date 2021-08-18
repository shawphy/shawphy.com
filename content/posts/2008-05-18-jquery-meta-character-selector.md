---
title: 用jQuery 选择器选取包含特殊字符的元素
author: Shawphy
type: post
date: 2008-05-17T16:14:00+00:00
url: /2008/05/jquery-meta-character-selector.html
views:
  - 7691
categories:
  - jQuery

---
当使用jQuery选择器的时候，如果id里包含#:[]之类的特殊的符号，或者xml里有如<adb:aaa></adb>这样的，一般情况下是无法选到的。  
这个时候可以使用一些技巧来选择相关的内容。  
使用转义字符，并且使用两个即可  
比如要选择id为a:1的元素  
可以写成$("#a\:1")。  
当然也可以写作$("[id=a:1]")。  
当然，效率哪个高大家都知道~  
而且，如果要处理XML的话就没这么容易了。  
<adb:aaa></adb:aaa>  
这种，只需要$("adb\:aaa")即可

具体实现原理么，不是很明白。以前<a target="_blank" href="http://www.cnblogs.com/wzmaodong/archive/2008/01/11/1034901.html">wzmaodong</a>写表单验证的时候也出现过类似的问题。所以这回才想起来的。

他的解释是“采用的是显式构造函数new RegExp("pattern"[,"flags"]); 由于Javascript 中'' 被用作转义字符，所以在使用显示构造函数构造实例对象的时候，需要使用'\' 代替''”

但是我就纳闷了，我一个选择器难道jQuery内部也做正则去了么？明明是被正则解析啊。迷茫了。

[html]  
  
</p> <div id="a:1" class=""> fail </div> 

[/html]