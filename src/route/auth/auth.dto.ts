import { Exclude } from 'class-transformer'
import { IsEmail, IsString, MinLength } from 'class-validator'
import { EqualTo } from 'src/common/decorator/custom-validator.decorator'
import { UserDataDTO } from '../user/user.dto'

export class RegisterBodyDTO {
  @IsEmail()
  email: string
  @IsString()
  name: string
  @MinLength(6)
  password: string
  @EqualTo('password')
  confirmPassword: string
}

export class RegisterResDTO extends UserDataDTO {}

export class LoginBodyDTO {
  @IsString()
  email: string
  @IsString()
  password: string
}

export class LoginResDTO {
  accessToken: string
  refreshToken: string
}

export class RefreshTokenBodyDTO {
  @IsString()
  refreshToken: string
}

export class RefreshTokenResDTO extends LoginResDTO {}

export class LogoutBodyDTO extends RefreshTokenBodyDTO {}
