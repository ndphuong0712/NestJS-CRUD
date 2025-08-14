import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { TokenPayload } from 'src/common/type/token-payload.type'
import { EnvService } from './env.service'

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly envService: EnvService
  ) {}

  signAccessToken(payload: Pick<TokenPayload, 'userId'>) {
    return this.jwtService.signAsync(payload, {
      secret: this.envService.accessTokenSecret,
      expiresIn: this.envService.accessTokenExpiresIn
    })
  }

  signRefreshToken(payload: Pick<TokenPayload, 'userId'>) {
    return this.jwtService.signAsync(payload, {
      secret: this.envService.refreshTokenSecret,
      expiresIn: this.envService.refreshTokenExpiresIn
    })
  }

  async verifyAccessToken(token: string): Promise<TokenPayload> {
    try {
      return await this.jwtService.verifyAsync(token, { secret: this.envService.accessTokenSecret })
    } catch (err) {
      throw new UnauthorizedException(err.message)
    }
  }

  async verifyRefreshToken(token: string): Promise<TokenPayload> {
    try {
      return await this.jwtService.verifyAsync(token, { secret: this.envService.refreshTokenSecret })
    } catch (err) {
      throw new UnauthorizedException(err.message)
    }
  }

  decodeToken(token: string): TokenPayload {
    const payload = this.jwtService.decode(token)
    if (payload === null) throw new UnauthorizedException('Invalid token')
    return payload
  }
}
