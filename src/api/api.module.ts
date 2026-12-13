import { Module } from '@nestjs/common';
import { GuruModule } from './guru/guru.module';
import { UsersModule } from './users/users.module';
import { KelasModule } from './kelas/kelas.module';
import { SiswaModule } from './siswa/siswa.module';
import { PelanggaranModule } from './pelanggaran/pelanggaran.module';
import { TipePelanggaranModule } from './tipe-pelanggaran/tipe-pelanggaran.module';

@Module({
  imports: [
    UsersModule,
    TipePelanggaranModule,
    GuruModule,
    KelasModule,
    SiswaModule,
    PelanggaranModule,
  ],
})
export class ApiModule {}
