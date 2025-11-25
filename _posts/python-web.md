---
title: "如何实现一个 Python 的 Web 后端框架"
date: "2016-06-03"
category: "WEB开发"
excerpt: "本文简单讲解了怎样编写一个 Python 的 Web 后端框架，内容包括：

* **WSGI** 协议详解
* 简单的 Web 框架实现
* 对于 `大型框架` 的构思

> 最近实在太忙了，终于有时间更新博客了..."
---

# Python Web 框架实现原理

我们要实现一个符合 WSGI 标准的框架。

## 1. WSGI 协议

WSGI 是 Python Web Server Gateway Interface 的缩写。它定义了 Web 服务器和 Web 应用程序之间的一种简单而通用的接口。

## 2. 代码实现

这是一个简单的 `Hello World` 实现，使用了 `wsgiref` 库：

```python
from wsgiref.simple_server import make_server

def application(environ, start_response):
    status = '200 OK'
    headers = [('Content-type', 'text/plain; charset=utf-8')]
    start_response(status, headers)
    
    return [b"Hello World, Aljun!"]

httpd = make_server('', 8000, application)
print("Serving on port 8000...")
httpd.serve_forever()