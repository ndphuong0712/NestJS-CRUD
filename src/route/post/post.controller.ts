import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common'
import { Secure } from 'src/common/decorator/secure.decorator'
import { UserId } from 'src/common/decorator/user-id.decorator'
import {
  CreatePostBodyDTO,
  CreatePostResDTO,
  DeletePostByPostIdResDTO,
  GetPostsByUserIdResDTO,
  UpdatePostByPostIdBodyDTO,
  UpdatePostByPostIdResDTO
} from './post.dto'
import { PostService } from './post.service'
import { SuccessRessponseDTO } from 'src/common/dto/success-response.dto'
import { PaginationDTO } from 'src/common/dto/pagination.dto'

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  @Secure(['accessToken'])
  async createPost(@Body() body: CreatePostBodyDTO, @UserId() userId: number) {
    const data = await this.postService.createPost(userId, body)
    return new SuccessRessponseDTO({ data, type: CreatePostResDTO })
  }

  @Get(':userId')
  async getPostsByUserId(@Param('userId', ParseIntPipe) userId: number, @Query() pagination: PaginationDTO) {
    const data = await this.postService.getPostsByUserId(userId, pagination)
    return new SuccessRessponseDTO({ data, type: GetPostsByUserIdResDTO, pagination })
  }

  @Put(':postId')
  @Secure(['accessToken'])
  async updatePostByPostId(
    @Param('postId', ParseIntPipe) postId: number,
    @Body() body: UpdatePostByPostIdBodyDTO,
    @UserId() userId: number
  ) {
    const data = await this.postService.updatePostByPostId({ postId, updatePostData: body, userId })
    return new SuccessRessponseDTO({ data, type: UpdatePostByPostIdResDTO })
  }

  @Delete(':postId')
  @Secure(['accessToken'])
  async deletePostByPostId(@Param('postId', ParseIntPipe) postId: number, @UserId() userId: number) {
    const data = await this.postService.deletePostByPostId(postId, userId)
    return new SuccessRessponseDTO({ data, type: DeletePostByPostIdResDTO })
  }
}
