import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { ParseCommissionDto } from './parse-commission.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private aiService: AiService) {}

  @Post('parse-commission')
  parseCommission(@Body() dto: ParseCommissionDto) {
    return this.aiService.parseCommission(dto.text);
  }
}
