// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// // import { ExtractJwt, Strategy } from 'passport-jwt';
// import * as jwksRsa from 'jwks-rsa';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//   constructor() {
//     super({
//       // Read Bearer token
//       jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//       // Validate exp automatically
//       ignoreExpiration: false,
//       // Verify signature using Keycloak JWKS
//       secretOrKeyProvider: jwksRsa.passportJwtSecret({
//         jwksUri: `${process.env.OIDC_ISSUER}/protocol/openid-connect/certs`,
//         cache: true,
//         rateLimit: true,
//         jwksRequestsPerMinute: 5,
//       }),
//       // Extra checks
//       audience: process.env.OIDC_AUDIENCE,
//       issuer: process.env.OIDC_ISSUER,
//       algorithms: ['RS256'],
//     });
//   }

//   async validate(payload: any) {
//     // Map useful claims onto req.user
//     return {
//       sub: payload.sub,
//       email: payload.email,
//       name: payload.name,
//       roles: payload.realm_access?.roles ?? [],
//       // you can also map tenant/group here if you add it in Keycloak
//     };
//   }
// }
