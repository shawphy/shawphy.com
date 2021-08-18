---
title: 用HTML5代替PPT
author: Shawphy
type: post
date: 2010-08-31T16:18:43+00:00
url: /2010/09/no-ppt-html5-rocks.html
featured_image: http://shawphy.com/wp-content/uploads/2010/09/HTML5-Presentation-574x198.png
views:
  - 23771
categories:
  - jQuery

---
如果你是前端，如果你要分享。  
是不是觉得PPT很难用？  
是不是觉得用PPT很不能体现你的身份价值？

本人虽然不是全职前端，但也算半个前端，  
也有这样的想法，最近就自己弄了一个。

[<img loading="lazy" src="http://shawphy.com/wp-content/uploads/2010/09/HTML5-Presentation.png" alt="" title="HTML5-展示" width="574" height="318" class="alignnone size-full wp-image-209" srcset="https://shawphy.com/wp-content/uploads/2010/09/HTML5-Presentation.png 574w, https://shawphy.com/wp-content/uploads/2010/09/HTML5-Presentation-300x166.png 300w" sizes="(max-width: 574px) 100vw, 574px" />][1]

实现了如下功能：  
空格翻页（展示的时候空格是最容易按，也最不容易按错、多按，虚按的。）  
滚轮翻页（分享给网上朋友的时候，滚轮才是最方便的）  
目录（因为我课件展示的屏幕是宽屏，太长，所以边上留有目录）  
点击目录可以跳转（同样是给网上看网页的朋友准备的）  
页数（展示时候用）  
点开带hash的url可以直接跳转到某一页（便于分享特定页）  
自适应用户分辨率  
一页之内逐步显示内容  
当前页在目录上高亮

Chrome下动画效果比较好，Firefox下有点卡。（其实是非常卡！）  
推荐用这两个浏览器查看： [展示页面][1]

制作的时候正巧玉伯分享了他的[分享][2]，  
这个是源自于 google 推广的 [HTML5Rocks][3](需翻墙，[项目地址][4]不需要翻墙)  
我也借势参考了一些想法，比如url的hash定位，以及部分CSS写法。  
当然，我自认为应该比那个好看一点吧，呵呵。  
<ins datetime="2010-08-31T16:34:44+00:00">(后来我想想，这个风格应该是潜意识中受到了Flex的影响吧)</ins>

 [1]: http://shawphy.github.com/share/2010/presentation.html
 [2]: http://lifesinger.github.com/share/2010/behind-a-gist.html
 [3]: http://slides.html5rocks.com/
 [4]: http://html5rocks.googlecode.com/