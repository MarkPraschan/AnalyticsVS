function closeCite(root: HTMLElement): void {
  root.classList.remove('is-open');
  const button = root.querySelector('.source-cite__summary');
  if (button instanceof HTMLButtonElement) button.setAttribute('aria-expanded', 'false');
}

function openCite(root: HTMLElement): void {
  document.querySelectorAll('.source-cite.is-open').forEach((node) => {
    if (node instanceof HTMLElement && node !== root) closeCite(node);
  });
  root.classList.add('is-open');
  const button = root.querySelector('.source-cite__summary');
  if (button instanceof HTMLButtonElement) button.setAttribute('aria-expanded', 'true');
}

function onDocumentPointer(event: Event): void {
  const target = event.target;
  if (!(target instanceof Node)) return;
  const inside = target instanceof Element ? target.closest('.source-cite') : null;
  document.querySelectorAll('.source-cite.is-open').forEach((node) => {
    if (node instanceof HTMLElement && node !== inside) closeCite(node);
  });
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.source-cite.is-open').forEach((node) => {
    if (node instanceof HTMLElement) closeCite(node);
  });
}

function onClick(event: Event): void {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest('.source-cite__summary');
  if (!(button instanceof HTMLButtonElement)) return;
  const root = button.closest('.source-cite');
  if (!(root instanceof HTMLElement)) return;
  event.preventDefault();
  if (root.classList.contains('is-open')) closeCite(root);
  else openCite(root);
}

document.addEventListener('pointerdown', onDocumentPointer);
document.addEventListener('keydown', onKeydown);
document.addEventListener('click', onClick);
