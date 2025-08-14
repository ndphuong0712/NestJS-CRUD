import { ClassSerializerInterceptor, HttpException, Module, ValidationPipe } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { PostModule } from './route/post/post.module'
import { ShareModule } from './share/share.module'
import { UserModule } from './route/user/user.module'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './route/auth/auth.module'
import { APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core'
import { TransformResponseInterceptor } from './common/interceptor/transform-response.interceptor'
import { AppGuard } from './common/guard/app.guard'
import { AccessTokenGuard } from './common/guard/access-token.guard'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    PostModule,
    ShareModule,
    UserModule,
    AuthModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    AccessTokenGuard,
    {
      provide: APP_PIPE,
      useFactory: () =>
        new ValidationPipe({
          whitelist: true,
          stopAtFirstError: true,
          transform: true,
          transformOptions: { enableImplicitConversion: true, exposeDefaultValues: true },
          exceptionFactory(errors) {
            const errorObj = {}
            errors.forEach((error) => {
              errorObj[error.property] = Object.values(error.constraints!)[0]
            })
            return new HttpException({ statusCode: 422, message: 'Validatation error', error: errorObj }, 422)
          }
        })
    },
    { provide: APP_INTERCEPTOR, useClass: ClassSerializerInterceptor },
    { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor },
    { provide: APP_GUARD, useClass: AppGuard }
  ]
})
export class AppModule {}
