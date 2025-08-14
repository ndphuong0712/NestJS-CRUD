import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { Request } from 'express'
import { TokenService } from 'src/share/token.service'

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(private readonly tokenService: TokenService) {}
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>()
    const bearerToken = request.headers.authorization
    if (typeof bearerToken !== 'string' || !bearerToken.startsWith('Bearer') || !bearerToken.split(' ')[1]) {
      throw new UnauthorizedException('Invalid bearer token')
    }
    const { userId } = await this.tokenService.verifyAccessToken(bearerToken.split(' ')[1])
    ;(request as any).userId = userId
    return true
  }
}
