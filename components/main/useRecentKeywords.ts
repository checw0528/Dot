import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'dot:recent-keywords';
const CHANGE_EVENT = 'dot:recent-keywords-change';
const MAX_COUNT = 10;

// 저장소를 쓸 수 없는 브라우저에서는 최근 검색어만 비워 둔다.
function readStorage() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function parseKeywords(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function saveKeywords(keywords: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(keywords.slice(0, MAX_COUNT)));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

const getServerSnapshot = () => '[]';

// 최근 검색어는 이 브라우저에만 저장한다.
export function useRecentKeywords() {
  const keywords = parseKeywords(useSyncExternalStore(subscribe, readStorage, getServerSnapshot));

  const addKeyword = (keyword: string) =>
    saveKeywords([keyword, ...keywords.filter((item) => item !== keyword)]);
  const removeKeyword = (keyword: string) =>
    saveKeywords(keywords.filter((item) => item !== keyword));

  return { keywords, addKeyword, removeKeyword };
}
