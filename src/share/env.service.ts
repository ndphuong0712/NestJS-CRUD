import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class EnvService {
  constructor(private readonly configService: ConfigService) {}

  get port() {
    return Number(this.configService.get('PORT'))
  }

  get accessTokenSecret() {
    return this.configService.get('ACCESS_TOKEN_SECRET')
  }

  get accessTokenExpiresIn() {
    return this.configService.get('ACCESS_TOKEN_EXPIRES_IN')
  }

  get refreshTokenSecret() {
    return this.configService.get('REFRESH_TOKEN_SECRET')
  }

  get refreshTokenExpiresIn() {
    return this.configService.get('REFRESH_TOKEN_EXPIRES_IN')
  }
}
