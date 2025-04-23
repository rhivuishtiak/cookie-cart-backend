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
import { SettingResponseTransformer } from './transformers/setting-response.transformer';

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
  private readonly transformer = SettingResponseTransformer.getInstance();

  constructor(private readonly settingsService: SettingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new setting' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Setting created successfully',
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Invalid input' })
  async create(@Body() createSettingDto: CreateSettingDto): Promise<any> {
    const setting = await this.settingsService.create(createSettingDto);
    return this.transformer.format(setting);
  }

  @Get()
  @ApiOperation({ summary: 'Get all settings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return all settings',
  })
  async findAll(): Promise<any> {
    const settings = await this.settingsService.findAll();

    if (settings.length === 0) {
      return [];
    }

    // Return the first setting in old format
    // This matches the behavior in the original implementation
    return this.transformer.format(settings[0]);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a setting by id' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return the setting',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Setting not found',
  })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<any> {
    const setting = await this.settingsService.findOne(id);
    return this.transformer.format(setting);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a setting' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Setting updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Setting not found',
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Invalid input' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSettingDto: UpdateSettingDto,
  ): Promise<any> {
    const setting = await this.settingsService.update(id, updateSettingDto);
    return this.transformer.format(setting);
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
