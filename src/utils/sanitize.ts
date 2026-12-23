import DOMPurify from "isomorphic-dompurify";

export function sanitizeBlogHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ADD_TAGS: ["iframe", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "colgroup", "col", "mark", "u", "s", "span"],
    ADD_ATTR: ["style", "class", "target", "rel", "colspan", "rowspan", "data-color", "allow", "allowfullscreen", "frameborder", "scrolling", "data-youtube-video"],
  });
}
