import { CustomScalar, Scalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('StringFilterOrString')
export class StringFilterOrStringScalar implements CustomScalar<any, any> {
  description = 'Custom scalar for String or StringFilter';

  parseValue(value: any): any {
    if (typeof value === 'string') {
      return { equals: value };
    }
    if (typeof value === 'object' && value !== null) {
      return value;
    }
    throw new Error('Invalid input for StringFilterOrString');
  }

  serialize(value: any): any {
    return value;
  }

  parseLiteral(ast: ValueNode): any {
    if (ast.kind === Kind.STRING) {
      return { equals: ast.value };
    }
    if (ast.kind === Kind.OBJECT) {
      return ast;
    }
    throw new Error('Invalid input for StringFilterOrString');
  }
}
