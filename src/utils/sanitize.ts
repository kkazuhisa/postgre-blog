import sanitizeHtml from 'sanitize-html'

export function sanitizeBlogHtml(dirty: string): string {
  return sanitizeHtml(dirty, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      'img',
      'iframe',
      'table',
      'thead',
      'tbody',
      'tfoot',
      'tr',
      'th',
      'td',
      'colgroup',
      'col',
      'mark',
      'u',
      's',
      'span',
      'div',
      'h1',
      'h2',
      'h3',
      'h4',
    ]),
    allowedAttributes: {
      '*': ['style', 'class', 'id', 'data-color', 'data-youtube-video'],
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'srcset', 'alt', 'title', 'width', 'height', 'loading'],
      th: ['colspan', 'rowspan', 'style', 'class'],
      td: ['colspan', 'rowspan', 'style', 'class'],
      iframe: [
        'src',
        'width',
        'height',
        'allow',
        'allowfullscreen',
        'frameborder',
        'scrolling',
        'title',
      ],
    },
    allowedIframeHostnames: ['https://youtube.com', 'youtube.com', 'https://youtube-nocookie.com', 'youtube-nocookie.com'],
  })
}
