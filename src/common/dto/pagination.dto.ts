import { Expose, Transform, TransformFnParams } from 'class-transformer'
import { IsOptional } from 'class-validator'

const toPage = (params: TransformFnParams) => {
  if (isNaN(params.value as number) || params.value < 1) {
    return 1
  }
  return params.value
}

const toLimit = (params: TransformFnParams) => {
  if (isNaN(params.value as number) || params.value < 1) {
    return 10
  }
  return params.value
}

export class PaginationDTO {
  @IsOptional()
  @Transform(toPage)
  page: number = 1
  @IsOptional()
  @Transform(toLimit)
  limit: number = 10
  totalItems: number
  @Expose()
  get totalPages() {
    return Math.ceil(this.totalItems / this.limit)
  }
  @Expose()
  get hasNextPage() {
    return this.page < this.totalPages
  }
  @Expose()
  get hasPreviousPage() {
    return this.page > 1
  }

  get start() {
    return (this.page - 1) * this.limit
  }
}
