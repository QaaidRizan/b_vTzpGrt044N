import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { file } = req.query
  if (!file || typeof file !== 'string') {
    return res.status(400).json({ error: 'Missing file param' })
  }
  const filePath = path.join(dataDir, file)
  if (!fs.existsSync(filePath)) {
    return res.status(404).json([])
  }
  const content = fs.readFileSync(filePath, 'utf-8')
  try {
    res.status(200).json(JSON.parse(content))
  } catch {
    res.status(200).json([])
  }
}
