---
title: 显示一些如title/meta之类的特殊元素
author: Shawphy
type: post
date: 2010-07-12T09:30:51+00:00
url: /2010/07/show-the-hidden-element.html
views:
  - 3341
categories:
  - CSS

---
title代表的是页面的标题，很多时候跟h1的内容是一样的。  
我在写页面的时候感觉总是重复一次很麻烦，  
于是就索性把h1给删了，把title给显示出来参与页面布局，  
这样整个页面就有趣多了  
代码很简单  
<coolcode lang="css">  
head,title{display:block;}  
</coolcode>  
是的，只有一句话，让head和title都显示。  
此外如果还对其他有兴趣，可以把meta、script还有style等都显示出来

另外，下面这句也会很有趣  
<coolcode lang="css">  
body style, body script{  
display:block;  
white-space: pre;  
}  
</coolcode>  
可以让body中的script何style都原样显示出来，  
怎么用好就靠大家自己发挥了。

当然，我们亲爱的IE6是不支持上面两个小功能的。  
Firefox 3.6.6 和 Chrome 6.0.458.1 测试通过。