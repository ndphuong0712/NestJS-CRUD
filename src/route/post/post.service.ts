import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/share/prisma.service'
import { CreatePostBodyDTO, UpdatePostByPostIdBodyDTO } from './post.dto'
import { PaginationDTO } from 'src/common/dto/pagination.dto'

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  createPost(userId: number, createPostData: CreatePostBodyDTO) {
    return this.prisma.post.create({
      data: { content: createPostData.content, title: createPostData.title, authorId: userId }
    })
  }

  async getPostsByUserId(userId: number, pagination: PaginationDTO) {
    const posts = await this.prisma.post.findMany({
      where: { authorId: userId },
      include: { author: { omit: { password: true } } },
      skip: pagination.start,
      take: pagination.limit
    })
    pagination.totalItems = posts.length
    return posts
  }

  async updatePostByPostId({
    postId,
    updatePostData,
    userId
  }: {
    postId: number
    updatePostData: UpdatePostByPostIdBodyDTO
    userId: number
  }) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } })
    if (!post) {
      throw new NotFoundException('Post not found')
    }
    if (post.authorId !== userId) {
      throw new ForbiddenException("You don't have permission to access this resource")
    }
    const updatePost = await this.prisma.post.update({ where: { id: postId, authorId: userId }, data: updatePostData })
    return updatePost
  }

  async deletePostByPostId(postId: number, userId: number) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } })
    if (!post) {
      throw new NotFoundException('Post not found')
    }
    if (post.authorId !== userId) {
      throw new ForbiddenException("You don't have permission to access this resource")
    }
    await this.prisma.post.delete({ where: { id: postId, authorId: userId } })
    return post
  }
}
