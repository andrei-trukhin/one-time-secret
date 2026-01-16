export abstract class HttpService {
  protected abstract getBaseUrl(): string;

  protected async fetchWithRetry(
    url: string,
    options: RequestInit = {},
    retries: number = 3,
    backoff: number = 300
  ): Promise<Response> {
    try {
      const response = await fetch(`${this.getBaseUrl()}${url}`, options);

      if (response.ok) {
        return response;
      }

      // Stop retry for specific status codes
      if (response.status === 409 || (response.status >= 400 && response.status < 500 && response.status !== 429)) {
        return response;
      }

      if (retries > 0) {
        const delay = backoff * Math.pow(2, 3 - retries) + Math.random() * 100;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return this.fetchWithRetry(url, options, retries - 1, backoff);
      }

      return response;
    } catch (error) {
      if (retries > 0) {
        const delay = backoff * Math.pow(2, 3 - retries) + Math.random() * 100;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return this.fetchWithRetry(url, options, retries - 1, backoff);
      }
      throw error;
    }
  }

  public async post<T>(url: string, data: unknown, options: RequestInit = {}): Promise<T> {
    const response = await this.fetchWithRetry(url, {
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  public async fetch(url: string, options: RequestInit = {}): Promise<Response> {
    return this.fetchWithRetry(url, options);
  }
}

export class ApiService extends HttpService {
  protected getBaseUrl(): string {
    return ''; // Relative to the host
  }
}

export const apiService = new ApiService();
