---
title: 侧边栏的twitter
author: Shawphy
type: post
date: 2009-02-08T14:21:57+00:00
url: /2009/02/twitter-on-sidebar.html
views:
  - 6865
categories:
  - jQuery

---
最近开始用twitter了（彻底放弃饭否，用饭否的同学别伤心啊~），顺便在侧边栏放了一个用于显示tw更新的小面板~常来看的同学可能已经发现了侧边栏的小变化了~~（哦？你是订RSS的？非常支持！那麻烦你点一下本文链接就能看到啦，哈）

跑到 <http://twitter.com/badges>一路next后得到了一串代码  
<coolcode lang="html">

<div id="twitter_div">
  <h2 class="sidebar-title">
    Twitter Updates
  </h2>
  
  <ul id="twitter_update_list">
  </ul>
  
  <p>
    <a href="http://twitter.com/Shawphy" id="twitter-link" style="display:block;text-align:right;">follow me on Twitter</a> </div> 
    
    <p>
      <br /> <br /> </coolcode><br /> 到wp后台建了两个小文本，一个用于存放上面的ul，另一个用于放js，由于twitter的js加载速度实在糟糕，我不得不分开放，把js放在侧边栏最底下的地方，这样好不影响页面加载。(其实还是影响到了footer，但我都不在乎，你在乎么？ XD)
    </p>
    
    <p>
      ok，你玩twitter么？玩的话<a href="http://twitter.com/Shawphy">follow me</a>~
    </p>