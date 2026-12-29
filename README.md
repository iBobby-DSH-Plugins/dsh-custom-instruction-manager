# 指令与技能管理

简体中文 · [English](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/README.en.md)

在同一面板编辑 AGENTS.md、管理技能和 MCP 服务，查看 Token 与调用统计。

![按来源分组的技能目录和筛选器](https://raw.githubusercontent.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/main/docs/images/catalog.webp)

已验证 DSH 0.4.0-rc.1 的源码、自动化检查及隔离 Web 加载，尚未在该版 Desktop 实测。

插件声明的 Node.js 版本范围 `^22.19.0 || >=24.0.0`

## 安装与使用

在 DSH Desktop 的「插件 → 添加插件 → Git 仓库」中粘贴以下地址，安装后完全退出并重新打开 DSH。

```text
https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager.git
```

进入「插件 → 我的 → 指令与技能管理 → 设置」即可编辑选项。启停插件请使用 DSH 自带的开关。同一宿主同时编辑一份指令或技能时，先保存的版本生效。后续保存遇到冲突会保留草稿，供你核对。

打开侧边栏的「其他插件」，选择指令、技能或 MCP 页面。请只安装一个版本，避免与上游 `dsh-skill-hub` 重复注册。

## 管理本地技能

- 打开技能检查说明、来源与发现问题，再编辑或切换启用状态。
- 从「市场 → 扫描 → 导入」添加技能。导入前检查来源与内容。
- 修改指令文件会写回本地。MCP 页面管理当前服务配置，修改生效后不显示成功提示。

[使用与排错](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/docs/guide.zh.md) · [开发](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/CONTRIBUTING.md)

## 来源与许可

iBobby 的原创代码和文档采用 [MITNC-1.0](LICENSE)。[cheshireez/dsh-skill-hub 的上游内容](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/THIRD_PARTY_NOTICES.md)保留 MIT 许可，不受 MITNC 附加限制。
