import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configValidationSchema } from './config/validation'; // import validation schema
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [UserModule, AuthModule,
    ConfigModule.forRoot({ 
      isGlobal: true, 
      envFilePath: [`.env.${process.env.NODE_ENV}`, '.env'],
      validationSchema: configValidationSchema,  // validate environment variables
    }),         // make config globally available

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        uri: cfg.get<string>('MONGO_URI'),
        dbName: cfg.get<string>('MONGO_DB', 'auth-demo'),
        autoIndex: cfg.get<boolean>('AUTO_INDEX'),
      }),
    }),

    UserModule,
    AuthModule,
  ],
  
  controllers: [AppController],
  providers: [AppService],
  exports: [MongooseModule],                          // share the connection
})
export class AppModule {}