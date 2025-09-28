import * as dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { WinstonModule, utilities as nestWinstonModuleUtilities } from 'nest-winston';
import * as winston from 'winston';
import 'winston-daily-rotate-file';
import { AppModule } from './app.module';
import * as WinstonCloudwatch from 'winston-cloudwatch';



async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule,
    {

      transport: Transport.TCP,
      options: {port: 8892},

      logger: WinstonModule.createLogger({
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
              winston.format((info) => {
                return info.source === 'custom' ? info : false;
              })(),
              winston.format.printf(({timestamp,level,message, ...info})=>{
                  return `${timestamp} [${level}]: ${message} ${JSON.stringify(info)}`;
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
      })
    }
  );
  await app.listen();
  console.log('AWS Credentials:', process.env.AWS_ACCESS_KEY_ID, process.env.AWS_SECRET_ACCESS_KEY, process.env.AWS_REGION);
  console.log('Microservice is listening on port 8892');
}
bootstrap();
