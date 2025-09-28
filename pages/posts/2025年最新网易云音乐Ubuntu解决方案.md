---
title: 2025年最新网易云音乐Ubuntu解决方案
date: 2025-09-28
updated: 2025-09-28
categories: Ubuntu 使用技巧
tags:
  - ubuntu
top: 1
---


# 方法1-官方老版本
> 简单，按照操作来即可，界面是老版本。对`HiDPI`支持不好。

## 一、安装编译时依赖，结束后可选择卸载

```bash
sudo apt install gcc
sudo apt install libvlccore-dev # 不确定有没有用
sudo apt install libvlc-dev
```

## 二、准备资源

```bash
# 准备安装包
wget https://d1.music.126.net/dmusic/netease-cloud-music_1.2.1_amd64_ubuntu_20190428.deb

# 准备patch文件
wget -O patch.c https://aur.archlinux.org/cgit/aur.git/plain/patch.c?h=netease-cloud-music
```

## 三、安装

```bash
# 安装安装包
sudo dpkg -i netease-cloud-music_1.2.1_amd64_ubuntu_20190428.deb

# patch
cc -O2 -fPIC -shared -I /usr/include/vlc/plugins/ -o libnetease-patch.so patch.c

sudo install -D -m644 libnetease-patch.so /opt/netease/netease-cloud-music/libnetease-patch.so
```
## 四、编辑并写入内容

```bash
sudo nano /opt/netease/netease-cloud-music/netease-cloud-music.bash
```

覆盖写入内容如下

```bash
HERE="$(dirname "$(readlink -f "${0}")")"
trap 'kill $(jobs -p)' SIGINT SIGTERM EXIT
export LD_LIBRARY_PATH="${HERE}"/libs
export QT_PLUGIN_PATH="${HERE}"/plugins 
export QT_QPA_PLATFORM_PLUGIN_PATH="${HERE}"/plugins/platforms
export QT_QPA_PLATFORM=xcb # wayland 需要
export LD_PRELOAD="${HERE}"/libnetease-patch.so
cd /usr/lib/x86_64-linux-gnu
exec "${HERE}"/netease-cloud-music $@
```

## 五、若无法联网
```bash
sudo nano /usr/share/applications/netease-cloud-music.desktop


```

请你找到 exec 那一行，改为下面的内容（主要是添加-no-sandbox）
```bash
Exec=sh -c "unset SESSION_MANAGER && netease-cloud-music -no-sandbox %U"
```

# 方法2-使用`wine`转译
> 方法复杂，界面是新版本，可支持`HiDPI`。

请参考

https://k7tmiz.com/posts/e85c1bad.html

https://renil.cc/archives/47/

注意：要安装msvs运行库，riched20还有webview2。
字体方面要安装arail32，times32，courie32字体
