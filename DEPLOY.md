# 🚀 班干部模拟器 - 线上部署指南

恭喜你！你的游戏已经开发完成，现在可以把它发布到互联网上，让更多人玩到了。

本项目是基于 **Vite + React** 构建的静态网站，非常适合部署到 **Vercel** 或 **Netlify** 等平台。这些平台提供免费的静态网站托管服务，且配置非常简单。

## 📦 方式一：使用 Vercel 部署（推荐）

Vercel 是目前部署 React 应用最简单、最快的方式。

### 步骤：

1.  **注册/登录 Vercel**: 访问 [vercel.com](https://vercel.com/) 并使用 GitHub 账号登录。
2.  **导入项目**:
    *   在 Vercel 控制台点击 **"Add New..."** -> **"Project"**。
    *   选择 **"Import"** 你的 GitHub 仓库（如果你还没把代码传到 GitHub，请先上传）。
3.  **配置项目** (通常保持默认即可):
    *   **Framework Preset**: Vite
    *   **Root Directory**: `./` (默认)
    *   **Build Command**: `npm run build` (默认)
    *   **Output Directory**: `dist` (默认)
4.  **点击 Deploy**: 等待约 1 分钟，部署完成后你会获得一个 `https://your-project.vercel.app` 的访问链接。

### 💡 提示：
由于你的项目中使用了 Supabase，虽然目前 Key 是硬编码在代码里的，但在生产环境中，建议将 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 设置为 Vercel 的 **Environment Variables**，并在代码中使用 `import.meta.env.VITE_SUPABASE_URL` 读取，以提高安全性。

---

## ☁️ 方式二：使用 Netlify 部署（无需 GitHub）

如果你不想折腾 Git，可以直接手动上传构建好的文件。

### 步骤：

1.  **本地构建**:
    在你的项目根目录下打开终端，运行：
    ```bash
    npm run build
    ```
    这会在项目目录下生成一个 `dist` 文件夹。

2.  **上传到 Netlify**:
    *   访问 [app.netlify.com](https://app.netlify.com/) 并登录。
    *   在 "Sites" 页面，找到底部的 **"Drag and drop your site output folder here"** 区域。
    *   将刚才生成的 **`dist` 文件夹** 直接拖进去。
3.  **等待上线**: 几秒钟后，Netlify 就会生成一个访问链接。

---

## 🔧 方式三：传统服务器部署 (Nginx)

如果你有自己的服务器（如阿里云、腾讯云），可以使用 Nginx 托管。

1.  **构建**: 运行 `npm run build` 生成 `dist` 目录。
2.  **上传**: 将 `dist` 目录下的所有文件上传到服务器的 `/var/www/class-monitor` 目录。
3.  **Nginx 配置示例**:

    ```nginx
    server {
        listen 80;
        server_name your-domain.com;

        root /var/www/class-monitor;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
    ```

---

## ✅ 部署前检查清单

*   [x] **已运行 Build 测试**: 确保 `npm run build` 无报错。
*   [ ] **移动端适配**: 确保在手机上打开预览链接（`npm run preview`）体验正常。
*   [ ] **数据库连接**: 确保 Supabase 的 URL 和 Key 是有效的（目前代码中已硬编码，可直接使用）。

祝你的游戏大火！🔥
