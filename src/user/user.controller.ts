import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ClientProxySuperFlights } from '../common/proxy/client-proxy';
import { UserDTO } from './dto/user.dto';
import { IUser } from '../common/interface/user.interface';
import { Observable } from 'rxjs';
import { UserMSG } from '../common/constants';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Users')
@UseGuards(JwtAuthGuard)
@Controller('api/v2/user')
export class UserController {
  constructor(private readonly ClientProxy: ClientProxySuperFlights) {}
  private _clientProxyUser = this.ClientProxy.clientProxyUsers();

  @Post('/create')
  createUser(@Body() userDTO: UserDTO): Observable<IUser> {
    return this._clientProxyUser.send(UserMSG.CREATE, userDTO);
  }

  @Get('/find-all')
  findAll(): Observable<IUser[]> {
    return this._clientProxyUser.send(UserMSG.FIND_ALL, '');
  }

  @Get('/find-one/:id')
  findOne(@Param('id') id: string): Observable<IUser> {
    return this._clientProxyUser.send(UserMSG.FIND_ONE, id);
  }

  @Put('/update/:id')
  update(@Param('id') id: string, @Body() userDto: UserDTO): Observable<IUser> {
    return this._clientProxyUser.send(UserMSG.UPDATE, { id, userDto});
  }

  @Delete('/delete/:id')
  delete(@Param('id') id: string): Observable<void>{
    return this._clientProxyUser.send(UserMSG.DELETE, id)
  }
}
