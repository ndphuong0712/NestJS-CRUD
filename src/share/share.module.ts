import { Global, Module } from '@nestjs/common'
import { PrismaService } from './prisma.service'
import { HashPassService } from './hash-pass.service'
import { EnvService } from './env.service'
import { TokenService } from './token.service'
import { JwtModule } from '@nestjs/jwt'

@Global()
@Module({
  imports: [JwtModule],
  providers: [PrismaService, HashPassService, EnvService, TokenService],
  exports: [PrismaService, HashPassService, EnvService, TokenService]
})
export class ShareModule {}
