import { BondCalculationDto } from './dto/bond-calculation.dto';
import { BondResult } from './types/bond-result.type';
export declare class BondService {
    calculate(dto: BondCalculationDto): BondResult;
    private calculateCurrentYield;
    private calculateYTM;
    private getPriceRelation;
    private buildCashflowSchedule;
}
