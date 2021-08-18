---
title: webpack dev server 代理api服务的极端方案
author: Shawphy
type: post
date: 2020-05-15T01:40:58+08:00
draft: true
url: /2020/05/webpack-dev-server-proxy-api.html
categories:
  - 未分类

---
之前有试用腾讯的Cloud Stuido，可以支持在线开发调试是极好的。但是遇到个问题是api是用了另一个服务器 https://api.xxx.com/ 这种。一般调用api的话，路径都会带api，比如 https://api.xxx.com/api/xxx 可这偏偏不带。导致的结果是配置dev server调试的时候就很纠结，没办法正常区分需要代理走api的路径和不需要走api的路径。经过一番摸索，翻看了源码，发现可以用

.env.local
```bash
DEV_ENVIRONMENT=TXCS
```

vue.config.js
```js
  devServer: {
    proxy:  process.env.DEV_ENVIRONMENT=="TXCS"?{
      "/":{
        target: 'https://api.xxx.com',
        ws:false,
        cookieDomainRewrite:".access.myide.io",
        autoRewrite:true,
        logLevel:"debug",
        bypass: function(req, res, proxyOptions) {
          if (req.headers.accept.indexOf("text/html") !== -1) {
            console.log("Skipping proxy for browser request.",req.url);
            return "/index.html";
          }
        }
      }
    }:undefined,
    host:"0.0.0.0",
    disableHostCheck: true
  }
  ```