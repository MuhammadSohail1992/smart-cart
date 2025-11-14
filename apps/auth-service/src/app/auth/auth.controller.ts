import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import axios from 'axios';
import type { Response, Request } from 'express';

@Controller('auth')
export class AuthController {
  authService: any;
  userService: any;
  constructor(private configService: ConfigService) {}

  // Step 1: Redirect user to Keycloak login
  @Get('login')
  login(@Res() res: Response) {
    const keycloakUrl = this.configService.get('KEYCLOAK_URL');
    const realm = this.configService.get('KEYCLOAK_REALM');
    const clientId = this.configService.get('KEYCLOAK_CLIENT_ID');
    const redirectUri = this.configService.get('KEYCLOAK_REDIRECT_URI');

    const authUrl =
      `${keycloakUrl}/realms/${realm}/protocol/openid-connect/auth` +
      `?client_id=${clientId}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=code` +
      `&scope=openid email profile`;

    return res.redirect(authUrl);
  }

  // Callback method that is called after successful OAuth login
  @Get('callback')
  async callback(@Req() req: Request, @Res() res: Response) {
    const code = req.query.code;

    // Step 1: Exchange code for tokens
    const { tokens, userInfo } = await this.authService.exchangeCodeForTokens(
      code
    );

    // Step 2: Sync Keycloak user with your DB
    const localUser = await this.userService.findOrCreateKeycloakUser(userInfo);

    // Step 3: Return user data along with tokens (optional)
    return res.json({
      message: 'Login successful via Keycloak',
      user: localUser,
      tokens,
    });
  }

  // Step 2: Handle callback after Keycloak login
  // @Get('callback')
  // async callback(@Req() req: Request, @Res() res: Response) {
  //   const code = req.query.code as string;

  //   const keycloakUrl = this.configService.get('KEYCLOAK_URL');
  //   const realm = this.configService.get('KEYCLOAK_REALM');
  //   const clientId = this.configService.get('KEYCLOAK_CLIENT_ID');
  //   const clientSecret = this.configService.get('KEYCLOAK_CLIENT_SECRET');
  //   const redirectUri = this.configService.get('KEYCLOAK_REDIRECT_URI');

  //   // const localUser = await this.userService.findOrCreateKeycloakUser(userInfo);

  //   try {
  //     // Step 3: Exchange authorization code for access token
  //     const tokenResponse = await axios.post(
  //       `${keycloakUrl}/realms/${realm}/protocol/openid-connect/token`,
  //       new URLSearchParams({
  //         grant_type: 'authorization_code',
  //         client_id: clientId,
  //         client_secret: clientSecret,
  //         code,
  //         redirect_uri: redirectUri,
  //       }),
  //       {
  //         headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  //       }
  //     );

  //     const tokens = tokenResponse.data;

  //     // Step 4: Retrieve user info from Keycloak
  //     const userInfoResponse = await axios.get(
  //       `${keycloakUrl}/realms/${realm}/protocol/openid-connect/userinfo`,
  //       {
  //         headers: { Authorization: `Bearer ${tokens.access_token}` },
  //       }
  //     );

  //     const userInfo = userInfoResponse.data;

  //     // For now, just return tokens + user info (later we'll merge with DB users)
  //     return res.json({
  //       message: 'Login successful via Keycloak',
  //       tokens,
  //       userInfo,
  //     });
  //   } catch (error: unknown) {
  //     // Narrow the unknown error before accessing properties
  //     const errInfo = axios.isAxiosError(error)
  //       ? (error.response?.data ?? error.message)
  //       : error instanceof Error
  //       ? error.message
  //       : String(error);

  //     console.error('Keycloak callback error:', errInfo);

  //     // const errMessage = error instanceof Error ? error.message : String(error);

  //     return res
  //       .status(500)
  //       .json({ message: 'Authentication failed', error: errInfo });
  //   }
  // }

  // constructor(private readonly authService: AuthService) {}

  // @Post('register')
  // register(@Body() dto: CreateUserDto) {
  //   return this.authService.register(dto);
  // }

  // @Post('login')
  // login(@Body() body: { email: string; password: string }) {
  //   return this.authService.login(body.email, body.password);
  // }
}
