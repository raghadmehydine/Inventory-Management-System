import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { UsersModule } from 'src/users/users.module';

@Module({
  controllers: [AuthController],
  providers:[AuthService, AuthGuard, RolesGuard],
  exports:[AuthGuard, RolesGuard],
  imports:[forwardRef(()=>UsersModule)],
})
export class AuthModule {}
