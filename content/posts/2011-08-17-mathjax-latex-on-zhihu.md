---
title: 给知乎加上显示LaTeX公式的脚本
author: Shawphy
type: post
date: 2011-08-16T18:36:20+00:00
url: /2011/08/mathjax-latex-on-zhihu.html
views:
  - 4265
categories:
  - JavaScript

---
鉴于大半年了，知乎都一直不愿意加上个显示LaTeX公式的功能，最近一次更新也完全没这意思。有时候讨论问题的时候不能显示公式着实不便，就花了点时间写了这么一个脚本工具。在知乎页面上导入MathJax，并且在每次Ajax之后都重新排版下页面上的公式。

顺便一说，Chrome在userscript里真是憋屈，页面上的变量获取起来真难。最后迫不得已只能注入页面脚本了。  
知乎页面 <http://www.zhihu.com/question/19817384>  
代码地址在这里 <http://userscripts.org/scripts/review/110433>  
点击这里可以直接安装 <http://userscripts.org/scripts/source/110433.user.js>