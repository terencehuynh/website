const fs = require('fs')
const path = require('path')

const ROOT = process.cwd()
const PUBLIC_DIR = path.join(ROOT, 'public')
const CONTENT_DIR = path.join(ROOT, 'content')

const copyDir = (source: string, destination: string) => {
  if (!fs.existsSync(source)) {
    return
  }
  fs.mkdirSync(destination, { recursive: true })
  fs.cpSync(source, destination, { recursive: true, force: true })
}

const removeDir = (target: string) => {
  fs.rmSync(target, { recursive: true, force: true })
}

removeDir(path.join(PUBLIC_DIR, 'assets'))
removeDir(path.join(PUBLIC_DIR, 'blog'))

copyDir(path.join(CONTENT_DIR, 'assets'), path.join(PUBLIC_DIR, 'assets'))
copyDir(path.join(CONTENT_DIR, 'blog'), path.join(PUBLIC_DIR, 'blog'))
