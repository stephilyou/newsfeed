const GRAPHQL_URI = 'http://localhost:8000/graphql';
const REQUEST_TIMEOUT_MS = 15000;

export type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export async function request<T>(
  query: string,
  variables?: Record<string, unknown>,
  options?: { postID?: string }
): Promise<GraphQLResponse<T>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const postID = options?.postID ?? variables?.postID ?? variables?.postId;
  if (postID != null && postID !== '') {
    headers['X-GraphQL-Path'] = `/graphql/${String(postID)}`;
  }

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(GRAPHQL_URI, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query,
        variables: variables ?? {},
      }),
      signal: controller.signal,
    });
    clearTimeout(id);
    const json = (await res.json()) as GraphQLResponse<T>;
    if (!res.ok) {
      throw new Error(json.errors?.[0]?.message ?? `HTTP ${res.status}`);
    }
    if (json.errors?.length) {
      throw new Error(json.errors[0].message);
    }
    return json;
  } catch (err) {
    clearTimeout(id);
    if (err instanceof Error) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw err;
    }
    throw err;
  }
}
