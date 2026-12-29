# Instructions & Skills

[简体中文](README.md) · English

Edit AGENTS.md, manage skills and MCP servers, and inspect token and invocation counts in one panel.

![Skill filters and sources](https://raw.githubusercontent.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/main/docs/images/catalog.webp)

DSH 0.4.0-rc.1 verified by source review, automated checks and isolated Web loading. Desktop testing on this version is pending.

Plugin Node.js range `^22.19.0 || >=24.0.0`

## Install and use

In DSH Desktop, open Plugins → Add plugin → Git repository and paste this URL. Quit and reopen DSH after installation.

```text
https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager.git
```

Open Plugins → My Plugins → Instructions & Skills → Settings to edit preferences directly. Use DSH’s plugin controls to enable or disable the plugin. When two editors on the same host save the same instruction or skill, the first save wins. Review the conflict before overwriting it with the other draft.

Open Other Plugins in the sidebar and select instructions, skills or MCP. Keep a single installation to avoid duplicate registration with upstream `dsh-skill-hub`.

## Manage local skills

- Open a skill to review its instructions, source and discovery issues, then edit or toggle it.
- Use Market → Scan → Import to add skills. Check the source and contents before importing.
- Editing instruction files changes local files. The MCP page applies server settings without a success message.

[Guide and troubleshooting](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/docs/guide.md) · [Development](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/CONTRIBUTING.md)

## Sources and licensing

Original code and documentation by iBobby use [MITNC-1.0](LICENSE). [Upstream material from cheshireez/dsh-skill-hub](https://github.com/iBobby-DSH-Plugins/dsh-custom-instruction-manager/blob/main/THIRD_PARTY_NOTICES.md) remains under MIT, exempt from MITNC restrictions.
