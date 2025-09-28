import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  url: 'https://valaxy.site/',
  lang: 'zh-CN',
  title: 'Feather的小站',
  subtitle: '记录技术，分享技术',
  author: {
    name: 'Feather_Bird',
  },
  description: `
你好，我是Feather_Bird。

我的技术栈集中于Python(flask, streamlit, gradio, OpenCV, pyautogui)，TCP-UDP-HTTP-HTTPS-MQTT等各种通讯协议，Flutter框架。

正在学习深度学习，研究具身智能领域的机械臂，以Franka Research 3为主要研究对象。期待与你的更多交流，我的邮箱是ss1413043898@gmail.com
      `.trim(),
  social: [
    {
      name: 'GitHub',
      link: 'https://github.com/FeatherBirdSu',
      icon: 'i-ri-github-line',
      color: '#6e5494',
    },
    {
      name: '网易云音乐',
      link: 'https://music.163.com/#/user/home?id=412802648',
      icon: 'i-ri-netease-cloud-music-line',
      color: '#C20C0C',
    },
    {
      name: '哔哩哔哩',
      link: 'https://space.bilibili.com/30918191',
      icon: 'i-ri-bilibili-line',
      color: '#FF8EB3',
    },
    {
      name: 'E-Mail',
      link: 'mailto:111223344@feather.cn',
      icon: 'i-ri-mail-line',
      color: '#8E71C1',
    }
  ],

  search: {
    enable: true,
  },

})
