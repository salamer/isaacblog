---
title: "Logistic Regression 的讲解与实现"
date: "2016-03-19"
category: "机器学习"
excerpt: "本文讲解了 `Logistic Regression` 的原理和实现：

1. 梯度上升优化算法的原理
2. **逻辑回归模型**的推导 ($J(\\theta)$)
3. 实际案例分析"
---

# 逻辑回归 (Logistic Regression)

虽然名字里带"回归"，但实际上它是一种 **分类算法**。

## 1. 原理推导

我们希望假设函数 $h_\theta(x)$ 的输出在 0 到 1 之间。因此我们使用 **Sigmoid 函数**：

$$
g(z) = \frac{1}{1 + e^{-z}}
$$

其中 $z = \theta^T x$。

## 2. 代价函数 (Cost Function)

逻辑回归的代价函数定义如下：

$$
J(\theta) = -\frac{1}{m} \sum_{i=1}^{m} [y^{(i)}\log(h_\theta(x^{(i)})) + (1-y^{(i)})\log(1-h_\theta(x^{(i)}))]
$$

我们要做的就是找到使 $J(\theta)$ 最小的 $\theta$ 值。

## 3. 梯度下降

$$
\theta_j := \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)
$$