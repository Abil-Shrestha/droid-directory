import { NextRequest, NextResponse } from 'next/server'
import { readdir, readFile } from 'fs/promises'
import path from 'path'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ folder: string }> }
) {
  try {
    const { folder } = await params
    const skillPath = path.join(process.cwd(), 'lib', 'skills', folder)
    
    const files = await readdir(skillPath)
    const skillFiles: { name: string; content: string }[] = []
    
    for (const file of files) {
      const filePath = path.join(skillPath, file)
      const content = await readFile(filePath, 'utf-8')
      skillFiles.push({ name: file, content })
    }
    
    return NextResponse.json({ files: skillFiles })
  } catch (error) {
    return NextResponse.json({ error: 'Skill folder not found' }, { status: 404 })
  }
}






