import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  private readonly logger = new Logger(SettingsService.name);

  constructor(
    @InjectRepository(Setting)
    private readonly settingsRepository: Repository<Setting>,
  ) {}

  private readonly relations = [
    'contactDetails',
    'contactDetails.location',
    'contactDetails.socials',
    'deliveryTime',
    'paymentGateway',
    'logo',
    'seo',
    'server_info',
    'currencyOptions',
    'maintenance',
    'promoPopup',
    'emailEvent',
    'smsEvent',
    'googleSettings',
    'facebookSettings',
  ];

  async create(createSettingDto: CreateSettingDto): Promise<Setting> {
    try {
      this.logger.log('Creating new setting');
      const setting = this.settingsRepository.create(createSettingDto);
      const savedSetting = await this.settingsRepository.save(setting);
      this.logger.log(
        `Setting created successfully with ID: ${savedSetting.id}`,
      );
      return savedSetting;
    } catch (error) {
      this.logger.error(
        `Failed to create setting: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(
        'Failed to create setting: ' + error.message,
      );
    }
  }

  async findAll(): Promise<Setting[]> {
    try {
      this.logger.log('Fetching all settings');
      const settings = await this.settingsRepository.find({
        relations: this.relations,
      });
      this.logger.log(`Found ${settings.length} settings`);
      return settings;
    } catch (error) {
      this.logger.error(
        `Failed to fetch settings: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(
        'Failed to fetch settings: ' + error.message,
      );
    }
  }

  async findOne(id: number): Promise<Setting> {
    try {
      this.logger.log(`Fetching setting with ID: ${id}`);
      const setting = await this.settingsRepository.findOne({
        where: { id },
        relations: this.relations,
      });

      if (!setting) {
        this.logger.warn(`Setting with ID ${id} not found`);
        throw new NotFoundException(`Setting with ID ${id} not found`);
      }

      this.logger.log(`Setting with ID ${id} found successfully`);
      return setting;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(
        `Failed to fetch setting: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(
        'Failed to fetch setting: ' + error.message,
      );
    }
  }

  async update(
    id: number,
    updateSettingDto: UpdateSettingDto,
  ): Promise<Setting> {
    try {
      this.logger.log(`Updating setting with ID: ${id}`);
      const setting = await this.findOne(id);

      // Merge the existing setting with the update DTO
      const updatedSetting = this.settingsRepository.merge(
        setting,
        updateSettingDto,
      );
      const savedSetting = await this.settingsRepository.save(updatedSetting);

      this.logger.log(`Setting with ID ${id} updated successfully`);
      return savedSetting;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(
        `Failed to update setting: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(
        'Failed to update setting: ' + error.message,
      );
    }
  }

  async remove(id: number): Promise<void> {
    try {
      this.logger.log(`Deleting setting with ID: ${id}`);
      const result = await this.settingsRepository.delete(id);

      if (result.affected === 0) {
        this.logger.warn(`Setting with ID ${id} not found for deletion`);
        throw new NotFoundException(`Setting with ID ${id} not found`);
      }

      this.logger.log(`Setting with ID ${id} deleted successfully`);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(
        `Failed to delete setting: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(
        'Failed to delete setting: ' + error.message,
      );
    }
  }
}
