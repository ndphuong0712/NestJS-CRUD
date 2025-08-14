import { Body, Controller, Post } from '@nestjs/common'
import {
  LoginBodyDTO,
  LoginResDTO,
  LogoutBodyDTO,
  RefreshTokenBodyDTO,
  RefreshTokenResDTO,
  RegisterBodyDTO,
  RegisterResDTO
} from './auth.dto'
import { AuthService } from './auth.service'
import { SuccessRessponseDTO } from 'src/common/dto/success-response.dto'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: RegisterBodyDTO) {
    const data = await this.authService.register(body)
    return new SuccessRessponseDTO({ data, type: RegisterResDTO })
  }

  @Post('login')
  async login(@Body() body: LoginBodyDTO) {
    const data = await this.authService.login(body)
    return new SuccessRessponseDTO({ data, type: LoginResDTO })
  }

  @Post('refresh-token')
  async refreshToken(@Body() body: RefreshTokenBodyDTO) {
    const data = await this.authService.refreshToken(body.refreshToken)
    return new SuccessRessponseDTO({ data, type: RefreshTokenResDTO })
  }

  @Post('logout')
  async logout(@Body() body: LogoutBodyDTO) {
    await this.authService.logout(body.refreshToken)
    return new SuccessRessponseDTO()
  }
}
