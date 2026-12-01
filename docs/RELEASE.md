# 在本地发布 Android APK

## 首次准备

1. 安装 GitHub CLI。macOS 可运行 `brew install gh`，Windows 可运行 `winget install --id GitHub.cli`。运行 `gh auth login`，选择 GitHub.com，再用 `gh auth status` 确认登录。账号需要目标仓库的写入权限。[GitHub CLI](https://cli.github.com/)
2. 在仓库根目录安装项目依赖（`pnpm install`），配置 JDK 和 Android SDK。本项目的原生工程在 `apps/mobile/android/`，该目录由 Expo 生成并被 Git 忽略。首次检出时，在 `apps/mobile` 下运行 `pnpm exec expo prebuild --platform android` 生成工程，再配置签名。
3. 准备正式签名密钥，在本机 Gradle 用户配置中保存密钥路径、别名和密码。在 Android 工程的 `app/build.gradle` 配置 `signingConfigs.release`，并让 `buildTypes.release.signingConfig` 指向它。当前生成的工程使用 debug 签名，正式分发前请替换。备份密钥，后续覆盖安装需使用同一签名。重新生成原生工程后复核签名、versionName 和 versionCode。密钥和密码留在本机。[React Native 官方签名指南](https://reactnative.dev/docs/signed-apk-android)

## 本项目的 Pages

现有站点使用仓库已有的 Pages 部署流程发布 main 分支中的 docs 目录。项目主页为 `/studycommit/`，独立下载页为 `/studycommit/download.html`，项目介绍页的下载区为 `/studycommit/site/#apk`。下载区直接嵌入同一份下载页。发布新的 APK 后刷新即可看到，无需再次部署网站。

在这台 macOS 机器上，Android Gradle 构建使用 Homebrew JDK 21。若默认 Java 为 25，可在当前终端执行：

```sh
export JAVA_HOME="$(brew --prefix openjdk@21)/libexec/openjdk.jdk/Contents/Home"
export PATH="$JAVA_HOME/bin:$PATH"
export ANDROID_HOME="$HOME/Library/Android/sdk"
```

## 在独立分发仓库部署下载页

将 `docs/download.html` 复制为托管下载页仓库的 `docs/index.html`并推送至 `main`。在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，选择 **main** 分支和 **/docs** 目录并保存。部署后访问 `https://{owner}.github.io/{repo}/`。该设置会公开所选目录的内容；独立下载仓库只需放入下载页，若无介绍站可移除页面上的项目介绍链接。

项目 Pages 地址会自动推断仓库。使用自定义域名或从其他仓库读取 Release 时，在 HTML 顶部填写 `RELEASE_OWNER` 和 `RELEASE_REPO`（分别为所有者和仓库名）。页面每次打开都向 GitHub 请求最近 20 个 Release，展示其中的 APK。二维码服务接收公开下载链接生成图片。后续发布只需上传 Release。

## 日常发布

在仓库根目录执行以下任一命令。省略说明时使用“日常构建”。

```sh
npm run release:apk "测试"
npm run release:apk
node scripts/release-apk.mjs '修复 "登录" 并展示 <script> 文本'
```

脚本实时显示 Gradle 输出，并将临时副本作为 Release 附件上传，例如 `app-v0.1.0-20261130-1430.apk`。同一分钟的 tag 已有 Release 时等待下一分钟重试。成功后刷新下载页即可下载或扫码。

## 私有仓库

GitHub Free 的私有仓库不能启用 Pages。私有 Release 附件也需要仓库访问权限，匿名访客无法下载。可以创建一个已初始化的公开分发仓库，将下载页部署到该仓库，并在本地指定发布目标。[GitHub Pages 可用范围](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

```sh
RELEASE_REPO=owner/public-downloads npm run release:apk "测试"
```

PowerShell 中先执行 `$env:RELEASE_REPO = 'owner/public-downloads'`，再运行发布命令。此环境变量采用完整的 `owner/repo` 格式。脚本只向目标仓库创建 Release 并上传 APK。
