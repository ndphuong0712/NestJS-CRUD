import { Injectable } from '@nestjs/common'
import bcrypt from 'bcryptjs'

@Injectable()
export class HashPassService {
  hash(password: string) {
    return bcrypt.hash(password, 7)
  }
  compare(password: string, hash: string) {
    return bcrypt.compare(password, hash)
  }
}
