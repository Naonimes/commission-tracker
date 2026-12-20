import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CommissionsService } from './commissions.service.js';

@UseGuards(JwtAuthGuard)
@Controller('commissions')
export class CommissionsController {
  constructor(private commissionsService: CommissionsService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.commissionsService.findAll(req.user.sub);
  }

  @Post()
  create(
    @Req() req: any,
    @Body() body: { clientName: string; type: string; price: number; status?: string },
  ) {
    return this.commissionsService.create(req.user.sub, body);
  }

  @Patch(':id')
  update(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { clientName?: string; type?: string; price?: number; status?: string },
  ) {
    return this.commissionsService.update(id, req.user.sub, body);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.commissionsService.remove(id, req.user.sub);
  }
}