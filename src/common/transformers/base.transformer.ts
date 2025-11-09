/**
 * Abstract base transformer class.
 * All transformers should extend this class and implement the format method.
 */
export abstract class BaseTransformer<T, R> {
  /**
   * Transform an entity to a specific response format
   * @param entity Entity to transform
   * @returns Transformed response
   */
  abstract format(entity: T): R;

  /**
   * Transform an array of entities to a specific response format
   * @param entities Array of entities to transform
   * @returns Array of transformed responses
   */
  formatMany(entities: T[]): R[] {
    return entities.map((entity) => this.format(entity));
  }
}
