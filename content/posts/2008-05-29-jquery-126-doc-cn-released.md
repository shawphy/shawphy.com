---
title: jQuery 1.2.6的更新内容，以及文档5.29日重要更新
author: Shawphy
type: post
date: 2008-05-28T18:57:23+00:00
url: /2008/05/jquery-126-doc-cn-released.html
views:
  - 3280
categories:
  - jQuery

---
文档又更新了  
但愿大家别烦，饶恕我这几天忙没办法一次性更新。只能更新点放出点。

2008-05-29 16:36:07 +0800  
+ 核心 部分 数据缓存  
+ 工具inArray函数  
* noConflict注释

另外看到1.2.6中有上一版1.2.3里没有的几个函数，官网文档还没跟上，我就自己随手写点。不放进中文文档了。

<span style="font-size:9pt"><span style="color: red;">感谢Cloudream 提醒~~失误了，这个就是Dimensions插件里的，1.2.3里只提供了offset，再加上早先的height,width,到现在已经完全把这个插件加进来了。</span></span>  
Dimensions插件已然融入jquery了：

<span style="font-size:16pt">offsetParent</span>  
用于检测对应元素实际的相对偏移的父对象  
返回值：jQuery  
示例：  
<div id=&#8221;p&#8221; style=&#8221;position:relative&#8221;>  
<div>  
<div id=&#8221;c&#8221; style=&#8221;position:absolute;left:30px&#8221;>dd</div>  
</div>  
</div>  
$(&#8220;#c&#8221;).offsetParent()[0].id    // p

<span style="font-size:16pt">position</span>  
用于检测实际的相对偏移，相对于上面那个函数所取得的对象。  
返回值{top:xxx,left:xxx}  
示例：  
$(&#8220;#c&#8221;).position().left //30

<span style="font-size:16pt">scrollTop,scrollLeft</span>  
用于元素内部的滚动条，比如一个textarea，可以用来滚动  
JQ传统咯，即可以设置也获取值

<span style="font-size:16pt">innerHeight, innerWidth</span>  
用来获取元素实际内部大小  
innerHeight=height+paddingTop+paddingBottom

<span style="font-size:16pt">outerHeight,outerWidth</span>  
用于获取元素实际外部大小。

如果使用outerHeight()则返回值为  
height+borderTop+borderBottom

如果使用outerHeight(true)，则返回值为  
height+borderTop+borderBottom+marginTop+marginBottom

好了，基本就这些了。暂时感觉没啥用处，实际项目的时候可以把这些删除掉，然后再用packer打包。