import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AccessTokenGuard } from './access-token.guard'
import { AppGuardMetaDataType, GuardType } from '../type/guard.type'
import { APP_GUARD_METADATA_KEY } from '../constant'

@Injectable()
export class AppGuard implements CanActivate {
  private guardObj: Record<GuardType, CanActivate>
  constructor(
    private readonly reflector: Reflector,
    private readonly accessTokenGuard: AccessTokenGuard
  ) {
    this.guardObj = {
      accessToken: this.accessTokenGuard
    }
  }

  async canActivate(context: ExecutionContext) {
    const appGuardMetaData = this.reflector.getAllAndOverride<AppGuardMetaDataType>(APP_GUARD_METADATA_KEY, [
      context.getHandler(),
      context.getClass()
    ])
    if (!appGuardMetaData) return true
    const guards = appGuardMetaData.guardTypes.map((guardType) => this.guardObj[guardType])
    if (guards.length === 0) return true
    if (appGuardMetaData.options.condition === 'and') {
      for (const guard of guards) {
        await guard.canActivate(context)
      }
      return true
    } else {
      let error: any
      for (const guard of guards) {
        try {
          const result = await guard.canActivate(context)
          if (result) return true
        } catch (err) {
          error = error ?? err
        }
      }
      throw error
    }
  }
}
