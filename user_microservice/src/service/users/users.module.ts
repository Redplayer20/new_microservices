import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { userProviders } from 'src/repository';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from 'src/entity/users.entity';
import { MailModule } from '../mail/mail.module';
import { WinstonModule, utilities as nestWinstonModuleUtilities } from 'nest-winston';
import * as winston from 'winston';
import { custom } from 'joi';
import * as WinstonCloudwatch from 'winston-cloudwatch';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SequelizeModule.forFeature([User]),
    WinstonModule.forRoot({
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.timestamp(),
            nestWinstonModuleUtilities.format.nestLike('USER_MICROSERVICE',{
              prettyPrint:true,
            }),
          ),
        }),
         new winston.transports.DailyRotateFile({
          dirname:'./logs',
          filename:'%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          zippedArchive: true,
          maxSize: '20m',
          maxFiles: '15d',
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.printf(({timestamp,level,message, ...meta})=>{
              console.log(meta.source)
              if(meta.source==='custom'){
                return `${timestamp} [${level}]: ${message} ${JSON.stringify(meta)}`;
              }
            }),


          )
         }),

         new WinstonCloudwatch({
          level:'info',
          logGroupName: 'NestLogtest',
          logStreamName: 'AllLogsStream',
          awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
          awsSecretKey: process.env.AWS_SECRET_ACCESS_KEY,
          awsRegion: process.env.AWS_REGION,
          jsonMessage: true,
         }),
      ]
    }),
    MailModule
  ],
  providers: [UsersService,...userProviders],
  controllers: [UsersController],
  exports: [ UsersService ]
})
export class UsersModule {}
