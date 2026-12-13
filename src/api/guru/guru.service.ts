
import { Guru } from './entities/guru.entity';
import { WebResponse } from '../../common/dto/web.dto';
import { EntityManager } from 'typeorm';
import { GuruValidation } from './guru.validation';
import { ValidationService } from '../../common/validation/validation.service';
import { GuruRequest, GuruResponse } from './dto/guru.dto';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';



@Injectable()
export class GuruService {
  constructor(
    private readonly entityManager: EntityManager,
    private validationService: ValidationService,
  ) {}

  public async create(req: GuruRequest): Promise<{ data: GuruResponse }> {
    const createRequest = this.validationService.validate(
      GuruValidation.CREATE,
      req,
    );

    // Check nama lengkap guru and nip exist in database
    const guruExists = await this.entityManager.findOne(Guru, {
      where: {
        nama_lengkap: createRequest.nama_lengkap,
        nip: createRequest.nip,
      },
    });

    if (guruExists) {
      throw new HttpException('Guru already exists', HttpStatus.CONFLICT);
    }

    const guru = new Guru(createRequest);
    const savedGuru = await this.entityManager.save(guru);

    return {
      data: {
        id: savedGuru.id,
        nama_lengkap: savedGuru.nama_lengkap,
        nip: savedGuru.nip,
        jenis_kelamin: savedGuru.jenis_kelamin,
        no_telp: savedGuru.no_telp,
        alamat: savedGuru.alamat,
      },
    };
  }

  public async findAll(): Promise<{ data: GuruResponse[] }> {
    const guru = await this.entityManager.find(Guru, {
      order: {
        createdAt: 'DESC',
      },
    });

    const data: GuruResponse[] = guru.map((item) => {
      return {
        id: item.id,
        nama_lengkap: item.nama_lengkap,
        nip: item.nip,
        jenis_kelamin: item.jenis_kelamin,
        no_telp: item.no_telp,
        alamat: item.alamat,
      };
    });

    return { data: data };
  }

  public async findById(guruId: string): Promise<{ data: GuruResponse }> {
    const guru = await this.entityManager.findOne(Guru, {
      where: {
        id: guruId,
      },
    });

    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }

    return {
      data: {
        id: guru.id,
        nama_lengkap: guru.nama_lengkap,
        nip: guru.nip,
        jenis_kelamin: guru.jenis_kelamin,
        no_telp: guru.no_telp,
        alamat: guru.alamat,
      },
    };
  }

  public async update(
    guruId: string,
    req: GuruRequest,
  ): Promise<{ data: GuruResponse }> {
    const updateRequest = this.validationService.validate(
      GuruValidation.UPDATE,
      req,
    );

    const guru = await this.entityManager.findOne(Guru, {
      where: {
        id: guruId,
      },
    });

    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }

    const guruWithSameNipAndName = await this.entityManager.findOne(Guru, {
      where: {
        nama_lengkap: updateRequest.nama_lengkap,
        nip: updateRequest.nip,
      },
    });

    if (guruWithSameNipAndName && guruWithSameNipAndName.id !== guruId) {
      throw new HttpException('Guru already exists', HttpStatus.CONFLICT);
    }


    await this.entityManager.update(Guru, guruId, updateRequest);
    const updatedGuru = await this.entityManager.findOne(Guru, {
      where: {
        id: guruId,
      },
    });

    return {
      data: {
        id: updatedGuru.id,
        nama_lengkap: updatedGuru.nama_lengkap,
        nip: updatedGuru.nip,
        jenis_kelamin: updatedGuru.jenis_kelamin,
        no_telp: updatedGuru.no_telp,
        alamat: updatedGuru.alamat,
      },
    };
  }

  public async delete(guruId: string): Promise<WebResponse> {
    const guru = await this.entityManager.findOne(Guru, {
      where: {
        id: guruId,
      },
    });

    if (!guru) {
      throw new HttpException('Guru not found', HttpStatus.NOT_FOUND);
    }

    await this.entityManager.delete(Guru, guruId);
    return {
      message: 'Guru deleted successfully!',
    };
  }
}
