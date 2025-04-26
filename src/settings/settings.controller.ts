import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SettingsService } from './settings.service';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { Setting } from './entities/setting.entity';

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all settings' })
  @ApiResponse({
    status: 200,
    description: 'List of settings.',
    type: [Setting],
  })
  getAll(): Promise<Setting[]> {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a setting by id' })
  @ApiResponse({
    status: 200,
    description: 'The found setting.',
    type: Setting,
  })
  getOne(@Param('id', ParseIntPipe) id: number): Promise<Setting> {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new setting' })
  @ApiResponse({
    status: 201,
    description: 'The created setting.',
    type: Setting,
  })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateSettingDto): Promise<Setting> {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a setting' })
  @ApiResponse({
    status: 200,
    description: 'The updated setting.',
    type: Setting,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSettingDto,
  ): Promise<Setting> {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a setting' })
  @ApiResponse({ status: 204, description: 'Setting deleted.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}
