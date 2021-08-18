---
title: “另类”的阻止冒泡
author: Shawphy
type: post
date: 2008-12-12T17:58:30+00:00
url: /2008/12/jquery-nochild-selector.html
views:
  - 5699
categories:
  - jQuery
tags:
  - jQuery

---
论坛里有人问

<span style="color: red;">HTML:</span>  
<div id=&#8221;b&#8221;>  
<div>sssssssssssss</div>  
<div>aaaaaaaaaaaa</div>  
</div>

<span style="color: red;">JQ;</span>  
$(&#8216;div:contains(aaa)&#8217;).addClass(&#8216;aa&#8217;);

如何才能让这个id=&#8221;b&#8221;的div不要被选择器匹配到呢？

底下讨论了老半天基本都是无解，只能回避这个问题，加入class之类的限定条件。

后来我仔细翻了翻API，发现还有filter这个方法可以用。

之后还不过瘾，写了个选择器插件，需要的同学可以拿去用。

直接上代码了，写的不好，有能力的帮忙优化一下，毕竟选择器函数属于运算密集型函数。  
filter方法：  
<coolcode lang="javascript">  
$(&#8216;div:contains(aaa)&#8217;).filter(function() {  
return $(this).children().length == 0;  
});  
</coolcode>

选择器插件：  
<coolcode lang="HTML">

<div>
  <div>
    shawphy
  </div>
  
  <div>
    this is a demo &#8212; shawphy
  </div>
  
  <div>
    test
  </div>
  
  <div>
    test
  </div>
</div>

</coolcode>  
<coolcode lang="javascript">  
/*  
Shawphy:用于查找不含子元素的元素（可以包含文本，不同于:empty选择器）  
*/  
;(function($) {  
$.extend($.expr[&#8220;:&#8221;], {  
nochild : function( a ) {  
return $(a).children().length == 0; //Shawphy:子元素数量为0的元素会被保留  
}  
});  
})(jQuery);  
//Shawphy:测试是否能查到所需要的东西  
alert($(&#8216;div:contains(shawphy):nochild&#8217;).length)  
</coolcode>