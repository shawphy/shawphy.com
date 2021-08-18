---
title: 八卦：HTML 5的由来
author: Shawphy
type: post
date: 2011-01-15T19:17:01+00:00
url: /2011/01/how-do-html5-birth.html
views:
  - 17467
categories:
  - HTML

---
这篇文章纯属八卦，不过会给出消息来源，可信度尽量保证。

首先要说，HTML5的发展历史，下面引用[维基百科上关于HTML5][1]的阐述：

> HTML 5草案的前身名为Web Applications 1.0，是在2004年由WHATWG提出，再于2007年获W3C接纳，并成立了新的HTML工作团队。在2008年1月22日，第一份正式草案发布。WHATWG表示该规范是目前仍在进行的工作，仍须多年的努力。目前Firefox、Chrome、Opera、Safari（版本4以上）及Internet Explorer 9（Platform Preview）已支援HTML5技术。
> 
> HTML 5的标准草案目前已进入W3C制定标准5大程序的第1步。负责编纂标准格式文件的Google代表Ian Hickson预期，可能得等到2012年才会推出建议候选版（W3C Candidate Recommendation）。

可以看到，这里HTML 5的前身就是WHATWG提出的Web Applications 1.0，要问知道HTML 5怎么来的，进一步要探讨WHATWG这个组织是怎么来的。

根据[WHATWG官方FAQ][2]上显示，这个组织最早是由Apple、 the Mozilla Foundation 和 Opera Software 这三家公司，在2004年的时候成立了。那当时到底是谁先发起的，这三家如何纠结在一起的呢？这里我首当其冲猜测是Apple公司勾引了另两家公司。乔布斯狼子野心想通过HTML 5的video标签和canvas标签来灭掉Adobe！苹果和Adobe有恩怨大家都知道~咳咳……似乎04年的时候Adobe还没收购Flash呢，当时还在Macromedia手中呢……呃，那一定是乔布斯那个时候就已经打算灭掉Flash了！嗯！

当时在群里讨论的时候，神飞飘来[w3上的一个地址][3] ，里边提到，最早是由Mozilla基金会和Opera两家公司在一起弄的这个WHATWG组织。Apple是后来才加入进来的。呃………………看来我错怪乔布斯大爷了。但我还有个问题，当年Mozilla和Opera，到底是谁最先勾结对方的呢……

一筹莫展之际，有一个人引起了我的注意，此人就是刚才维基条目中提到的Ian Hickson。此人目前在Google工作。这位仁兄何许人也？仔细一查，发现不得了。在[W3C 的 HTML 5 规范][4]中，他就是编辑。而最早WHATWG写的文档，也都是放在[Ian Hickson的个人网站][5]上的。看来HTML 5的诞生与此人有着莫大的关系。继续扒一扒他吧。

用Google搜Ian Hickson，第一条就是他维基百科的条目（有其他人为自己建立维基条目，那这人这辈子也值了吧……），原来此人就是大名鼎鼎的 [Acid 2][6] 和[Acid 3][7]的作者。在上面找到了[Ian Hickson简历][8]的地址。哈哈，基本上找到了事情的全貌了。

================

事情的原委是这样的，自从02年，W3C终于把 XHTML 1.0 的第二版作为推荐标准之后，开始被胜利冲昏了头脑，他们妄图让HTML 完全进化成 XML。在02到06年之间，他们都在使劲折腾XHTML 2.0，这是个完美的标准，完美到与先前“污秽”“肮脏”的HTML完全不兼容。

而Ian Hickson，02年时候刚从英国巴斯大学物理系本科毕业，00年起就在W3C的CSS工作组有活动了。并且大学时起就已经混迹在Mozilla基金会里了。03年的时候受雇于Opera的研发部门，主要工作之一就是作为Opera的代表，在W3C中施加影响，促进标准的推进。

刚才已经说到了，W3C的那帮子天才们太过激进了（以Stephen Pemberton为首），完全无视浏览器厂商的诉求。一次W3C内部会议上，Ian提出对HTML进行一些扩展和改进，跟XHTML2标准制定的工作并行展开。结果投票结果是——“反对”。他们认为HTML已死，XHTML2才是我们的未来！于是，Ian Hickson怀着对W3C深深的忧虑，因爱生恨。干脆自立门户了。由于他本身就在Opera中，又在Mozilla基金会里混的脸熟。很快他们俩家就在Ian的牵线搭桥下，成立了WHATWG组织。后来他们觉得势单力薄，又拉拢了Apple公司一起入伙搞这个标准。

他没把微软拉进来，以及成立WHATWG组织的初衷之一就是为了替Opera公司来牵制微软的IE。很明显IE当时是市场的老大，老二老三老四抱团联合起来对抗老大是再正常不过的事情了。之前他们还可以对W3C施加影响来垂帘听政，现在可好，W3C那帮子疯子以为自己多么了不起了，没浏览器厂商给你们实现标准，你们得瑟个P啊。于是乎，三家人家一拍即合，组团成立一个新的政权，架空W3C的权利，来制衡微软。（其实被架空的只是W3C中的HTML小组，其他的如CSS、SVG之类的小组都还挺好的）

到了05年，Ian跳槽到了Google。Google是很有野心的。自从04年Google推出Gmail起就已经意识到了，自己的未来不能被帮浏览器厂商掌控，自己也要有话语权，也要参与制定标准。雇佣Ian的主要目的恐怕就在于此，一方面Ian代表Google在W3C的CSS小组以及其他小组施加影响，另一方面推进WHATWG的工作。并且Google确实在08年末的时候推出了Chrome，来实现自己的霸业。

06年的时候，W3C终于意识到自己被架空了……HTML的发明者之一Tim Berners-Lee发表了一篇博客，表示我们错了……次年，W3C宣布正式接纳并合并WHATWG的工作为HTML 5。于是乎，后面的事情，大家都知道了。

================  
八卦的最后，是两篇扩展阅读：  
[成长的烦恼 &#8212; HTML5 标准之争][9] 这篇会告诉你一些最新的八卦，HTML 5 现在又遇到了什么麻烦了。  
[HTML5设计原理][10] 这篇会告诉你 HTML 5 如何从实用的角度出发来设计出来的。强烈推荐！！！

 [1]: http://zh.wikipedia.org/zh-cn/HTML_5
 [2]: http://wiki.whatwg.org/wiki/FAQ
 [3]: http://www.w3.org/2004/04/webapps-cdf-ws/papers/opera.html
 [4]: http://www.w3.org/TR/html5/
 [5]: http://www.hixie.ch/
 [6]: http://acid2.acidtests.org/
 [7]: http://acid3.acidtests.org/
 [8]: http://ian.hixie.ch/career/resume.html
 [9]: https://www.ibm.com/developerworks/mydeveloperworks/groups/service/forum/topicThread?topicUuid=aa0da43d-32cc-446d-b05d-3f5ea8ca23cc
 [10]: http://www.cn-cuckoo.com/2010/10/21/the-design-of-html5-2151.html