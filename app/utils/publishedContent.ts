export function publishedText(value?: string): string {
  return (value || '').replace(/\[[^\]]*\]/g, '').trim()
}

export function publishedSections(sections: { title: string, body: string }[]) {
  return sections
    .map(section => ({ title: publishedText(section.title), body: publishedText(section.body) }))
    .filter(section => section.title && section.body)
}
