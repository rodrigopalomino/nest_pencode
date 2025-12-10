import { Module } from '@nestjs/common';
import { PenModule } from './modules/pen/pen.module';
import { PrismaModule } from './prisma/prisma.module';
import { CommentModule } from './modules/comment/comment.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { DuplicateCheckModule } from './modules/duplicate-check/duplicate-check.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PenModule,
    PrismaModule,
    CommentModule,
    AuthModule,
    DuplicateCheckModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
