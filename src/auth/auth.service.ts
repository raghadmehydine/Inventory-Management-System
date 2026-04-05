import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}
  async create(registerDto: RegisterDto) {
    return this.userService.create(registerDto);
  }

  async login(loginDto: LoginDto) {
    const existUser = await this.userService.findOneByEmail(loginDto.email);
    if (!existUser) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const truePassword = await bcrypt.compare(
      loginDto.password,
      existUser.password,
    );
    console.log('Password match:', truePassword);
    if (!truePassword) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payLoad = { id: existUser.id, role: existUser.role };
    const accessToken = this.jwtService.sign(payLoad);

    return {
      token: accessToken,
    };
  }

  async me(id: number) {
    return await this.userService.findOne(id);
  }
}
