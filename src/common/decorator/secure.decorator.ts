import { SetMetadata } from '@nestjs/common'
import { ConditionGuardType, GuardType } from '../type/guard.type'
import { APP_GUARD_METADATA_KEY } from '../constant'

export const Secure = (guardTypes: GuardType[], options: { condition: ConditionGuardType } = { condition: 'and' }) =>
  SetMetadata(APP_GUARD_METADATA_KEY, { guardTypes, options })
