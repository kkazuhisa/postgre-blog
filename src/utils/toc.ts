export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export function extractTocAndAddIds(html: string): {
  htmlWithIds: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  let index = 0;

  const htmlWithIds = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_match, levelStr: string, attrs: string, innerHtml: string) => {
    const level = Number(levelStr) as 2 | 3;
    const text = innerHtml.replace(/<[^>]+>/g, "").trim();
    const id = `heading-${index++}`;

    if (text) {
      toc.push({ id, text, level });
    }

    const cleanAttrs = attrs.replace(/\s*id=["'][^"']*["']/i, "");
    return `<h${level}${cleanAttrs} id="${id}">${innerHtml}</h${level}>`;
  });

  return { htmlWithIds, toc };
}
