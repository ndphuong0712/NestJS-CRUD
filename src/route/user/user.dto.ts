import { Exclude } from 'class-transformer'

export class UserDataDTO {
  id: number
  email: string
  name: string
  @Exclude()
  password: string
  createdAt: Date
  updatedAt: Date
}

export class GetAllUsersDataDTO extends UserDataDTO {}
