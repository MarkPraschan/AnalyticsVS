let citeSeq = 0;

export function resetSourceCiteIds(): void {
  citeSeq = 0;
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function plainTextFromCiteNote(note: string): string {
  return note
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Accessible footnote-style source chip. Markdown renderer and SourceCite.astro share this markup. */
export function renderSourceCiteHtml(noteHtml: string, plainTitle: string): string {
  citeSeq += 1;
  const id = `source-cite-${citeSeq}`;
  const title = escapeHtmlAttr(plainTitle.slice(0, 220));
  return `<span class="source-cite">
<button type="button" class="source-cite__summary" aria-expanded="false" aria-describedby="${id}" title="${title}">
<span class="source-cite__glyph" aria-hidden="true">i</span>
<span class="sr-only">Source: ${title}</span>
</button>
<span id="${id}" class="source-cite__panel" role="tooltip">${noteHtml}</span>
</span>`;
}
