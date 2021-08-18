---
title: Help Test jQuery 1.3 Beta 1
author: Shawphy
type: post
date: 2008-12-22T18:12:16+00:00
url: /2008/12/help-test-jquery-13-beta-1.html
views:
  - 2424
categories:
  - jQuery

---
[jQuery: » Help Test jQuery 1.3 Beta 1][1].

没啥说的，jQuery 1.3的beta 1发布了，

有能力的各位都测试一下，有问题的汇报一下

把引用脚本的地址改成

<http://code.jquery.com/jquery-1.3b1.js>

就行。不要用min或者pack版，不好定位问题

主要改了选择器引擎，DOM操作，offset()方法，事件命名空间和事件触发等部分的逻辑。尤其是事件触发的部分，现在会冒泡了，可能导致问题。

具体jQuery 1.3会预计在1月14日发布。

发现问题可以去[jQuery bug tracker][2] 提交问题。别忘了附上精简过的测试代码就行。

 [1]: http://blog.jquery.com/2008/12/22/help-test-jquery-13-beta-1/
 [2]: http://dev.jquery.com/