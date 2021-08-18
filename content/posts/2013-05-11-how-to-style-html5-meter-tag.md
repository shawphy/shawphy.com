---
title: 自定义 HTML5 meter 元素样式
author: Shawphy
type: post
date: 2013-05-11T08:22:37+00:00
url: /2013/05/how-to-style-html5-meter-tag.html
views:
  - 2287
categories:
  - CSS

---
[<img loading="lazy" src="http://shawphy.com/wp-content/uploads/2013/05/meter1.png" alt="meter" width="269" height="234" class="alignnone size-full wp-image-239" />][1]

HTML5种的meter元素非常有用，然而默认样式总是跟不上时代的步伐，所以琢磨了一下自定义样式的方式，仅适用于webkit内核的浏览器。Chrome 26 测试通过。分享给大家。颜色取自 <a href="http://twitter.github.io/bootstrap/base-css.html#buttons" title="Bootstrap" target="_blank">Bootstrap Button</a>。

<coolcode lang="css" linenum="off">  
meter::-webkit-meter-bar {  
background: #FFF;  
}  
meter::-webkit-meter-optimum-value {  
background: linear-gradient(to bottom, #62c462, #51a351);  
}  
meter::-webkit-meter-suboptimum-value {  
background: linear-gradient(to bottom, #fbb450, #f89406);  
}  
meter::-webkit-meter-even-less-good-value {  
background: linear-gradient(to bottom, #ee5f5b, #bd362f);  
}  
</coolcode>

测试地址 ：<a href="http://shawphy.com/demo/meter.html" title="http://shawphy.com/demo/meter.html" target="_blank">http://shawphy.com/demo/meter.html</a>

<a href="http://simurai.github.io/umbrUI/" title="@simurai 写的更神奇的用法" target="_blank">@simurai 写的更神奇的用法</a>  
<a href="http://simurai.github.io/umbrUI/" title="@simurai 写的更神奇的用法" target="_blank"><img src="https://github.com/simurai/umbrUI/raw/gh-pages/screenshot.jpg" alt="@simurai 写的更神奇的用法" /></a>

扩展阅读：  
<a href="http://www.zhangxinxu.com/wordpress/2013/02/html5-progress-element-style-control/" title="HTML5 progress元素的样式控制、兼容与实例" target="_blank">HTML5 progress元素的样式控制、兼容与实例</a>

 [1]: http://shawphy.com/wp-content/uploads/2013/05/meter1.png