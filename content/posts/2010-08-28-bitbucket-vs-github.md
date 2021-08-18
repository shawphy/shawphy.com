---
title: bitbucket和github的简单比较
author: Shawphy
type: post
date: 2010-08-27T17:05:30+00:00
url: /2010/08/bitbucket-vs-github.html
views:
  - 51389
categories:
  - 版本控制

---
我本身比较偏爱Python，以及用Python所写的分布式版本控制工具 Hg  
曾经的Git让我倍感挫折。  
好在现如今已经有了 [TortoiseHg][1] 和 [TortoiseGit][2]  
对于那些熟悉乌龟 svn 的人来说是个福音。

先前由于比较熟悉hg，所以一直用 Hg 界内流行的代码托管网站 [bitbucket.org][3]  
最近又重新体验了一把(去年体验过，倍感受挫) Git 界流行的 [github.com][4]，感觉很是舒爽。  
于是简单的对比了两个网站。  
这两个网站有很重要的特点，是社区化。  
你可以follow你所关注的人和项目。这点让人觉得很有趣。  
虽然 Google Code 也已经支持 Hg 代码托管，然而显得严谨了，  
所以我没使用过hg版，只用过svn，故不参与比较。

<table>
  <caption>bitbucket 和 github 的比较</caption> <tr>
    <td>
    </td>
    
    <td>
      bitbucket.org
    </td>
    
    <td>
      github.com
    </td>
  </tr>
  
  <tr>
    <th>
      免费仓库个数
    </th>
    
    <td style="text-align:center;" colspan="2">
      无限
    </td>
  </tr>
  
  <tr>
    <th>
      HTTPS推送
    </th>
    
    <td>
      √ 便捷
    </td>
    
    <td>
      我从没有成功过 *
    </td>
  </tr>
  
  <tr>
    <th>
      免费套餐容量
    </th>
    
    <td>
      √ 1GB
    </td>
    
    <td>
      0.3GB
    </td>
  </tr>
  
  <tr>
    <th>
      私有仓库
    </th>
    
    <td>
      √ 无限！
    </td>
    
    <td>
      没有
    </td>
  </tr>
  
  <tr>
    <th>
      最便宜套餐
    </th>
    
    <td>
      √ $5/month
    </td>
    
    <td>
      $7/month
    </td>
  </tr>
  
  <tr>
    <th>
      二级域名个人主页 **
    </th>
    
    <td>
      √ 即时完成
    </td>
    
    <td>
      等待10分钟
    </td>
  </tr>
  
  <tr>
    <th>
      域名长度
    </th>
    
    <td>
      较长
    </td>
    
    <td>
      √ 较短
    </td>
  </tr>
  
  <tr>
    <th>
      域名记忆难度
    </th>
    
    <td>
      较困难
    </td>
    
    <td>
      √ 较简单
    </td>
  </tr>
  
  <tr>
    <th>
      代码片段工具
    </th>
    
    <td>
      无
    </td>
    
    <td>
      √ <a href="http://gist.github.com/">Gist</a>
    </td>
  </tr>
  
  <tr>
    <th>
      界面语言
    </th>
    
    <td>
      只有英语
    </td>
    
    <td>
      √ 有简体中文
    </td>
  </tr>
  
  <tr>
    <th>
      界面美观度 ***
    </th>
    
    <td>
      一般
    </td>
    
    <td>
      √ 美观
    </td>
  </tr>
  
  <tr>
    <th>
      中文社区活跃度
    </th>
    
    <td style="text-align:center;" colspan="2">
      未知
    </td>
  </tr>
</table>

* github貌似是支持https推送的，但我总是失败，只能导入key后通过ssh提交。  
** 你只需要在各自的仓库中建立一个名为 username.bitbucket.org 或 username.github.com 的代码仓库即可  
\*** 美观度什么的个人观点，请勿拍砖

两个网站真是平分秋色，各有各的好。  
bitbucket 的硬实力更棒，而 github 的软实力更强。  
具体用哪个呢，自己分析下自己的需求吧。

欢迎留言，好更新或完善一些比较的条目。

 [1]: http://tortoisehg.bitbucket.org/
 [2]: http://code.google.com/p/tortoisegit/
 [3]: http://bitbucket.org/
 [4]: http://github.com/