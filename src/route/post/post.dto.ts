import { IsString } from 'class-validator'
import { UserDataDTO } from '../user/user.dto'
import { Type } from 'class-transformer'

export class PostDataDTO {
  id: number
  title: string
  content: string
  authorId: string
  createdAt: Date
  updatedAt: Date
}

export class CreatePostBodyDTO {
  @IsString()
  title: string
  @IsString()
  content: string
}

export class CreatePostResDTO extends PostDataDTO {}

export class GetPostsByUserIdResDTO extends PostDataDTO {
  @Type(() => UserDataDTO)
  author: UserDataDTO
}

export class UpdatePostByPostIdBodyDTO extends CreatePostBodyDTO {}

export class UpdatePostByPostIdResDTO extends PostDataDTO {}

export class DeletePostByPostIdResDTO extends PostDataDTO {}
