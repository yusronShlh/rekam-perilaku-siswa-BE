import { Guru } from '../guru/entities/guru.entity';
import { Kelas } from './entities/kelas.entity';
import { WebResponse } from '../../common/dto/web.dto';
import { EntityManager } from 'typeorm';
import { KelasValidation } from './kelas.validation';
import { ValidationService } from '../../common/validation/validation.service';
import { KelasRequest, KelasResponse } from './dto/kelas.dto';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class KelasService {
  constructor(
    private readonly entityManager: EntityManager,
    private validationService: ValidationService,
  ) {}

  public async create(req: KelasRequest): Promise<{ data: KelasResponse }> {
    const createRequest = this.validationService.validate(
      KelasValidation.CREATE,
      req,
    );

    // Check kelas exist in database
    const kelasExists = await this.entityManager.findOne(Kelas, {
      where: {
        nama_kelas: createRequest.nama_kelas,
      },
    });

    if (kelasExists) {
      throw new HttpException('Kelas already exists', HttpStatus.CONFLICT);
    }

        if (kelasExists) {
      throw new HttpException('Kelas already exists', HttpStatus.CONFLICT);
    }

    // Tambahkan bagian ini untuk mengambil data guru
    const guru = await this.entityManager.findOne(Guru, {
      where: {
        id: createRequest.guruId,
      },
    });

    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }


    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }

    const data = {
      ...createRequest,
      guruId: guru,
    };

    const kelas = new Kelas(data);
    const savedKelas = await this.entityManager.save(kelas);

    return {
      data: {
        id: savedKelas.id,
        nama_kelas: savedKelas.nama_kelas,
        guru: {
          id: guru ? guru.id : null,
          nama_guru: guru ? guru.nama_lengkap : null,
          no_telp: guru ? guru.no_telp : null,
        },
      },
    };
  }

  public async findAll(): Promise<{ data: KelasResponse[] }> {
    const kelas = await this.entityManager.find(Kelas, {
      order: {
        createdAt: 'DESC',
      },
    });

    const data: KelasResponse[] = kelas.map((item) => {
      return {
        id: item.id,
        nama_kelas: item.nama_kelas,
        guru: {
          id: item.guruId ? item.guruId.id : null,
          nama_guru: item.guruId ? item.guruId.nama_lengkap : null,
          no_telp: item.guruId ? item.guruId.no_telp : null,
        },
      };
    });

    return { data };
  }

  public async findById(kelasId: string): Promise<{ data: KelasResponse }> {
    const kelas = await this.entityManager.findOne(Kelas, {
      where: {
        id: kelasId,
      },
    });

    if (!kelas) {
      throw new HttpException('Kelas not found', HttpStatus.NOT_FOUND);
    }

    return {
      data: {
        id: kelas.id,
        nama_kelas: kelas.nama_kelas,
        guru: {
          id: kelas.guruId ? kelas.guruId.id : null,
          nama_guru: kelas.guruId ? kelas.guruId.nama_lengkap : null,
          no_telp: kelas.guruId ? kelas.guruId.no_telp : null,
        },
      },
    };
  }

  public async update(
    kelasId: string,
    req: KelasRequest,
  ): Promise<{ data: KelasResponse }> {
    const updateRequest = this.validationService.validate(
      KelasValidation.UPDATE,
      req,
    );

    const kelas = await this.entityManager.findOne(Kelas, {
      where: {
        id: kelasId,
      },
    });

    if (!kelas) {
      throw new HttpException('Kelas not found', HttpStatus.NOT_FOUND);
    }

    const kelasWithSameName = await this.entityManager.findOne(Kelas, {
      where: {
        nama_kelas: updateRequest.nama_kelas,
      },
    });

    if (kelasWithSameName && kelasWithSameName.id !== kelas.id) {
      throw new HttpException('Kelas already exists', HttpStatus.CONFLICT);
    }

        if (kelasWithSameName && kelasWithSameName.id !== kelas.id) {
      throw new HttpException('Kelas already exists', HttpStatus.CONFLICT);
    }

    // Tambahkan bagian ini untuk mengambil data guru
    const guru = await this.entityManager.findOne(Guru, {
      where: {
        id: updateRequest.guruId,
      },
    });

    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }


    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }

    const data = {
      ...updateRequest,
      guruId: guru,
    };

    await this.entityManager.update(Kelas, kelasId, data);
    const updatedKelas = await this.entityManager.findOne(Kelas, {
      where: {
        id: kelasId,
      },
    });

    return {
      data: {
        id: updatedKelas.id,
        nama_kelas: updatedKelas.nama_kelas,
        guru: {
          id: guru ? guru.id : null,
          nama_guru: guru ? guru.nama_lengkap : null,
          no_telp: guru ? guru.no_telp : null,
        },
      },
    };
  }

  public async delete(kelasId: string): Promise<WebResponse> {
    const kelas = await this.entityManager.findOne(Kelas, {
      where: {
        id: kelasId,
      },
    });

    if (!kelas) {
      throw new HttpException('Kelas not found', HttpStatus.NOT_FOUND);
    }

    await this.entityManager.delete(Kelas, kelasId);
    return {
      message: 'Kelas deleted successfully!',
    };
  }
}
