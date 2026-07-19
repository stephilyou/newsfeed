export function getSessionID(): string {
  if (typeof window === 'undefined') return 'server';
  let id = localStorage.getItem('newsfeed_session');
  if (!id) {
    id = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 11);
    localStorage.setItem('newsfeed_session', id);
  }
  return id;
}
