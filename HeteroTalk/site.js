const copyButton = document.getElementById('copy-citation');
const citation = document.getElementById('bibtex');
const status = document.getElementById('copy-status');

if (copyButton && citation && status) {
  copyButton.hidden = false;
  let resetLabel;
  copyButton.addEventListener('click', async () => {
    clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      copyButton.textContent = 'Copied';
      status.textContent = 'BibTeX copied to the clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = 'Text selected';
      status.textContent = 'Use your device’s copy command to copy the selected BibTeX.';
    }
    resetLabel = setTimeout(() => {
      copyButton.textContent = 'Copy BibTeX';
      status.textContent = '';
    }, 2500);
  });
}
