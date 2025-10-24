import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { usuario: string; password: string }) {
    return this.authService.login(body.usuario, body.password);
  }

  @Post('register')
  async register(
    @Body() body: { nombreCompleto: string; rol: string; usuario: string; password: string },
  ) {
    return this.authService.registrarEmpleado({
      nombreCompleto: body.nombreCompleto,
      rol: body.rol,
      usuario: body.usuario,
      password: body.password,
    });
  }
}
