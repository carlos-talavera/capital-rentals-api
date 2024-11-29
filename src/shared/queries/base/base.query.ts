import {
  BaseWhereInput,
  FieldKeys,
  ModelSelect,
  PathToResolvedType,
  QueryData,
  QueryOperations,
  QueryOptions,
  UniqueQueryData,
} from 'src/shared/types';
import {
  convertFieldsToSelect,
  mergeSelects,
  updateNestedConditions,
} from 'src/shared/utils';

export abstract class BaseQuery<
  TSelect,
  TWhereInput extends BaseWhereInput<TWhereInput>,
  TWhereUniqueInput,
  TOrderByInput,
> implements
    QueryOperations<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>
{
  public select: TSelect;
  public where: TWhereInput;
  public options?: QueryOptions<TOrderByInput, TWhereUniqueInput>;

  private orMode: boolean = false;
  private andMode: boolean = false;
  private conditionalGroups: TWhereInput[] = [];

  constructor(
    select: TSelect | (keyof TSelect)[],
    where: TWhereInput,
    options?: QueryOptions<TOrderByInput, TWhereUniqueInput>,
  ) {
    this.initializeSelect(select);
    this.where = where;
    this.options = options;
  }

  build(): QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput> {
    return {
      select: this.select,
      where: this.where,
      ...this.options,
    };
  }

  buildUnique(): UniqueQueryData<TSelect, TWhereUniqueInput> {
    return {
      select: this.select,
      where: this.where as any as TWhereUniqueInput,
    };
  }

  filterByNonDeleted(): this {
    this.where = {
      ...this.where,
      deletedAt: null,
    };

    return this;
  }

  filterByUuid(uuid: string): this {
    this.where = {
      ...this.where,
      uuid,
    };

    return this;
  }

  beginOr(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.orMode = true;
    this.conditionalGroups.push({} as TWhereInput);

    return this;
  }

  endOr(): this {
    if (!this.orMode) {
      throw new Error(
        'Cannot end an or clause without a corresponding beginOr',
      );
    }

    this.orMode = false;
    this.conditionalGroups = [];
    this.applyLogicalConditions('OR');

    return this;
  }

  beginAnd(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.andMode = true;
    this.conditionalGroups.push({} as TWhereInput);

    return this;
  }

  endAnd(): this {
    if (!this.andMode) {
      throw new Error(
        'Cannot end an and clause without a corresponding beginAnd',
      );
    }

    this.andMode = false;
    this.conditionalGroups = [];
    this.applyLogicalConditions('AND');

    return this;
  }

  markConditionalGroupBoundary(): this {
    if (!this.orMode && !this.andMode) {
      throw new Error('Cannot start a group without a conditional');
    }

    this.conditionalGroups.push({} as TWhereInput);

    return this;
  }

  protected addCondition(condition: TWhereInput): void {
    if (this.conditionalGroups.length > 0) {
      this.appendConditionToGroup(condition);
      return;
    }

    this.where = {
      ...this.where,
      ...condition,
    };
  }

  protected addNestedCondition<
    K1 extends keyof TWhereInput,
    K2 extends keyof TWhereInput[K1],
    V extends TWhereInput[K1][K2],
  >(key1: K1, key2: K2, value: V): void {
    if (this.conditionalGroups.length > 0) {
      updateNestedConditions(
        this.conditionalGroups[this.conditionalGroups.length - 1],
        key1,
        key2,
        value,
      );
      return;
    }

    updateNestedConditions(this.where, key1, key2, value);
  }

  protected buildDeepSelect<P extends ModelSelect>(
    path: P,
    fields: Array<FieldKeys<PathToResolvedType<P>>>,
  ): void {
    const keys = path.split('.');
    let nestedSelect: any = convertFieldsToSelect(fields);

    for (let i = keys.length - 1; i >= 0; i--) {
      const key = keys[i];
      nestedSelect = { [key]: { select: nestedSelect } };
    }

    this.select = mergeSelects(this.select, nestedSelect);
  }

  private initializeSelect(fields: TSelect | (keyof TSelect)[]): void {
    if (!this.select) {
      this.select = {} as TSelect;
    }

    if (Array.isArray(fields)) {
      this.select = convertFieldsToSelect(fields);
      return;
    }

    this.select = {
      ...this.select,
      ...fields,
    };
  }

  private applyLogicalConditions(key: keyof BaseWhereInput<TWhereInput>): void {
    let existingConditions = this.where[key] || [];

    if (!Array.isArray(existingConditions)) {
      existingConditions = [existingConditions];
    }

    this.where = {
      ...this.where,
      [key]: [...existingConditions, ...this.conditionalGroups],
    };
  }

  private appendConditionToGroup(condition: TWhereInput): void {
    const lastGroup = this.conditionalGroups[this.conditionalGroups.length - 1];
    this.conditionalGroups[this.conditionalGroups.length - 1] = {
      ...lastGroup,
      ...condition,
    };
  }
}
