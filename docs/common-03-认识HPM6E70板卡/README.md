---
title: 认识 HPM6E70 板卡
---

# 认识 HPM6E70 板卡

进入二期驱动、应用与设备树开发之前，先不写代码，快速确认 HPM6E70 核心板上有哪些关键器件、它们怎样连接，以及 Zephyr Board 与设备树需要描述哪些硬件。

## 从芯片丝印确认主控制器

<div style={{ overflow: 'hidden', borderRadius: '12px', aspectRatio: '16 / 10' }}>
  <img
    src={require('./images/hpm6e70-chip-marking.webp').default}
    alt="HPM6E70 板卡与芯片丝印"
    width={1600}
    height={1600}
    fetchPriority="high"
    decoding="async"
    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 50%', transform: 'scale(1.48)', display: 'block' }}
  />
</div>

芯片第二行是 `HPM6E70`。本工程以实物丝印为准；原理图中的早期名称不能替代实际器件型号。

HPM6E70 属于 HPM6E00 系列。板上使用的完整型号是 `HPM6E70IGN1`：`HPM6E70` 表示芯片的功能配置，`IGN1` 表示工业温度等级、BGA196 封装和版本信息。

## HPM6E70 内置了哪些资源

先把“芯片内部资源”和“板卡外接器件”分开。HPM6E70 内部已经集成处理器、SRAM 和多种外设控制器；板上的 NOR Flash、SDRAM、LED 和接口插座则是连接到芯片引脚上的外部资源。

| 类别 | HPM6E70 片内资源 | 可以完成什么 |
| --- | --- | --- |
| 处理器 | 2 个 32 位 RISC-V 内核，最高 600 MHz，带浮点、DSP 和 FFA 协处理器 | 运行 Zephyr、应用程序和实时控制算法 |
| 片内存储 | 2080 KB SRAM、128 KB Boot ROM、4096 位 OTP | 保存运行数据、执行启动程序和存放一次性配置 |
| 通用通信 | 17 个 UART、8 个 SPI、8 个 I2C、8 个 CAN-FD、1 个高速 USB 控制器 | 连接串口设备、传感器、CAN 总线和 USB 设备 |
| 定时与数据搬运 | 9 组通用定时器、5 个看门狗、1 个 RTC、两组 32 通道 DMA | 计时、监控程序运行并在外设与内存之间搬运数据 |
| 运动与模拟 | 4 组 8 通道高分辨率 PWM、4 个 16 位 ADC、8 个模拟比较器，以及编码器接口 | 驱动电机、采集模拟信号和读取位置传感器 |
| 工业网络 | EtherCAT 从站控制器和 1 个千兆以太网控制器 | 实现实时工业以太网通信；本板所用 BGA196 封装可引出 2 个 EtherCAT 端口 |
| 外部存储接口 | XPI、FEMC 和 PPI | 连接串行 NOR Flash、SDRAM、SRAM 或并行外设 |
| 通用输入输出 | BGA196 封装最多引出 148 个 GPIO | 连接 LED、按键和其他数字信号 |

这些数量表示芯片内部拥有的控制器或封装能够引出的资源，并不代表开发板已经把它们全部接到插针或接口上。一个引脚还可能在 GPIO、UART、SPI 等功能之间复用，实际使用哪项功能由原理图、引脚复用配置和 Zephyr Devicetree 共同决定。

:::note HPM6E70 没有片内程序 Flash

型号中的 `0` 表示不内置 Flash 和以太网 PHY。因此，固件需要保存在板载 NOR Flash 中；芯片虽然内置以太网控制器，但要连接网线仍需外部 PHY 和相应电路。

:::

更完整的资源数量和型号差异可查阅先楫半导体的 [HPM6E00 系列数据手册 Rev0.9](https://www.hpmicro.com/Public/Uploads/uploadfile/files/20250110/HPM6E00DSV09.pdf)。

## 板卡上的四类核心资源

| 资源 | 本板器件或连接 | 后续用途 |
| --- | --- | --- |
| 主控制器 | HPM6E70 | 执行 Zephyr 与应用代码 |
| 程序存储器 | U5，MX25L12833F，16 MiB NOR Flash | 保存断电后仍需保留的固件 |
| 扩展内存 | U9，IS42S16160J，32 MiB SDRAM | 为较大的数据缓冲区提供运行空间 |
| 观察接口 | 绿色 LED、UART0、JTAG | 观察运行状态、日志和调试连接 |

![UART、LED 与 Flash 原理图](./images/uart-led-flash-schematic.png)

从原理图可读出三条后面会直接写进 Board 的连接：

- UART0 的 `TX/RX` 使用 `PA00/PA01`；
- 绿色 LED 接在 `PC22`，GPIO 输出低电平时点亮；
- U5 是板载 16 MiB SPI NOR Flash，程序通过 XPI 映射区运行。

## 一个 USB-C 口包含多组信号

![USB-C 与 UART 网络](./images/usb-c-uart-schematic.png)

板卡 USB-C 的 `D+/D-` 是 HPM6E70 的原生 USB；`SBU1/SBU2` 引出了 UART0。普通 USB 数据线不会自动把 SBU 上的 UART 信号转换成 COM 端口。后续串口观察需要分离器把 SBU 信号引出，再交给带 USB-UART 功能的调试器。

JTAG 与 UART 是两条不同通道：JTAG 用来停止 CPU、烧录和调试，UART 用来输出运行日志。它们可以由同一块 DshanPI USBToolBox 调试器提供，但不能混为同一组信号。

## 获取完整硬件原理图与外设资料

核心板、扩展底板与配套外设模块的完整 PDF 原理图和数据手册都**已内置在课程完整工程包的 `hardware/` 目录中**（工程包下载与解压方法见 [获取源码与编译烧录](../start-04-获取源码与编译烧录/README.md#第一步下载并解压工程包)，百度网盘提取码 `kdqu`）：

| 资料内容 | 工程内路径 | 说明 |
| --- | --- | --- |
| **HPM6E70 核心板原理图** | `hardware/开发板/DshanMCU-HPM6E8Y_SCH_V1.pdf` | 文件名沿用早期工程名称 `HPM6E8Y`，与当前板卡电路一致，芯片型号以实物丝印 `HPM6E70` 为准 |
| **扩展底板原理图** | `hardware/开发板/DshanMCU-F103_baseboard.pdf` | 套件共用的 13 路外设扩展底板原理图，可核对 `M1`–`M13` 插座与核心板排针连接 |
| **OLED 屏幕资料** | `hardware/模块资料/OLED/` | 含 `2_0.96OLED-IIC-原理图.pdf`、`SSD1306` 手册与 I2C 总线协议手册 |
| **MPU6050 姿态模块资料** | `hardware/模块资料/MPU6050/` | 含 MPU-6000/6050 中英文数据手册与寄存器手册 |
| **其他配套外设模块手册** | `hardware/模块资料/` | 含 `DHT11`、`HC-SR04`、`HS0038`、`LED_RGB`、`W25Q64JV`、旋转编码器、有源/无源蜂鸣器等 PDF |
| **HPM6E00 芯片数据手册** | [HPM6E00DSV09.pdf（先楫官方）](https://www.hpmicro.com/Public/Uploads/uploadfile/files/20250110/HPM6E00DSV09.pdf) | 查阅芯片引脚复用功能、外设控制器规格与系列型号差异 |

## 本课得到的硬件记录

后续创建 Board 时会使用下面这组已确认信息：

```text
MCU       HPM6E70
UART0     PA00 / PA01，115200 8N1
LED       PC22，低电平点亮
NOR Flash MX25L12833F，16 MiB
SDRAM     IS42S16160J，32 MiB
调试接口  JTAG
```

到这里，核心板的硬件事实已经确认：在二期编写设备树与外设驱动时可随时对照本页；后续进入三期从零移植 Board 时，也会直接以这份硬件记录为输入。

下一篇：[第 1 课：从 example-application 认识标准工程](../p2-01-从example-application认识标准工程/README.md)
