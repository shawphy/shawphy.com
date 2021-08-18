---
title: jQuery中Ajax事件
author: Shawphy
type: post
date: 2008-07-31T18:51:51+00:00
url: /2008/08/ajax-event-in-jquery.html
views:
  - 29564
categories:
  - jQuery
tags:
  - jQuery

---
参考资料地址：  
http://docs.jquery.com/Ajax_Events  
Ajax会触发很多事件。  
有两种事件，一种是局部事件，一种是全局事件：

局部事件：通过$.ajax来调用并且分配。  
<coolcode lang="javascript">  
$.ajax({  
beforeSend: function(){  
// Handle the beforeSend event  
},  
complete: function(){  
// Handle the complete event  
}  
// &#8230;  
});  
</coolcode>

全局事件，可以用bind来绑定，用unbind来取消绑定。这个跟click/mousedown/keyup等事件类似。但他可以传递到每一个DOM元素上。  
<coolcode lang="javascript">  
$(&#8220;#loading&#8221;).bind(&#8220;ajaxSend&#8221;, function(){ //使用bind  
$(this).show();  
}).ajaxComplete(function(){ //直接使用ajaxComplete  
$(this).hide();  
});  
</coolcode>  
当然，你某一个Ajax请求不希望产生全局的事件，则可以设置global:false  
<coolcode lang="javascript">  
$.ajax({  
url: &#8220;test.html&#8221;,  
global: false,  
// &#8230;  
});  
</coolcode>  
事件的顺序如下：  
**ajaxStart** 全局事件  
开始新的Ajax请求，并且此时没有其他ajax请求正在进行。  
**beforeSend** 局部事件  
当一个Ajax请求开始时触发。如果需要，你可以在这里设置XHR对象。  
**ajaxSend** 全局事件  
请求开始前触发的全局事件  
**success** 局部事件  
请求成功时触发。即服务器没有返回错误，返回的数据也没有错误。  
**ajaxSuccess** 全局事件  
全局的请求成功  
**error** 局部事件  
仅当发生错误时触发。你无法同时执行success和error两个回调函数。  
**ajaxError** 全局事件  
全局的发生错误时触发  
**complete** 局部事件  
不管你请求成功还是失败，即便是同步请求，你都能在请求完成时触发这个事件。  
**ajaxComplete** 全局事件  
全局的请求完成时触发  
**ajaxStop** 全局事件  
当没有Ajax正在进行中的时候，触发。

局部事件回调的参数在文档中写的很清楚了，这里就不累述了。

全局事件中，除了ajaxStart和ajaxStop之外，其他的事件都有3个参数  
event, XMLHttpRequest, ajaxOptions  
第一个是事件，第二个是XHR对象，第三个参数最有用，是当时调用这个ajax的时候的参数。  
对于ajaxError,还有第四个参数thrownError，只有当异常发生时才会被传递。  
我们可以利用ajaxOptions来写一个全局的ajax事件。  
比如  
<coolcode lang="javascript">  
$(&#8220;#msg&#8221;).beforeSend(function(e,xhr,o) {  
$(this).html(&#8220;正在请求&#8221;+o.url);  
}).ajaxSuccess(function(e,xhr,o) {  
$(this).html(o.url+&#8221;请求成功&#8221;);  
}).ajaxError(function(e,xhr,o) {  
$(this).html(o.url+&#8221;请求失败&#8221;);  
});  
</coolcode>  
对于这个例子，  
这样我们就可以很方便的全局地在某个地方显示当前的ajax状态。  
当然，之前说了，第三个参数实际上是传递给ajax的参数。get/post/load/getScript/getJSON等方法本质上都是调用ajax方法的，所以ajaxOptions.url属性总是有效的。

还有更丰富的例子。  
如果你用ajax调用，还可以传递自定义参数。下面的例子我就自定义了一个msg参数给了ajax调用  
<coolcode lang="javascript">  
//自定义参数msg  
$.ajax({url:&#8221;test1.html&#8221;,type:&#8221;get&#8221;,msg:&#8221;页面一&#8221;});  
$.ajax({url:&#8221;test2.html&#8221;,type:&#8221;get&#8221;,msg:&#8221;页面二&#8221;});  
$.ajax({url:&#8221;test3.html&#8221;,type:&#8221;get&#8221;,msg:&#8221;页面三&#8221;});  
$.ajax({url:&#8221;test4.html&#8221;,type:&#8221;get&#8221;,msg:&#8221;页面四&#8221;});

//这里就能获取到自定义参数msg。  
//这可以用来区别对待不同的ajax请求。  
$(&#8220;#msg&#8221;).beforeSend(function(e,xhr,o) {  
$(this).html(&#8220;正在请求&#8221;+o.msg);  
}).ajaxSuccess(function(e,xhr,o) {  
$(this).html(o.msg+&#8221;请求成功&#8221;);  
}).ajaxError(function(e,xhr,o) {  
$(this).html(o.msg+&#8221;请求失败&#8221;);  
});  
</coolcode>

最后对于load方法，还有话说。  
其他的简易ajax方法，比如get,post,getJSON等，他们的回调函数都是设置了success回调。  
而只有load设置的其实是complete回调。  
所以，load里设置的回调函数的参数应该有2个。  
XMLHttpRequest和textStatus  
但实际上也并非如此。  
load的回调有三个参数  
XMLHttpRequest.responseText, textStatus, XMLHttpRequest  
所以，你可以在load的回调里  
通过textStatus==&#8221;success&#8221;或者textStatus==&#8221;error&#8221;来判断是否调用成功。  
或者用XMLHttpRequest.status属性判断是200还是404或者其他的。

这点上，我认为比普通的get/post等方法更先进。如果要单数设置每get的error是不可能的。但是设置一个全局的ajaxError其实也是不错的选择。