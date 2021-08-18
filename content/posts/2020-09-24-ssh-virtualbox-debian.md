---
title: ssh 连接 virtualbox 虚拟机并解决乱码问题
author: Shawphy
type: post
date: 2020-09-24T08:10:46+00:00
url: /2020/09/ssh-virtualbox-debian.html
categories:
  - 未分类

---
装了个debian但没装桌面，进去乱码，就用ssh访问，默认NAT情况下只需要在虚拟机设置，网络，高级，端口转发里添加22端口就行了，就可以直接通过127.0.0.1:22进去了  
至于乱码  
apt update  
apt install -y locales  
sed -i &#8216;s/# zh\_CN.UTF-8 UTF-8/zh\_CN.UTF-8 UTF-8/&#8217; /etc/locale.gen  
cat >/etc/default/locale <<-&#8216;EOF&#8217;  
LANG=&#8221;zh_CN.UTF-8&#8243;  
LANGUAGE=&#8221;zh_CN:zh&#8221;  
EOF  
locale-gen

ref: https://www.v2ex.com/t/647598