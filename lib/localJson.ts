// Simple local JSON file read/write helpers for Next.js (server-side only)
import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

export function readJson(file: string) {
  const filePath = path.join(dataDir, file)
  if (!fs.existsSync(filePath)) return []
  const content = fs.readFileSync(filePath, 'utf-8')
  try {
    return JSON.parse(content)
  } catch {
    return []
  }
}

export function writeJson(file: string, data: any) {
  const filePath = path.join(dataDir, file)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}
