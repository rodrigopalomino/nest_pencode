import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/createUserDto';
import { SignInDto } from './dto/signinDto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  creteUser(@Body() signupDto: CreateUserDto) {
    return this.authService.signup(signupDto);
  }

  @Post('/login')
  signIn(@Body() signinpDto: SignInDto) {
    return this.authService.signin(signinpDto);
  }
}
