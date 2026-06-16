export interface SessionStateStore<TValue = unknown> {
  get<T = TValue>(key: string): Promise<T | undefined>;
  set<T = TValue>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<boolean>;
  has(key: string): Promise<boolean>;
  clear(): Promise<void>;
}

export class MemorySessionStateStore<TValue = unknown>
  implements SessionStateStore<TValue>
{
  private readonly values = new Map<string, unknown>();

  async get<T = TValue>(key: string): Promise<T | undefined> {
    return this.values.get(key) as T | undefined;
  }

  async set<T = TValue>(key: string, value: T): Promise<void> {
    this.values.set(key, value);
  }

  async delete(key: string): Promise<boolean> {
    return this.values.delete(key);
  }

  async has(key: string): Promise<boolean> {
    return this.values.has(key);
  }

  async clear(): Promise<void> {
    this.values.clear();
  }
}

export function createMemorySessionStateStore<TValue = unknown>(): SessionStateStore<TValue> {
  return new MemorySessionStateStore<TValue>();
}
