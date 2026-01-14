import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { Observable } from 'rxjs';
import { PassengerMSG } from 'src/common/constants';
import { IPassenger } from 'src/common/interface/passenger.interface';
import { ClientProxySuperFlights } from 'src/common/proxy/client-proxy';
import { PassengerDTO } from './dto/passenger.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Passengers')
@Controller('api/v2/passenger')
export class PassengerController {
    constructor(private readonly clientProxy: ClientProxySuperFlights){}
    private _clientProxyPassenger = this.clientProxy.clientProxyPassengers();
    
    @Post('/create')
    createPassenger(@Body() passengerDTO: PassengerDTO): Observable<IPassenger>{
        return this._clientProxyPassenger.send(PassengerMSG.CREATE, passengerDTO);
    }

    @Get('/find-all')
    findAll(): Observable<IPassenger[]>{
        return this._clientProxyPassenger.send(PassengerMSG.FIND_ALL, '');
    }

    @Get('/find-one/:id')
    findOne(@Body('id') id: string): Observable<IPassenger>{
        return this._clientProxyPassenger.send(PassengerMSG.FIND_ONE, id);
    }

    @Put('/update/:id')
    updatePassenger(@Body('id') id: string, @Body() passengerDTO: PassengerDTO): Observable<IPassenger>{
        return this._clientProxyPassenger.send(PassengerMSG.UPDATE, {id, passengerDTO});
    }

    @Delete('/delete/:id')
    deletePassenger(@Body('id') id: string): Observable<void> {
        return this._clientProxyPassenger.send(PassengerMSG.DELETE, id);
    }
}
