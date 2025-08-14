import { Controller, Get, Query } from '@nestjs/common'
import { UserService } from './user.service'
import { PaginationDTO } from 'src/common/dto/pagination.dto'
import { SuccessRessponseDTO } from 'src/common/dto/success-response.dto'
import { GetAllUsersDataDTO } from './user.dto'

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  async getAllPosts(@Query() pagination: PaginationDTO) {
    const data = await this.userService.getAllUsers(pagination)
    return new SuccessRessponseDTO({ data, type: GetAllUsersDataDTO, pagination })
  }
}
