import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { SettingsService } from './settings.service';
import { Setting } from './entities/setting.entity';

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new setting' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Setting created successfully',
    type: Setting,
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Invalid input' })
  async create(@Body() createSettingDto: CreateSettingDto): Promise<Setting> {
    return await this.settingsService.create(createSettingDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all settings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return all settings',
    type: [Setting],
  })
  async findAll(): Promise<Setting[]> {
    return await this.settingsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a setting by id' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return the setting',
    type: Setting,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Setting not found',
  })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Setting> {
    return await this.settingsService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a setting' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Setting updated successfully',
    type: Setting,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Setting not found',
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Invalid input' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSettingDto: UpdateSettingDto,
  ): Promise<Setting> {
    return await this.settingsService.update(id, updateSettingDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a setting' })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Setting deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Setting not found',
  })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.settingsService.remove(id);
  }
}
