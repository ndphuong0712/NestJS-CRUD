import { createParamDecorator } from '@nestjs/common'

export const UserId = createParamDecorator((data, context) => {
  const request = context.switchToHttp().getRequest()
  return request.userId
})
