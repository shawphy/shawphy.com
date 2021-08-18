---
title: jQuery 1.3 中文文档发布
author: Shawphy
type: post
date: 2009-01-18T09:41:36+00:00
url: /2009/01/release-jquery-doc-cn-1-3.html
views:
  - 10511
categories:
  - jQuery
tags:
  - jQuery

---
jQuery 1.3自从2009年1月14日发布后，后引来了各界的关注。我们也随即投入到翻译文档的工作中来。经过4天的努力，终于完工了。这个版本更新了不少东西

changelog:

> 2009-01-21 20:23:38 +0800  
> * #4 关于1.3版的日期 (感谢liushuang630)  
> * #5 die()的标题误为toggle() (感谢dadao5.com)  
> * queue([name],callback) queue([name],queue)少参数 (感谢Horatio)
> 
> 2009-01-19 00:00:10 +0800  
> + offsetParent()  
> * closest() 说明
> 
> 2009-01-18 16:06:52 +0800  
> * triggerHandler 进一步说明  
> * trigger 进一步说明
> 
> 2009-01-17 22:37:11 +0800  
> * live() &#8211; 与bind()不同的是，live()一次只能绑定一个事件。  
> * [attribute!=value] jQuery 1.3中意义改变  
> * load 的data参数在jQuery 1.3中也可以接受String  
> + ajax的error回调的第二个参数可能值&#8221;timeout&#8221;, &#8220;error&#8221;, &#8220;notmodified&#8221; 和 &#8220;parsererror&#8221;  
> + ajax参数xhr  
> * animate 的duration为0的问题  
> * show, hide, toggle, slideDown, slideUp, slideToggle 在jQuery 1.3中，padding和margin也会有动画，效果更流畅。  
> * jQuery(html,[ownerDocument])等效于$(document.createElement(&#8220;span&#8221;)  
> * is支持复杂表达式
> 
> 2009-01-17 18:31:10 +0800  
> + jQuery.support.scriptEval  
> + 原 Dimension 插件功能（1.2.6版加入jQuery核心）
> 
> 2009-01-16 19:11:10 +0800  
> + jQuery.fx.off  
> + toggleClass( class, switch )  
> + toggle( switch )  
> + toggle(speed,[callback])  
> * 修改queue和dequeue方法的参数和说明
> 
> 2009-01-15 22:31:02 +0800  
> * jQuery(html,[ownerDocument])  
> + jQuery.selector  
> + jQuery.context  
> * 效果下的queue和dequeue搬到核心下  
> + live()  
> + die()  
> + closest()  
> * stop( [clearQueue], [gotoEnd]) 增加两个参数  
> + jQuery.support  
> + jQuery.isArray( obj )

感谢Cloudream的热情帮忙。还要感谢一揪制作chm版。这个版本还加入了检查更新的功能。如果有需要的同学可轻松查看是否有更新的中文文档(chm版中的检查更新也将同步升级)。目前chm版尚未完工，请稍候。  
<!--more-->

  
[在线查看][1]  [下载离线版][2] [bug提交][3]

 [1]: http://shawphy.com/jqueryapi
 [2]: http://code.google.com/p/jquery-api-zh-cn/downloads/list
 [3]: http://code.google.com/p/jquery-api-zh-cn/issues/list