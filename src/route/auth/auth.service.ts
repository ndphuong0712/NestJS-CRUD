import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { LoginBodyDTO, RegisterBodyDTO } from './auth.dto'
import { PrismaService } from 'src/share/prisma.service'
import { HashPassService } from 'src/share/hash-pass.service'
import { TokenService } from 'src/share/token.service'
import { TokenPayload } from 'src/common/type/token-payload.type'

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashPassService: HashPassService,
    private readonly tokenService: TokenService
  ) {}

  async register(registerData: RegisterBodyDTO) {
    const isEmailExists = await this.prisma.user.findUnique({ where: { email: registerData.email } })
    if (isEmailExists) {
      throw new ConflictException('Email already exists')
    }
    const hashPassword = await this.hashPassService.hash(registerData.password)
    const user = await this.prisma.user.create({
      data: {
        email: registerData.email,
        name: registerData.name,
        password: hashPassword
      }
    })
    return user
  }

  async login(loginData: LoginBodyDTO) {
    const user = await this.prisma.user.findUnique({ where: { email: loginData.email } })
    if (!user) {
      throw new UnauthorizedException('Invalid email or password')
    }
    const checkPassword = await this.hashPassService.compare(loginData.password, user.password)
    if (!checkPassword) {
      throw new UnauthorizedException('Invalid email or password')
    }
    const tokens = await this.generateTokens({ userId: user.id })
    return tokens
  }

  async refreshToken(refreshToken: string) {
    const { userId } = await this.tokenService.verifyRefreshToken(refreshToken)
    const isRefreshtokenExists = await this.prisma.refreshToken.findUnique({ where: { token: refreshToken } })
    if (!isRefreshtokenExists) throw new UnauthorizedException('Refresh token does not exist in the database')
    await this.prisma.refreshToken.delete({ where: { token: refreshToken } })
    const tokens = await this.generateTokens({ userId })
    return tokens
  }

  async logout(refreshToken: string) {
    await this.tokenService.verifyRefreshToken(refreshToken)
    const isRefreshtokenExists = await this.prisma.refreshToken.findUnique({ where: { token: refreshToken } })
    if (!isRefreshtokenExists) throw new UnauthorizedException('Refresh token does not exist in the database')
    await this.prisma.refreshToken.delete({ where: { token: refreshToken } })
  }

  async generateTokens(payload: Pick<TokenPayload, 'userId'>) {
    const [accessToken, refreshToken] = await Promise.all([
      this.tokenService.signAccessToken(payload),
      this.tokenService.signRefreshToken(payload)
    ])
    const payloadRefreshToken = this.tokenService.decodeToken(refreshToken)
    await this.prisma.refreshToken.create({
      data: { token: refreshToken, userId: payload.userId, expiresAt: new Date(payloadRefreshToken.exp * 1000) }
    })
    return { accessToken, refreshToken }
  }
}
