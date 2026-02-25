export interface DiffFile {
  oldPath: string;
  newPath: string;
  hunks: DiffHunk[];
  additions: number;
  deletions: number;
  status: 'added' | 'removed' | 'modified' | 'renamed';
}

export interface DiffHunk {
  header: string;
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  lines: DiffLine[];
}

export interface DiffLine {
  type: 'add' | 'remove' | 'context' | 'header';
  content: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

export function parseDiff(diffText: string): DiffFile[] {
  const files: DiffFile[] = [];
  if (!diffText) return files;

  const fileChunks = diffText.split(/^diff --git /m).filter(Boolean);

  for (const chunk of fileChunks) {
    const lines = chunk.split('\n');
    const headerMatch = lines[0]?.match(/a\/(.*?) b\/(.*)/);
    if (!headerMatch) continue;

    const file: DiffFile = {
      oldPath: headerMatch[1],
      newPath: headerMatch[2],
      hunks: [],
      additions: 0,
      deletions: 0,
      status: 'modified',
    };

    if (chunk.includes('new file mode')) file.status = 'added';
    else if (chunk.includes('deleted file mode')) file.status = 'removed';
    else if (chunk.includes('rename from')) file.status = 'renamed';

    let currentHunk: DiffHunk | null = null;
    let oldLine = 0;
    let newLine = 0;

    for (const line of lines) {
      const hunkMatch = line.match(/^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@(.*)/);
      if (hunkMatch) {
        currentHunk = {
          header: line,
          oldStart: parseInt(hunkMatch[1], 10),
          oldLines: parseInt(hunkMatch[2] || '0', 10),
          newStart: parseInt(hunkMatch[3], 10),
          newLines: parseInt(hunkMatch[4] || '0', 10),
          lines: [],
        };
        oldLine = currentHunk.oldStart;
        newLine = currentHunk.newStart;
        file.hunks.push(currentHunk);
        currentHunk.lines.push({ type: 'header', content: line });
        continue;
      }

      if (!currentHunk) continue;

      if (line.startsWith('+')) {
        currentHunk.lines.push({ type: 'add', content: line.slice(1), newLineNumber: newLine });
        newLine++;
        file.additions++;
      } else if (line.startsWith('-')) {
        currentHunk.lines.push({ type: 'remove', content: line.slice(1), oldLineNumber: oldLine });
        oldLine++;
        file.deletions++;
      } else if (line.startsWith(' ')) {
        currentHunk.lines.push({ type: 'context', content: line.slice(1), oldLineNumber: oldLine, newLineNumber: newLine });
        oldLine++;
        newLine++;
      }
    }

    files.push(file);
  }

  return files;
}
