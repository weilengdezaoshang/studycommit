import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const root = resolve(import.meta.dirname, '..')
const android = existsSync(join(root, 'android'))
  ? join(root, 'android')
  : join(root, 'apps/mobile/android')
const repo = process.env.RELEASE_REPO?.trim()
const notes = process.argv.slice(2).join(' ') || '日常构建'
const pad = (value) => String(value).padStart(2, '0')

async function publish() {
  try {
    execFileSync('gh', ['auth', 'status', '--hostname', 'github.com'], { stdio: 'ignore' })
  } catch (error) {
    throw new Error(
      error.code === 'ENOENT'
        ? '请先安装 GitHub CLI，再执行 gh auth login。'
        : 'GitHub 登录检查失败，请执行 gh auth login。',
    )
  }

  console.log('正在构建 Android release APK…')
  try {
    const options = { cwd: android, stdio: 'inherit' }
    if (process.platform === 'win32') {
      execFileSync('cmd.exe', ['/d', '/c', 'gradlew.bat assembleRelease'], options)
    } else {
      execFileSync('./gradlew', ['assembleRelease'], options)
    }
  } catch {
    throw new Error('Gradle 构建失败，请检查 Android 工程、SDK 和上方构建日志。')
  }

  const apk = join(android, 'app/build/outputs/apk/release/app-release.apk')
  if (!statSync(apk, { throwIfNoEntry: false })?.isFile()) throw new Error('找不到构建产物 ' + apk)
  const gradle = readFileSync(join(android, 'app/build.gradle'), 'utf8')
  const version = gradle.match(/^\s*versionName\s*(?:=\s*)?["']([A-Za-z0-9][\w.+-]*)["']/m)?.[1]
  if (!version) throw new Error('无法从 app/build.gradle 读取可用于文件名的 versionName。')

  const directory = mkdtempSync(join(tmpdir(), 'studycommit-apk-'))
  try {
    for (;;) {
      const now = new Date()
      const tag =
        'v' +
        version +
        '-' +
        now.getFullYear() +
        pad(now.getMonth() + 1) +
        pad(now.getDate()) +
        '-' +
        pad(now.getHours()) +
        pad(now.getMinutes())
      const asset = join(directory, 'app-' + tag + '.apk')
      copyFileSync(apk, asset)
      try {
        execFileSync(
          'gh',
          [
            'release',
            'create',
            tag,
            asset,
            '--title',
            tag,
            '--notes',
            notes,
            ...(repo ? ['--repo', repo] : []),
          ],
          { cwd: root, stdio: ['ignore', 'inherit', 'pipe'] },
        )
        console.log('已发布 ' + tag)
        return
      } catch (error) {
        const detail = error.stderr?.toString() || error.message
        if (
          !/release (?:with (?:the )?(?:same )?tag .*?)?already exists|already_exists.*tag_name|tag_name.*already_exists/i.test(
            detail,
          )
        ) {
          throw new Error(
            'GitHub Release 发布失败，请检查仓库权限、网络和远端 Release 状态。\n' + detail,
          )
        }
        console.log('该分钟的版本已发布，等待下一分钟重试…')
        rmSync(asset)
        await delay(60000 - (Date.now() % 60000))
      }
    }
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
}

publish().catch((error) => {
  console.error('APK 发布流程出错：' + error.message)
  process.exitCode = 1
})
