---
sidebar_position: 0
sidebar_label: 课程介绍
title: RA6M5 Zephyr 快速入门
slug: /ra6m5/
hide_title: true
hide_table_of_contents: true
---

import Link from '@docusaurus/Link';
import styles from './overview.module.css';

<div className={styles.overview}>
  <section className="course-hero" aria-labelledby="ra6m5-course-title">
    <div className="course-hero__copy">
      <span className="course-hero__eyebrow">RA6M5 Zephyr 快速入门</span>
      <h1 id="ra6m5-course-title">从应用开发到设备驱动</h1>
      <p className="course-hero__lead">基于 DShanMCU RA6M5 开发板，一根 USB-C 线直连、工程内置全部工具链，从点亮板载 LED 逐步掌握 Zephyr 应用开发与自定义设备驱动。</p>
      <div className={`course-hero__actions ${styles.heroActions}`}>
        <Link className="course-button course-button--primary" to="/docs/ra6m5/preparation/project-and-board/">开始之前准备 →</Link>
        <a className={`course-button ${styles.videoButton}`} href="https://video.100ask.net/p/t_pc/course_pc_detail/big_column/p_6b20fc14e4b0694c5c28d314" target="_blank" rel="noopener noreferrer"><svg className={styles.playIcon} viewBox="0 0 16 16" aria-hidden="true"><path d="M5.25 3.65a.75.75 0 0 1 1.13-.65l6.5 4.35a.75.75 0 0 1 0 1.3l-6.5 4.35a.75.75 0 0 1-1.13-.65v-8.7Z" fill="currentColor" /></svg><span>配套视频教程</span><span aria-hidden="true">↗</span></a>
        <Link className="course-button course-button--text" to="/docs/ra6m5/application/example-application/">已完成准备，进入第 1 章</Link>
      </div>
      <div className="course-hero__facts" aria-label="课程特点">
        <span>一根 USB-C 线直连</span>
        <span>工程内置全套工具链</span>
        <span>9 个板载外设示例</span>
      </div>
    </div>
    <figure className="course-hero__visual">
      <div className="course-hero__image">
        <img src={require('./images/ra6m5-board-front.jpg').default} alt="DShanMCU RA6M5 开发板正面实物图" width={957} height={834} fetchPriority="high" decoding="async" />
      </div>
      <figcaption>
        <strong>DShanMCU RA6M5 开发板</strong>
        <span>板载外设与 WCH-Link 调试器 · 一根 USB-C 线连接电脑</span>
      </figcaption>
    </figure>
  </section>

  <section aria-labelledby="ra6m5-curriculum">
    <h2 id="ra6m5-curriculum">课程安排</h2>
    <div className={styles.stages}>
      <section className={styles.stage} aria-labelledby="ra6m5-preparation">
        <span className={styles.stageNumber} aria-hidden="true">00</span>
        <div className={styles.stageIntro}>
          <h3 id="ra6m5-preparation">开始之前</h3>
          <p>连接开发板并确认串口，获取完整工程配置 VS Code，编译烧录第一个闪灯程序。</p>
        </div>
        <ul className={styles.lessons}>
          <li><Link to="/docs/ra6m5/preparation/project-and-board/">连接开发板<span aria-hidden="true">→</span></Link></li>
          <li><Link to="/docs/ra6m5/preparation/vscode/">获取工程与配置 VS Code<span aria-hidden="true">→</span></Link></li>
          <li><Link to="/docs/ra6m5/preparation/build-flash-debug/">编译烧录第一个闪灯程序<span aria-hidden="true">→</span></Link></li>
        </ul>
      </section>
      <section className={styles.stage} aria-labelledby="ra6m5-application">
        <span className={styles.stageNumber} aria-hidden="true">01</span>
        <div className={styles.stageIntro}>
          <span className={styles.stageLabel}>第一篇</span>
          <h3 id="ra6m5-application">Zephyr 应用开发</h3>
          <p>从课程工程结构认识 Zephyr，编写应用并通过设备接口访问板载器件。</p>
        </div>
        <ul className={styles.lessons}>
          <li><Link to="/docs/ra6m5/application/example-application/">1. 认识课程工程的 Zephyr 结构<span aria-hidden="true">→</span></Link></li>
          <li><Link to="/docs/ra6m5/application/first-application/">2. 编写第一个 Zephyr 应用<span aria-hidden="true">→</span></Link></li>
          <li><Link to="/docs/ra6m5/application/devicetree-and-device-model/">3. Zephyr 设备驱动的使用<span aria-hidden="true">→</span></Link></li>
        </ul>
      </section>
      <section className={styles.stage} aria-labelledby="ra6m5-drivers">
        <span className={styles.stageNumber} aria-hidden="true">02</span>
        <div className={styles.stageIntro}>
          <span className={styles.stageLabel}>第二篇</span>
          <h3 id="ra6m5-drivers">Zephyr 驱动开发</h3>
          <p>沿已有驱动理解设备模型，再逐步完成自定义驱动与应用的配合。</p>
        </div>
        <ul className={styles.lessons}>
          <li><Link to="/docs/ra6m5/drivers/framework/">4. Zephyr 设备驱动模型<span aria-hidden="true">→</span></Link></li>
          <li><Link to="/docs/ra6m5/drivers/implementation-and-registration/">5. 编写第一个 Zephyr 设备驱动<span aria-hidden="true">→</span></Link></li>
        </ul>
      </section>
    </div>
  </section>

  <section aria-labelledby="ra6m5-references">
    <h2 id="ra6m5-references">工程参考与视频</h2>
    <div className={styles.referenceLinks}>
      <Link to="/docs/ra6m5/reference/hardware/"><strong>RA6M5 芯片与硬件<span aria-hidden="true">→</span></strong><span>芯片规格、瑞萨官方框图与板载接口。</span></Link>
      <Link to="/docs/ra6m5/reference/examples/"><strong>配套示例详解<span aria-hidden="true">→</span></strong><span>按功能查看 9 个应用的用途、操作、运行结果与编译命令。</span></Link>
      <a href="https://video.100ask.net/p/t_pc/course_pc_detail/big_column/p_6b20fc14e4b0694c5c28d314" target="_blank" rel="noopener noreferrer"><strong>配套视频教程<span aria-hidden="true">↗</span></strong><span>结合实操录屏同步跟学，覆盖环境搭建、应用开发与驱动编写。</span></a>
    </div>
  </section>

  <section aria-labelledby="ra6m5-requirements">
    <h2 id="ra6m5-requirements">开始课程前</h2>
    <div className="course-requirements">
      <div>
        <strong>硬件</strong>
        <span className="course-requirements__description">DShanMCU RA6M5 开发板与一根支持数据传输的 USB Type-C 线。</span>
      </div>
      <div>
        <strong>开发主机</strong>
        <span className="course-requirements__description">Windows 电脑与 VS Code，使用课程工程配套的内置工具链和板卡支持。</span>
      </div>
      <div>
        <strong>已有知识</strong>
        <span className="course-requirements__description">能够编写 C 程序，了解 RTOS 中线程、消息队列和中断的基本用法。</span>
      </div>
    </div>
    <div className={styles.startRow}>
      <p>准备好开发板，从连接 Debug 接口开始第一个 Zephyr 工程。</p>
      <Link className="course-button course-button--primary" to="/docs/ra6m5/preparation/project-and-board/">连接开发板 →</Link>
    </div>
  </section>
</div>
