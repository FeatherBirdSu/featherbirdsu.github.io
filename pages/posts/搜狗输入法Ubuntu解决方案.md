---
title: 搜狗输入法Ubuntu解决方案
date: 2025-09-28
updated: 2025-09-28
categories: Ubuntu 使用技巧
tags:
  - ubuntu
top: 1
---

## 安装方法

> 前往官方下载页面：[https://shurufa.sogou.com/linux](https://link.zhihu.com/?target=https%3A//shurufa.sogou.com/linux "https://shurufa.sogou.com/linux")
> 
> 1. 选择 `Linux 个人版`
> 2. 选择 `X86_64` 架构
> 3. 下载 sogoupinyin_4.2.1.145_amd64.deb安装包

对于`Ubuntu 22.04 LTS`，切到存有安装包的文件夹，直接执行下面的指令即可
```bash
sudo purge ibus

sudo apt install fcitx

sudo dpkg -i sogoupinyin_4.2.1.145_amd64.deb

sudo cp /usr/share/applications/fcitx.desktop /etc/xdg/autostart/

# 安装必要的依赖包
sudo apt install libqt5qml5 libqt5quick5 libqt5quickwidgets5 qml-module-qtquick2

sudo apt install libgsettings-qt1

sudo apt install -f
```

## 若出现闪烁请参考
### 1. 卸载 ibus 和 fcitx5。

```bash
# 更新系统软件包
sudo apt update

# 卸载 Fcitx5 和 IBus（如果存在）
sudo apt remove --purge fcitx5* ibus*

# 清理系统残留
sudo apt autoremove && sudo apt autoclean
```

### 2. 安装fcitx4。

```bash
# 安装 Fcitx4 输入法框架
sudo apt install fcitx

# 设置 Fcitx 开机自启动
sudo cp /usr/share/applications/fcitx.desktop /etc/xdg/autostart/
```

### 3. 安装搜狗拼音Linux版本。

依照前文【安装方法】操作即可

### 4. 强制使用 Xorg显示服务器（不然输入法会闪烁，没法用）


```bash
# 编辑 GDM 配置文件
sudo nano /etc/gdm3/custom.conf

# 找到以下行并取消注释（删除行首的 #）：
# WaylandEnable=false

# 修改后应该是：
WaylandEnable=false
```

### 5. 安装GTK4 相关的库（不然无法在其他应用中进行输入）


```bash
sudo apt install *gtk4
```

### 6. 重启系统。


```bash
sudo reboot
```

## 参考资料

1. [https://zhuanlan.zhihu.com/p/1924444784191313056](https://zhuanlan.zhihu.com/p/1924444784191313056 "https://zhuanlan.zhihu.com/p/1924444784191313056")
2. [Ubuntu安装搜狗输入法（很详细！）-CSDN博客](https://blog.csdn.net/qq_44684757/article/details/135991216 "Ubuntu安装搜狗输入法（很详细！）-CSDN博客")
3. [https://zhuanlan.zhihu.com/p/1903422160833327707](https://zhuanlan.zhihu.com/p/1903422160833327707 "https://zhuanlan.zhihu.com/p/1903422160833327707")
4. https://jishuzhan.net/article/1943123608909426689