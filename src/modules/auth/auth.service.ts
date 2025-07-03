import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/createUserDto';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { SignInDto } from './dto/signinDto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signup(signupDto: CreateUserDto) {
    const { fullname, username, email, password } = signupDto;

    // Verificar si ya existe un usuario con este correo
    const existingUser = await this.prismaService.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Este email ya está en uso');
    }

    const hashedPassword = await argon2.hash(password);

    // Crear el nuevo usuario
    const newUser = await this.prismaService.user.create({
      data: {
        fullname,
        username,
        email,
        password: hashedPassword,
      },
    });

    // Retornar el usuario sin la contraseña
    Reflect.deleteProperty(newUser, 'password');

    return { message: 'Usuario registrado correctamente', user: newUser };
  }

  async signin(signInDto: SignInDto) {
    const { email, password } = signInDto;
    const user = await this.prismaService.user.findUnique({ where: { email } });

    if (!user || !password) {
      throw new UnauthorizedException('Email o password incorrecto');
    }

    const match = await argon2.verify(user.password, password);

    if (!match) {
      throw new UnauthorizedException('Email o password incorrecto');
    }

    const payload: { sub: string; email: string } = {
      sub: user.id,
      email: user.email,
    };

    const token: string = this.jwtService.sign(payload, {
      expiresIn: '1d',
      secret:
        this.configService.get<string>('JWT_SECRET') ?? 'MISSING_JWT_SECRET',
    });

    // Evita enviar la contraseña
    const { password: _, ...safeUser } = user;
    console.log(_);

    return { token, user: safeUser };
  }
}
