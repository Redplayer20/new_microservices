import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { userProviders } from './repository';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './service/users/users.module';
import { BullModule } from '@nestjs/bull';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'myuser',
      password: 'password',
      database: 'user_api',
      autoLoadModels: true,
      synchronize: false
    }),
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService,...userProviders],
})
export class AppModule {}
