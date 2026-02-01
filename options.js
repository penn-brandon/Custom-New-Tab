const STORAGE_KEY = 'customNewTabUrl';

function normalizeUrl(input) {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return 'https://' + trimmed;
}

function validateUrl(url) {
  if (!url) return { valid: true, normalized: '' };
  try {
    new URL(url);
    return { valid: true, normalized: url };
  } catch {
    return { valid: false, normalized: '' };
  }
}

function showError(message) {
  const el = document.getElementById('error');
  const savedEl = document.getElementById('saved');
  if (el) el.textContent = message;
  if (savedEl) savedEl.textContent = '';
}

function showSaved() {
  const el = document.getElementById('error');
  const savedEl = document.getElementById('saved');
  if (el) el.textContent = '';
  if (savedEl) savedEl.textContent = 'Saved.';
}

document.getElementById('options-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('customNewTabUrl');
  const raw = input.value.trim();
  const normalized = normalizeUrl(raw);

  if (!normalized) {
    chrome.storage.sync.set({ [STORAGE_KEY]: '' }, () => {
      showError('');
      showSaved();
    });
    return;
  }

  const { valid } = validateUrl(normalized);
  if (!valid) {
    showError('Please enter a valid URL (e.g. https://example.com).');
    return;
  }

  chrome.storage.sync.set({ [STORAGE_KEY]: normalized }, () => {
    showError('');
    showSaved();
    input.value = normalized;
  });
});

chrome.storage.sync.get([STORAGE_KEY], (result) => {
  const url = result[STORAGE_KEY];
  const input = document.getElementById('customNewTabUrl');
  if (input && typeof url === 'string') input.value = url;
});
