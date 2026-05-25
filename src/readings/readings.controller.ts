import { Controller, Get, Param } from '@nestjs/common';
import { ReadingsService } from './readings.service';

@Controller('readings')
export class ReadingsController {
  constructor(private readonly readingsService: ReadingsService) {}

  @Get()
  findAll() {
    return this.readingsService.findAll();
  }

  @Get('latest')
  findLatest() {
    return this.readingsService.findLatest();
  }

  @Get('device/:deviceId')
  findByDevice(@Param('deviceId') deviceId: string) {
    return this.readingsService.findByDevice(deviceId);
  }
}