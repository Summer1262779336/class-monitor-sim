# 🐙 如何将代码上传到 GitHub

由于检测到您的电脑尚未安装 Git（或者未配置到系统环境变量中），您需要先安装 Git 才能上传代码。

## 第一步：安装 Git

1.  **下载**: 访问 [Git 官网](https://git-scm.com/download/win) 下载 Windows 版本的安装包。
2.  **安装**: 双击运行安装包，一路点击 "Next"（下一步）即可，保持默认配置。
3.  **验证**: 安装完成后，关闭当前的所有终端窗口，重新打开一个新的终端，输入 `git --version`。如果能看到版本号（如 `git version 2.x.x`），说明安装成功。

## 第二步：配置 Git (首次使用)

在终端中运行以下两行命令，告诉 Git 你是谁（替换为你自己的名字和邮箱）：

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## 第三步：初始化并提交代码

在 VS Code (Trae) 的终端中，确保你在项目根目录 (`D:\小程序开发\class-monitor-sim`)，依次运行：

1.  **初始化仓库**:
    ```bash
    git init
    ```

2.  **添加文件**:
    ```bash
    git add .
    ```

3.  **提交更改**:
    ```bash
    git commit -m "Initial commit: 班干部模拟器 v1.0"
    ```

## 第四步：推送到 GitHub

1.  **创建仓库**:
    *   登录 [GitHub](https://github.com)。
    *   点击右上角的 **+** 号 -> **New repository**。
    *   Repository name 填入 `class-monitor-sim`。
    *   其他保持默认，点击 **Create repository**。

2.  **关联并推送**:
    *   在 GitHub 页面上，你会看到一堆命令。找到 **"…or push an existing repository from the command line"** 这一栏。
    *   复制那三行命令，在你的终端里运行。它们通常长这样：

    ```bash
    git remote add origin https://github.com/你的用户名/class-monitor-sim.git
    git branch -M main
    git push -u origin main
    ```

3.  **完成**: 刷新 GitHub 页面，你应该就能看到你的代码了！

---

### 常见问题
*   **登录验证**: 推送时如果弹出登录框，输入你的 GitHub 账号密码（或使用 Browser 授权）即可。
*   **`.gitignore`**: 我已经帮你检查过了，项目里已经有 `.gitignore` 文件，它会自动忽略 `node_modules` 等不需要上传的文件，不用担心。
