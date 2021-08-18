---
title: 页面加载完成后新建的元素事件绑定问题(下)
author: Shawphy
type: post
date: 2008-07-23T20:57:17+00:00
url: /2008/07/bind-handle-on-the-new-added-elements-part-b.html
views:
  - 13614
categories:
  - JavaScript
  - jQuery

---
[页面加载完成后新建的元素事件绑定问题(上)][1]  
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

=============================  
3号解决方案——复制事件法  
上面几种方案可以说即便你没有用到jQuery库，你也能相对比较容易的实现。但这种方案相对依赖jQuery的程度更高。而且必须要求jQuery 1.2版以上。低版本jQuery需要插件。  
上面两个方案都是对删除函数动了很多脑筋，换了多种触发、绑定的方式。这个方案不同，可以与平时纯静态的元素一样在domready的时候绑定。但在我们添加新行的时候我们改动一下，不再想上面那样拼接字符串来添加新行了。这回我们尝试使用复制DOM元素的方式。并且复制的时候连同绑定的事件一起复制，复制完之后再用find之类的修改内部的元素。  
同时，就像这个例子，如果你会把所有元素都删除光，那template这个模板是必须的，如果不会删光，那就未必需要用template了。为了防止被误删，此处我把template设了隐藏。  
我使用了jQuery中特有的clone(true)  
<coolcode lang="css">  
.template{display:none;}  
</coolcode>  
<coolcode lang="html">

<tr class="template">
  <td>
    这里是模板
  </td>
  
  <td>
    <button class="del">删除</button>
  </td>
</tr>

</coolcode>  
<coolcode lang="javascript">  
jQuery(function($) {  
//第五个表格的删除按钮事件绑定  
$(&#8220;#table5 .del&#8221;).click(function() {  
$(this).parents(&#8220;tr&#8221;).remove();  
});  
//第五个表格的添加按钮事件绑定  
$(&#8220;#add5&#8221;).click(function(){  
$(&#8220;#table5>tbody>tr:eq(0)&#8221;)  
//连同事件一起复制  
.clone(true)  
//去除模板标记  
.removeClass(&#8220;template&#8221;)  
//修改内部元素  
.find(&#8220;td:eq(0)&#8221;)  
.text(&#8220;新增行&#8221;)  
.end()  
//插入表格  
.appendTo($(&#8220;#table5>tbody&#8221;))  
});  
});  
</coolcode>

=============================  
总评：  
上面4种方案，各有优劣。  
0号方案，结构与行为完全没有分离，而且污染全局命名空间。最不推荐。所以我都不把它当作一个方案来看。但对于js初学者，可以用来项目救急。  
1号方案，中规中矩，没啥好也没啥不好  
2号方案，这种方法充分的发挥了js事件冒泡的优势。<del datetime="2008-07-24T08:09:16+00:00">而且效率最高。但同时由于这种方案无视了jQuery强大的选择器，所以如果涉及的元素属性要求过多就会比较麻烦了。你会徘徊在众多if的条件的是非关系之中。</del><ins datetime="2008-07-24T08:09:16+00:00">后来我想起来，可以用jQuery中的$(event.target).is(selector)来作为条件。这样可以极大提升开发效率，但略微降低执行效率。</ins>  
3号方案，这是我认为最能体现结构与行为分离的思想的一种方案。但缺点也很明显，对于jQuery依赖性过于高了，要不就自己写一个复制连同事件一起复制的函数，但这也显然对于初学者来说异常困难。<ins datetime="2008-07-24T08:09:16+00:00">但从未来的趋势的角度来看，还是很推荐使用这种方案的。</ins>

具体选用哪一个方案，没有定数。具体看你的项目以及你js还有结构与行为分离的思想的掌握程度。最适合的才是最好的。

=============================  
附加：  
把3号方案改造成完美的结构行为分离的样式。  
首先，带有template的是模板元素。他是一切复制的源泉，为了防止被误删，所以设为不可见。如果不会删除光，那么这个模板元素也是可选的。因为你可以复制任何一个已经存在的用于循环元素。  
其次，给每个重复的元素加上一个repeat，方便用于删除按钮找到这一级元素。这个是可选的，有时候并不需要。  
最后是给每一个要修改的元素加上一个类，便于用find找到。比如我这里就家了content类，新增加的可以修改里边的值。  
这样一个完美的结构与行为分离的案例就完成了。  
<coolcode lang="html">

<table id="table6">
  <tr class="template repeat">
    <td class="content">
      这里是模板
    </td>
    
    <td>
      <button class="del">删除</button>
    </td>
  </tr>
  
  <tr class="repeat">
    <td class="content">
      这行原来就有
    </td>
    
    <td>
      <button class="del">删除</button>
    </td>
  </tr>
  
  <tr class="repeat">
    <td class="content">
      这行原来就有
    </td>
    
    <td>
      <button class="del">删除</button>
    </td>
  </tr>
  
  <tr>
    <td>
      &nbsp;
    </td>
    
    <td>
      <button id="add6">添加</button>
    </td>
  </tr>
</table>

</coolcode>  
<coolcode lang="javascript">  
jQuery(function($) {  
//第六个表格的删除按钮事件绑定  
$(&#8220;#tbody6 .del&#8221;).click(function() {  
$(this).parents(&#8220;.repeat&#8221;).remove();  
});  
//第六个表格的添加按钮事件绑定  
$(&#8220;#add6&#8221;).click(function(){  
$(&#8220;#tbody6>.template&#8221;)  
//连同事件一起复制  
.clone(true)  
//去除模板标记  
.removeClass(&#8220;template&#8221;)  
//修改内部元素  
.find(&#8220;.content&#8221;)  
.text(&#8220;新增行&#8221;)  
.end()  
//插入表格  
.appendTo($(&#8220;#tbody6&#8221;))  
});  
});  
</coolcode>

同样，这段js也适用于如下的html结构  
<coolcode lang="html">

<ul id="tbody6">
  <li class="template repeat">
    <span class="content">这里是模板</span><br /> <span><button class="del">删除</button></span>
  </li>
  <li class="repeat">
    <span class="content">这行原来就有</span><br /> <span><button class="del">删除</button></span>
  </li>
  <li class="repeat">
    <span class="content">这行原来就有</span><br /> <span><button class="del">删除</button></span>
  </li>
</ul>

</coolcode>

 [1]: http://shawphy.com/2008/07/bind-handle-on-the-new-added-elements-part-a.html