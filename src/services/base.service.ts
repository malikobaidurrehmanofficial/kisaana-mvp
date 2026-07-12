import { StorageAdapter } from '@/lib/storage';
import { generateId } from '@/lib/utils';
import type { BaseEntity, PaginationState, SortState } from '@/types/common';

/**
 * Generic CRUD service that wraps StorageAdapter for a specific entity type.
 * Extend this class for entity-specific services.
 * 
 * In the future, replace the StorageAdapter calls with API calls
 * without changing the public interface.
 */
export class BaseService<T extends BaseEntity> {
  protected collection: string;
  protected searchFields: (keyof T)[];

  constructor(collection: string, searchFields: (keyof T)[] = []) {
    this.collection = collection;
    this.searchFields = searchFields;
  }

  /**
   * Get all items
   */
  getAll(): T[] {
    return StorageAdapter.getAll<T>(this.collection);
  }

  /**
   * Get a single item by ID
   */
  getById(id: string): T | null {
    return StorageAdapter.getById<T>(this.collection, id);
  }

  /**
   * Create a new item
   */
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T {
    const now = new Date().toISOString();
    const item = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    } as T;
    return StorageAdapter.create<T>(this.collection, item);
  }

  /**
   * Update an existing item
   */
  update(id: string, data: Partial<T>): T | null {
    return StorageAdapter.update<T>(this.collection, id, data);
  }

  /**
   * Delete an item
   */
  delete(id: string): boolean {
    return StorageAdapter.delete<T>(this.collection, id);
  }

  /**
   * Delete multiple items
   */
  deleteMany(ids: string[]): number {
    return StorageAdapter.deleteMany<T>(this.collection, ids);
  }

  /**
   * Get items with search, sort, and pagination
   */
  getList(options: {
    search?: string;
    sort?: SortState;
    page?: number;
    pageSize?: number;
    filters?: Partial<Record<string, unknown>>;
  } = {}): {
    data: T[];
    pagination: PaginationState;
  } {
    let items = this.getAll();

    // Apply filters
    if (options.filters) {
      Object.entries(options.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '' && value !== null) {
          items = items.filter((item) => {
            const itemValue = (item as Record<string, unknown>)[key];
            if (typeof value === 'string') {
              return String(itemValue).toLowerCase().includes(value.toLowerCase());
            }
            return itemValue === value;
          });
        }
      });
    }

    // Apply search
    if (options.search && this.searchFields.length > 0) {
      items = StorageAdapter.search<T & Record<string, unknown>>(
        items as (T & Record<string, unknown>)[],
        options.search,
        this.searchFields as (keyof (T & Record<string, unknown>))[]
      );
    }

    // Apply sort
    if (options.sort) {
      items = StorageAdapter.sort<T>(items, options.sort.column as keyof T, options.sort.direction);
    }

    // Apply pagination
    const page = options.page || 1;
    const pageSize = options.pageSize || 10;
    const { data, total, totalPages } = StorageAdapter.paginate<T>(items, page, pageSize);

    return {
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };
  }

  /**
   * Get count of all items
   */
  getCount(): number {
    return this.getAll().length;
  }

  /**
   * Check if an item exists by ID
   */
  exists(id: string): boolean {
    return this.getById(id) !== null;
  }

  /**
   * Bulk create items
   */
  bulkCreate(items: Omit<T, 'id' | 'createdAt' | 'updatedAt'>[]): T[] {
    return items.map((item) => this.create(item));
  }
}
