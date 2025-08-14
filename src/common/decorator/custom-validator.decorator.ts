import { ValidationArguments } from './../../../node_modules/class-validator/types/validation/ValidationArguments.d'
import { registerDecorator, ValidationOptions } from 'class-validator'

export const EqualTo =
  (field: string, validationOptions?: ValidationOptions) => (object: Object, propertyName: string) => {
    registerDecorator({
      name: 'EqualTo',
      target: object.constructor,
      propertyName,
      constraints: [],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return value === args.object[field]
        },
        defaultMessage() {
          return `${propertyName} must match ${field}`
        }
      }
    })
  }
