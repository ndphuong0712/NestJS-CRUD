import { Injectable } from '@nestjs/common'
import { PaginationDTO } from 'src/common/dto/pagination.dto'
import { HashPassService } from 'src/share/hash-pass.service'
import { PrismaService } from 'src/share/prisma.service'

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashPass: HashPassService
  ) {}

  async getAllUsers(pagination: PaginationDTO) {
    const [users, totalUsers] = await Promise.all([
      this.prisma.user.findMany({ skip: pagination.start, take: pagination.limit }),
      this.prisma.user.count()
    ])
    pagination.totalItems = totalUsers
    return users
  }
}
