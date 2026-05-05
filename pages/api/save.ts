import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const { file, record } = req.body
  if (!file || !record) {
    return res.status(400).json({ error: 'Missing file or record' })
  }
  const filePath = path.join(dataDir, file)
  let data = []
  if (fs.existsSync(filePath)) {
    try {
      data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
    } catch {}
  }
  data.push(record)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
  res.status(200).json({ success: true })
}
