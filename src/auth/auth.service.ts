import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserMSG } from 'src/common/constants';
import { ClientProxySuperFlights } from 'src/common/proxy/client-proxy';
import { UserDTO } from 'src/user/dto/user.dto';
import { IUserAuth } from 'src/common/interface/user-auth.interface';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly clientProxy: ClientProxySuperFlights,
    private readonly jwtService: JwtService,
  ) {}

  private _clientProxyUser = this.clientProxy.clientProxyUsers();
  async validateUser(
    username: string,
    password: string,
  ): Promise<IUserAuth | null> {
    const user = await firstValueFrom(
      this._clientProxyUser.send(UserMSG.VALID_USER, { username, password }),
    );

   return user ?? null;
  }

  async signIn(user: IUserAuth) {
    const payload = {
      username: user.username,
      sub: user.id,
    };

    return { access_token: this.jwtService.sign(payload) };
  }

  async signUp(userDto: UserDTO): Promise<IUserAuth> {
    return firstValueFrom(
      this._clientProxyUser.send<IUserAuth>(UserMSG.CREATE, userDto),
    );
  }
}
