---
title: 页面加载完成后新建的元素事件绑定问题(上)
author: Shawphy
type: post
date: 2008-07-23T20:15:12+00:00
url: /2008/07/bind-handle-on-the-new-added-elements-part-a.html
views:
  - 11936
categories:
  - JavaScript
  - jQuery

---
本文demo：<http://shawphy.com/demo/event/event.html>  
很多人会像我一样遇到这样一个问题：  
在页面加载完成后给元素绑定了事件，但又新增加的元素上却没有绑定任何事件。

js的事件监听跟css不一样，css只要设定好了样式，不论是原来就有的还是新添加的，都有一样的表现。而事件监听不是，你必须给每一个元素单独绑定事件。

常见的例子是处理表格的时候。每行行末有个删除按钮，点了这个能够删除这一行。  
<coolcode lang="html" linenum="off">

<table>
  <tr>
    <td>
      这行原来就有
    </td>
    
    <td>
      <button class="del">删除</button>
    </td>
  </tr>
  
  <tr>
    <td>
      这行原来就有
    </td>
    
    <td>
      <button class="del">删除</button>
    </td>
  </tr>
</table>

</coolcode>

通常，我会这么绑定  
<coolcode lang="javascript">  
jQuery(function($) {  
//已有删除按钮初始化绑定删除事件  
$(&#8220;.del&#8221;).click(function() {  
$(this).parents(&#8220;tr&#8221;).remove();  
});  
});  
</coolcode>

对于在domready之前就存在的删除按钮，一切都很完美。但如果在domready之后用js动态添加几行，那新增的几行中的这些按钮都将失去任何作用。

如何解决这个问题？以下提供4种解决方案：  
=============================  
0号解决方案——onclick法  
如果不顾结构与行为分离的准则的话，通常，我会这么做。  
**注意**，此时的deltr这个function必须是全局函数，得放jQuery(function($) {})外面，放里边就成局部函数了，html里的onclick就调用不到了！  
<coolcode lang="html">

</coolcode>  
<coolcode lang="javascript">  
jQuery(function($) {  
//添加行  
$(&#8220;#add2&#8221;).click(function(){  
$(&#8220;#table2>tbody&#8221;).append(&#8216;

&#8216;)  
});  
});  
//删除行的函数，必须要放domready函数外面  
function deltr(delbtn) {  
$(delbtn).parents(&#8220;tr&#8221;).remove();  
};  
</coolcode>

=============================  
1号解决方案——重复绑定法  
即，在domready的时候就给已有的元素绑定事件处理函数，  
而后当新增加的元素的时候再次绑定。  
<coolcode lang="html">

</coolcode>  
<coolcode lang="javascript">  
jQuery(function($) {  
//定义删除按钮事件绑定  
//写里边，防止污染全局命名空间  
function deltr() {  
$(this).parents(&#8220;tr&#8221;).remove();  
};  
//已有删除按钮初始化绑定删除事件  
$(&#8220;#table3 .del&#8221;).click(deltr);  
//添加行  
$(&#8220;#add3&#8221;).click(function(){  
$(&#8216;

&#8216;)  
//在这里给删除按钮再次绑定事件。  
.find(&#8220;.del&#8221;).click(deltr).end()  
.appendTo($(&#8220;#table3>tbody&#8221;));  
});  
});  
</coolcode>

=============================  
2号解决方案——事件冒泡法  
利用事件冒泡的原理，我们给这个按钮的祖先元素绑定事件处理函数。  
然后通过event.target这个对象来判断，这个事件是不是我们要找的对象触发的。  
通常可以利用一些DOM属性，比如event.target.className、event.target.tagName等之类的来判断。  
<coolcode lang="html">

</coolcode>  
<coolcode lang="javascript">  
jQuery(function($) {  
//第四个表格的删除按钮事件绑定  
$(&#8220;#table4&#8243;).click(function(e) {  
if (e.target.className==&#8221;del&#8221;) {  
$(e.target).parents(&#8220;tr&#8221;).remove();  
};  
});  
//第四个表格的添加按钮事件绑定  
$(&#8220;#add4&#8221;).click(function(){  
$(&#8220;#table4>tbody&#8221;).append(&#8216;

&#8216;)  
});  
});  
</coolcode>

[页面加载完成后新建的元素事件绑定问题(下)][1]

 [1]: http://shawphy.com/2008/07/bind-handle-on-the-new-added-elements-part-b.html