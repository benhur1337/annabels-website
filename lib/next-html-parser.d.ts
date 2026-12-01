declare module "next/dist/compiled/node-html-parser" {
  interface Element {
    readonly rawAttributes: Record<string, string | undefined>;
    readonly firstChild: Element;
    replaceWith(node: Element): void;
    appendChild(node: Element): void;
    insertAdjacentHTML(position: "beforeend", html: string): void;
    setAttribute(name: string, value: string): void;
    removeAttribute(name: string): void;
    querySelectorAll(selector: string): Element[];
    toString(): string;
  }
  export function parse(html: string): Element;
}
