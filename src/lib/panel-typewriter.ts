interface TypewriterOptions {
  characterDelay?: number;
  lineDelay?: number;
  startDelay?: number;
}

/** Reveal already-laid-out glyphs, keeping wrapping and panel height fixed. */
export function createPanelTypewriter(panel: HTMLElement, elements: HTMLElement[], options: TypewriterOptions = {}) {
  const characterDelay = options.characterDelay ?? 22;
  const lineDelay = options.lineDelay ?? 110;
  const startDelay = options.startDelay ?? 85;
  const lines = elements.map(element => {
    const fullText = element.textContent ?? '';
    const reader = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    let node: Node | null;
    while ((node = reader.nextNode())) nodes.push(node as Text);
    const glyphs: HTMLElement[] = [];
    for (const textNode of nodes) {
      const fragment = document.createDocumentFragment();
      for (const character of Array.from(textNode.data)) {
        const glyph = document.createElement('span');
        glyph.dataset.glyph = '';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = character;
        fragment.append(glyph);
        glyphs.push(glyph);
      }
      textNode.replaceWith(fragment);
    }
    // Contact rows already expose their full values through the copy button label.
    if (element.getAttribute('aria-hidden') !== 'true') {
      const accessible = document.createElement('span');
      accessible.dataset.terminalAccessible = '';
      accessible.textContent = fullText;
      accessible.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0';
      element.append(accessible);
    }
    return { element, glyphs };
  }).filter(line => line.glyphs.length > 0);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let caret: HTMLElement | undefined;
  let caretLine: HTMLElement | undefined;
  let generation = 0;

  function stop() {
    generation += 1;
    clearTimeout(timer);
  }
  function placeCaret(row: number, index: number, before = false) {
    caret?.removeAttribute('data-caret');
    caretLine?.removeAttribute('data-cursor');
    caretLine = lines[row].element;
    caret = lines[row].glyphs[index];
    caretLine.setAttribute('data-cursor', '');
    caret.dataset.caret = before ? 'before' : 'after';
  }
  function complete() {
    stop();
    lines.forEach(({ glyphs }) => glyphs.forEach(glyph => glyph.removeAttribute('data-pending')));
    const last = lines.length - 1;
    if (last >= 0) placeCaret(last, lines[last].glyphs.length - 1);
    panel.setAttribute('data-typed', '');
  }
  function play() {
    stop();
    panel.removeAttribute('data-typed');
    if (!lines.length) { complete(); return; }
    const current = generation;
    lines.forEach(({ glyphs }) => glyphs.forEach(glyph => glyph.setAttribute('data-pending', '')));
    placeCaret(0, 0, true);
    function write(row: number, index: number) {
      if (current !== generation) return;
      const { glyphs } = lines[row];
      glyphs[index].removeAttribute('data-pending');
      placeCaret(row, index);
      if (index + 1 < glyphs.length) timer = setTimeout(() => write(row, index + 1), characterDelay);
      else if (row + 1 < lines.length) timer = setTimeout(() => write(row + 1, 0), lineDelay);
      else panel.setAttribute('data-typed', '');
    }
    timer = setTimeout(() => write(0, 0), startDelay);
  }
  return { play, complete, stop };
}
