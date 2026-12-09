<!--
姓名：张钧乔 | 学号：24002100213 | 时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
-->

---
name: github-commit-push
description: 将当前项目改动提交并推送到 GitHub 仓库 elowen527/213_zjq。当用户要求提交代码、commit、push、同步到 GitHub 时使用。不用于初始化仓库、处理合并冲突或强制推送。
---

# 提交到 GitHub

把当前工作区的改动提交并通过 SSH 推送到 `git@github.com:elowen527/213_zjq.git`（公钥已配置，无需输入密码）。

## 前置检查

1. 确认位于项目根目录，`git remote -v` 中 `origin` 应指向 `elowen527/213_zjq`；若不是，执行
   `git remote set-url origin git@github.com:elowen527/213_zjq.git`。
2. 记录当前分支名：`git branch --show-current`（本项目通常是 `master`）。
3. 查看改动：`git status --short` 与 `git diff --stat`。若暂存区与工作区均无改动，直接告知用户「没有需要提交的改动」并结束。

## SSH 连接（22 端口不可用，固定走 443）

本机访问 `github.com:22` 会被拒绝，仓库已配置：

```bash
git config core.sshCommand "C:/Windows/System32/OpenSSH/ssh.exe -o HostName=ssh.github.com -p 443 -o StrictHostKeyChecking=accept-new"
```

- 必须使用 Windows 自带 OpenSSH；Git Bash 自带的 ssh 在中文用户名下 HOME 会乱码，导致找不到私钥。
- 换机器或配置丢失时，先执行上面的命令，再用
  `ssh -T -o HostName=ssh.github.com -p 443 git@github.com` 验证（应返回 `Hi elowen527!`）。


## 提交

1. 暂存全部应提交内容：`git add -A`。
2. 排除不应入库的文件（`.gitignore` 已忽略 `node_modules/`、`.env`、`*.doc`、`*.docx`、`.trae/`、`font_*/`）。若 `git status` 仍出现 Office 锁文件（形如 `~$xxx.xlsx`）或临时文件，先移除或用 `git restore --staged <path>` 取消暂存，不要提交。
3. 复核暂存清单：`git diff --cached --stat`，确认无密钥、无依赖目录、无超大无关文件。
4. 提交信息沿用仓库现有风格：`<类型>: <中文概述>`，类型取 `feat` / `fix` / `docs` / `chore`，例如
   `git commit -m "docs: 更新 README 与项目规模统计"`。
   不要添加任何 AI 署名或工具尾注。

## 推送

1. 再次确认 `git log --oneline -3` 内容符合预期。
2. 首次推送该分支时使用 `git push -u origin <分支名>`，之后可用 `git push`。
3. 推送完成后输出：提交哈希（`git rev-parse --short HEAD`）、分支、远程地址、`git status` 是否为 clean。

## 约束

- 禁止 `git push --force`、`--force-with-lease`、改写历史（`rebase -i`、`reset --hard` 到远程）或删除远程分支。
- 推送失败时先读完整报错：认证失败用 `ssh -T -o HostName=ssh.github.com -p 443 git@github.com` 验证公钥；网络超时则重试一次，仍失败即停止并报告，不要更换传输方式反复尝试。
- 不提交 `backend/.env`、`node_modules/`、截图原始目录等已在 `.gitignore` 中的内容。
