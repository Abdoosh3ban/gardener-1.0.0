const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://api.gardener.local';

interface RequestOptions extends RequestInit {
  token?: string;
}

export const api = {
  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { token, headers, ...init } = options;

    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
  },

  get<T>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: 'GET' });
  },

  post<T>(path: string, body: unknown, options?: RequestOptions) {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  },
};
