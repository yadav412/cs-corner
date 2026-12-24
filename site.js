// The CS Corner: shared page behaviour

// Wrap every code sample in a block with a Copy button.
document.querySelectorAll("main pre").forEach((pre) => {
  const block = document.createElement("div");
  block.className = "code-block";
  const bar = document.createElement("div");
  bar.className = "code-bar";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "Copy";
  btn.setAttribute("aria-label", "Copy code");
  bar.appendChild(btn);
  pre.parentNode.insertBefore(block, pre);
  block.append(bar, pre);

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText.trim());
      btn.textContent = "Copied";
      btn.classList.add("copied");
    } catch (err) {
      btn.textContent = "Press Ctrl+C";
      const range = document.createRange();
      range.selectNodeContents(pre);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("copied");
    }, 1800);
  });
});

// Mark the current lesson in the sidebar.
const here = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
document.querySelectorAll(".lessons a").forEach((a) => {
  if (decodeURIComponent(a.getAttribute("href")) === here) {
    a.setAttribute("aria-current", "page");
  }
});
