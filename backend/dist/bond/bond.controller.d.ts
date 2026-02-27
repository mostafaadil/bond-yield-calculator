import { BondService } from './bond.service';
import { BondCalculationDto } from './dto/bond-calculation.dto';
import { BondResult } from './types/bond-result.type';
export declare class BondController {
    private readonly bondService;
    constructor(bondService: BondService);
    calculate(dto: BondCalculationDto): BondResult;
}
