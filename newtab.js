const STORAGE_KEY = 'customNewTabUrl';

chrome.storage.sync.get([STORAGE_KEY], (result) => {
  const url = result[STORAGE_KEY];
  if (typeof url === 'string' && url.trim() !== '') {
    window.location.replace(url);
    return;
  }
  document.getElementById('fallback').classList.remove('hidden');
});

document.getElementById('open-options').addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});
