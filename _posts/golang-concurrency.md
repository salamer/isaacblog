---
title: "Go 语言并发编程实战：Goroutines"
date: "2025-01-15"
category: "后端开发"
excerpt: "Go 语言最强大的特性莫过于 `Goroutine` 和 `Channel`。

* 什么是 **CSP** 模型？
* 如何使用 `select` 避免死锁？
* 实际项目中的并发模式"
---

# Goroutine 与 Channel

Go 语言通过 `go` 关键字不仅让并发变得极其简单，还非常轻量级。

## 1. 启动一个 Goroutine

只需要在函数调用前加上 `go`：

```go
package main

import (
	"fmt"
	"time"
)

func say(s string) {
	for i := 0; i < 5; i++ {
		time.Sleep(100 * time.Millisecond)
		fmt.Println(s)
	}
}

func main() {
	go say("world") // 开启一个新的 Goroutine
	say("hello")    // 当前 Goroutine
}