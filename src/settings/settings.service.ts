import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Setting)
    private readonly settingRepo: Repository<Setting>,
  ) {}

  private readonly relations = [
    'options',
    'options.deliveryTime',
    'options.contactDetails',
    'options.contactDetails.socials',
    'options.contactDetails.location',
    'options.logo',
    'options.seo',
    'options.currencyOptions',
    'options.emailEvent',
    'options.emailEvent.admin',
    'options.emailEvent.vendor',
    'options.emailEvent.customer',
    'options.googleSettings',
    'options.facebookSettings',
  ];

  async findAll(): Promise<Setting[]> {
    return this.settingRepo.find({ relations: this.relations });
  }

  async findOne(id: number): Promise<Setting> {
    const setting = await this.settingRepo.findOne({
      where: { id },
      relations: this.relations,
    });
    if (!setting) {
      throw new NotFoundException(`Setting with id ${id} not found`);
    }
    return setting;
  }

  async create(dto: CreateSettingDto): Promise<Setting> {
    try {
      const setting = this.settingRepo.create(dto);
      return await this.settingRepo.save(setting);
    } catch (error) {
      throw new BadRequestException(`Error creating setting: ${error.message}`);
    }
  }

  async update(id: number, dto: UpdateSettingDto): Promise<Setting> {
    const setting = await this.findOne(id);
    Object.assign(setting, dto);
    try {
      return await this.settingRepo.save(setting);
    } catch (error) {
      throw new BadRequestException(`Error updating setting: ${error.message}`);
    }
  }

  async remove(id: number): Promise<void> {
    const setting = await this.findOne(id);
    try {
      await this.settingRepo.remove(setting);
    } catch (error) {
      throw new BadRequestException(`Error deleting setting: ${error.message}`);
    }
  }
}
