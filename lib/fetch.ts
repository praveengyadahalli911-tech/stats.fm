export async function fetchApi(path: string, init?: RequestInit) {
  return fetch(path, {
    ...init,
    credentials: 'include',
  });
}
