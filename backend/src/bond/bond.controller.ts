import { Body, Controller, Post } from '@nestjs/common';
import { BondService } from './bond.service';
import { BondCalculationDto } from './dto/bond-calculation.dto';
import { BondResult } from './types/bond-result.type';

@Controller('bonds')
export class BondController {
  constructor(private readonly bondService: BondService) {}

  @Post('calculate')
  calculate(@Body() dto: BondCalculationDto): BondResult {
    return this.bondService.calculate(dto);
  }
}
