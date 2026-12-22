---
title: "博客终于迁到 GitHub Pages 了"
date: 2026-12-22T16:28:00+08:00
categories:
  - 本站动态
tags:
  - hugo
  - github-pages
---

今年 AI 厉害得有点夸张了，以前很多懒得折腾的事，现在把需求说清楚丢给 AI，很快就能弄完。趁着这股劲，索性把博客彻底搬完了。

其实 2021 年我就写过一篇[《从 WordPress 迁移到 Hugo》](/2021/08/migrate-from-wordpress-to-hugo.html)，不过那会儿只弄了一半。文章导进 Hugo 了，但一直挂在 Cloudflare Pages 的测试地址上，评论更是留了句“以后再说”，一鸽就鸽了五年。这回终于正式切到 GitHub Pages 了，构建部署用的 GitHub Actions，配置是让 AI 帮我写的。

这次搬家我提得最多的要求就是尽量保住以前的所有链接。2008 年刚开博客那会儿还在用 PJBlog，后来换 WordPress，换过好几家主机，好在这么多年文章的 URL 一直都是 `/年/月/xxx.html`，这次继续开着 Hugo 的 `uglyURLs = true`，老文章的地址一个都没变。不过 GitHub Pages 不像 Cloudflare Pages 会自动做路径匹配，如果有人访问带末尾斜杠的 `.html/` 链接就会直接 404，所以我让 AI 在 `404.html` 里加了段脚本处理：

```js
const url = new URL(location.href);
if (/\/\d{4}\/\d{2}\/[^/]+\.html\/$/.test(url.pathname)) {
  url.pathname = url.pathname.slice(0, -1);
  location.replace(url.href);
}
```

还有个小坑是 GitHub Actions 拿到的 `base_url` 有时候是 `http://shawphy.com/`，也让 AI 在构建脚本里统一换成了 `https://`。

除了博客正文，旧主机根目录下当年还放了不少乱七八糟的文件。`/wp-content/uploads/` 里的图片，以前写文章配的 `/demo/`、`/down/`、`/lab/`、`/share/`，还有 2010 年[帮《锋利的 jQuery》临时托管的官网](/2010/01/new-url-for-our-book.html) `/book/`（这一临时就放了十几年🤣）。这些我都想留着，直接按原路径搬进了 `static/`。至于一百多篇老文章里坏掉的图片链接、早就改名的 `shawphy.github.com` 地址，还有以前从 WordPress 导出弄坏的代码块，我自己肯定没耐心一篇篇查，直接丢给 AI 全站扫了一遍改掉了，连 2008 年文章里缺掉的一张 `images/mail.png` 小图标都给翻了出来。

中间我还动过念头，想把旧主机上的 `/podcast/` 也救一下。那是早年用来听 60-Second Science、VOA、BBC、NPR 留下的几个 XML 和 PHP 脚本。AI 帮我把静态文件搬过来了，还写了 Cloudflare Worker 来接管那几个 `.php` 地址。结果测了一下发现上游的源和音频早就全挂了，只能删掉拉倒。

2021 年拖着没弄的评论这回也顺手解决了。我不想再依赖第三方评论服务，哪天倒闭或者被墙了又要丢数据，所以让 AI 把旧 WordPress 里 2008 年到 2017 年的八百多条老评论导成了静态的 `data/comments.json`，直接渲染在文章下面。新评论就接了 Giscus，数据存在 GitHub Discussions 里，跟博客放在一块儿省心。顺便也让 AI 照着 `ananke` 主题改了套像素风的外观，加了站内搜索和明暗切换，首页放了只柴犬。以前自己写博客从来懒得折腾样式，现在有 AI 帮忙确实方便太多了。

其实早年很多中文个人博客现在都打不开了，404 的 404，域名过期变博彩站的变博彩站。我这里写的大多也是当年折腾 jQuery、IE6 时候的旧东西，现在估计也没什么人看，但既然留到了今天，能保住的链接还是尽量保住吧。全静态化放到 GitHub 上基本不用管它，连这篇博客本身都是让 AI 帮我写的，以后还会不会亲自写估计很难说了，但至少保证之前的那些以后还能用来互联网考古😂
