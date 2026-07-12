/**
 * Local Storage abstraction layer for Kisaana
 * Provides a type-safe API for CRUD operations on Local Storage.
 * Designed to be easily replaceable with MongoDB/API calls in the future.
 */

const STORAGE_PREFIX = 'kisaana_';

export class StorageAdapter {
  /**
   * Get all items from a storage collection
   */
  static getAll<T>(collection: string): T[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(`${STORAGE_PREFIX}${collection}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Error reading ${collection} from storage:`, error);
      return [];
    }
  }

  /**
   * Get a single item by ID
   */
  static getById<T extends { id: string }>(collection: string, id: string): T | null {
    const items = this.getAll<T>(collection);
    return items.find((item) => item.id === id) || null;
  }

  /**
   * Create a new item in a collection
   */
  static create<T extends { id: string }>(collection: string, item: T): T {
    const items = this.getAll<T>(collection);
    items.push(item);
    this.saveAll(collection, items);
    return item;
  }

  /**
   * Update an existing item by ID
   */
  static update<T extends { id: string }>(collection: string, id: string, updates: Partial<T>): T | null {
    const items = this.getAll<T>(collection);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;
    items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() } as T;
    this.saveAll(collection, items);
    return items[index];
  }

  /**
   * Delete an item by ID
   */
  static delete<T extends { id: string }>(collection: string, id: string): boolean {
    const items = this.getAll<T>(collection);
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) return false;
    this.saveAll(collection, filtered);
    return true;
  }

  /**
   * Delete multiple items by IDs
   */
  static deleteMany<T extends { id: string }>(collection: string, ids: string[]): number {
    const items = this.getAll<T>(collection);
    const filtered = items.filter((item) => !ids.includes(item.id));
    const deletedCount = items.length - filtered.length;
    this.saveAll(collection, filtered);
    return deletedCount;
  }

  /**
   * Save all items to a collection (replace entire collection)
   */
  static saveAll<T>(collection: string, items: T[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${collection}`, JSON.stringify(items));
    } catch (error) {
      console.error(`Error saving ${collection} to storage:`, error);
    }
  }

  /**
   * Get a single value (non-array) from storage
   */
  static getValue<T>(key: string): T | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error reading ${key} from storage:`, error);
      return null;
    }
  }

  /**
   * Set a single value (non-array) to storage
   */
  static setValue<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to storage:`, error);
    }
  }

  /**
   * Remove a key from storage
   */
  static remove(key: string): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
  }

  /**
   * Clear all Kisaana data from storage
   */
  static clearAll(): void {
    if (typeof window === 'undefined') return;
    const keys = Object.keys(localStorage).filter((key) => key.startsWith(STORAGE_PREFIX));
    keys.forEach((key) => localStorage.removeItem(key));
  }

  /**
   * Check if a collection has been seeded
   */
  static isSeeded(): boolean {
    return this.getValue<boolean>('seeded') === true;
  }

  /**
   * Mark storage as seeded
   */
  static markSeeded(): void {
    this.setValue('seeded', true);
  }

  /**
   * Query items with filters
   */
  static query<T extends Record<string, unknown>>(
    collection: string,
    filters: Partial<Record<keyof T, unknown>>
  ): T[] {
    let items = this.getAll<T>(collection);
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== null) {
        items = items.filter((item) => {
          const itemValue = item[key as keyof T];
          if (typeof value === 'string') {
            return String(itemValue).toLowerCase().includes(value.toLowerCase());
          }
          return itemValue === value;
        });
      }
    });
    return items;
  }

  /**
   * Paginate results
   */
  static paginate<T>(items: T[], page: number, pageSize: number): { data: T[]; total: number; totalPages: number } {
    const total = items.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const data = items.slice(start, start + pageSize);
    return { data, total, totalPages };
  }

  /**
   * Sort items by a field
   */
  static sort<T>(items: T[], field: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
    return [...items].sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      const comparison = aVal < bVal ? -1 : 1;
      return direction === 'asc' ? comparison : -comparison;
    });
  }

  /**
   * Search items by text across multiple fields
   */
  static search<T extends Record<string, unknown>>(
    items: T[],
    searchTerm: string,
    fields: (keyof T)[]
  ): T[] {
    if (!searchTerm.trim()) return items;
    const term = searchTerm.toLowerCase();
    return items.filter((item) =>
      fields.some((field) => {
        const value = item[field];
        return value !== null && value !== undefined && String(value).toLowerCase().includes(term);
      })
    );
  }
}
