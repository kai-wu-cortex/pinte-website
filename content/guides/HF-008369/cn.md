---
topic_id: HF-008369
lang: cn
slug: why-register-shift-hologram-placement-error-happens-film-label-facestock-narrow-web-co-0gwjhwv
status: published
cluster: troubleshooting
intent: troubleshooting
title: "标签机重启后冷烫套位漂移，怎样判断是固定偏差还是累积偏差？"
description: "记录停机前后冷烫相对印刷标的正负偏差，沿走料和横向分别量，区分固定偏位与逐张累积的误差。"
primary_keyword: "卷筒标签套准漂移"
related_products: ["DIGITAL"]
related_guides: ["uv-cold-foil-troubleshooting","hot-stamping-foil-substrate-compatibility-and-compliance"]
author: PINTE 技术团队
reviewer: PINTE 应用工程师
date_published: '2026-07-16'
date_modified: '2026-12-26'
hero_image: /images/guides/inline/narrow-web-cold-foil-label-printing-1200x675.webp
hero_alt: "窄幅印刷线上的银色卷材与标签"
answer: "别只拿重启时第一枚标签去调套准。固定偏位和重复节距不合，在一张上看起来相似，处理办法却不同。"
faqs:
  - question: "是不是要直接重制印版？"
    answer: "先对比单独印胶样和印刷标。图像位置本来正确时，重制印版不能解决走料漂移。"
sources:
  - label: "UNIVACCO"
    title: "窄幅冷烫应用说明"
    url: "https://www.univacco.com/narrow-web-cold-foil.htm"
  - label: "K Laser Technology"
    title: "柔印冷烫故障排查"
    url: "https://coldfoil.com/2026/04/13/cold-foil-troubleshooting-for-flexo-printers/"
---

## 把偏差按正负排成一列

留停机前合格段、重启后的连续几版和稳速段。以同一印刷十字线为零点，前后偏差用正负号区分，横向另记。测烫印轮廓，不测会随角度移动的彩虹亮带。

## 看偏差怎么走

一直同向偏相同距离，先查工位基准；偏差逐版增大，核对版周设置与膜材伸长。只在提速时跳动、随后恢复，则翻看重启与张力记录。

最终参数需在实际基材、量产设备、正式图稿和目标速度下打样确认。 [UV 冷烫试机记录表（PDF）](/resources/uv-cold-foil-trial-cn.pdf)

接着核对：[镭射标志跑位，是胶图没套准，还是箔上的图案跑了？](/cn/guides/why-register-shift-hologram-placement-error-happens-film-label-facestock-narrow-web-co-1fums44/)
