---
title: Eric Meyer又更新reset css了
author: Shawphy
type: post
date: 2011-01-04T13:06:02+00:00
url: /2011/01/eric-meyer-reset-revisited.html
views:
  - 9137
categories:
  - jQuery

---
前几天Eric Meyer又思考了一下reset.css的问题，于是有所更新，具体为何要这样做，请看原文[Reset Revisited][1]。注意最开始的那句 

NOTE: WORK IN PROGRESS  
USE WITH CAUTION AND TEST WITH ABANDON

使用需谨慎！

<coolcode lang="css">  
/* http://meyerweb.com/eric/tools/css/reset/  
v2.0b1 | 201101  
NOTE: WORK IN PROGRESS  
USE WITH CAUTION AND TEST WITH ABANDON */

html, body, div, span, applet, object, iframe,  
h1, h2, h3, h4, h5, h6, p, blockquote, pre,  
a, abbr, acronym, address, big, cite, code,  
del, dfn, em, img, ins, kbd, q, s, samp,  
small, strike, strong, sub, sup, tt, var,  
b, u, i, center,  
dl, dt, dd, ol, ul, li,  
fieldset, form, label, legend,  
table, caption, tbody, tfoot, thead, tr, th, td,  
article, aside, canvas, details, figcaption, figure,  
footer, header, hgroup, menu, nav, section, summary,  
time, mark, audio, video {  
margin: 0;  
padding: 0;  
border: 0;  
outline: 0;  
font-size: 100%;  
font: inherit;  
vertical-align: baseline;  
}  
/\* HTML5 display-role reset for older browsers \*/  
article, aside, details, figcaption, figure,  
footer, header, hgroup, menu, nav, section {  
display: block;  
}  
body {  
line-height: 1;  
}  
ol, ul {  
list-style: none;  
}  
blockquote, q {  
quotes: none;  
}  
blockquote:before, blockquote:after,  
q:before, q:after {  
content: &#8221;;  
content: none;  
}

/* remember to define visible focus styles!  
:focus {  
outline: ?????;  
} */

/\* remember to highlight inserts somehow! \*/  
ins {  
text-decoration: none;  
}  
del {  
text-decoration: line-through;  
}

table {  
border-collapse: collapse;  
border-spacing: 0;  
}  
</coolcode>

 [1]: http://meyerweb.com/eric/thoughts/2011/01/03/reset-revisited/