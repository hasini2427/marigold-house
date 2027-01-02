// editor.js
// Makes a text box good enough for short Python code.

export function addEditor(box, { onRun, onChange }) {
  let leaving = false;      // after Esc, Tab leaves the box as usual

  const write = (text, from = box.selectionStart, to = box.selectionEnd) => {
    box.setRangeText(text, from, to, "end");
    onChange();
  };

  box.addEventListener("input", onChange);
  box.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    const start = box.value.lastIndexOf("\n", box.selectionStart - 1) + 1;
    const before = box.value.slice(start, box.selectionStart);

    if (event.key === "Escape") leaving = true;
    else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      onRun();
    } else if (event.key === "Enter") {
      // Keep the spaces of this line, and add four after a colon.
      event.preventDefault();
      const spaces = before.match(/^ */)[0];
      write(`\n${spaces}${/:\s*(#.*)?$/.test(before) ? "    " : ""}`);
    } else if (event.key === "Tab" && !leaving) {
      event.preventDefault();
      if (event.shiftKey) write("", start, start + Math.min(4, box.value.slice(start).match(/^ */)[0].length));
      else write("    ");
    } else if (event.key === "Backspace" && box.selectionStart === box.selectionEnd && /^( {4})+$/.test(before)) {
      event.preventDefault();
      write("", box.selectionStart - 4, box.selectionStart);
    }
    if (event.key !== "Escape") leaving = false;
  });
}
