import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtService } from './jwt.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      // ponytail: env is plain string; jsonwebtoken types want ms.StringValue|number
      signOptions: { expiresIn: process.env.JWT_EXPIRATION as unknown as number },
    }),
  ],
  providers: [JwtService, JwtStrategy],
  exports: [JwtService],
})
export class JwtAuthModule {}
