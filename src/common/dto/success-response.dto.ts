import { Exclude, plainToInstance } from 'class-transformer'
import { PaginationDTO } from './pagination.dto'

export class SuccessRessponseDTO {
  statusCode: number
  message: string
  pagination?: PaginationDTO
  data?: any
  @Exclude()
  type?: new (...args: any[]) => any

  constructor({ message = 'Success', statusCode = 200, data, type, pagination }: Partial<SuccessRessponseDTO> = {}) {
    this.message = message
    this.statusCode = statusCode
    this.data = type ? plainToInstance(type, data) : data
    this.pagination = pagination
  }
}
