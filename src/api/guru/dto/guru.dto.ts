import { ApiProperty } from '@nestjs/swagger';

export class GuruRequest {
  @ApiProperty({
    type: String,
    description: 'Nama Lengkap',
  })
  nama_lengkap: string;

  @ApiProperty({
    type: String,
    description: 'NIP',
  })
  nip: string;

  @ApiProperty({
    type: String,
    description: 'Jenis Kelamin',
  })
  jenis_kelamin: string;

  @ApiProperty({
    type: String,
    description: 'Nomor Telepon',
  })
  no_telp: string;

  @ApiProperty({
    type: String,
    description: 'Alamat',
  })
  alamat: string;
}

export class GuruResponse {
  id: string;
  nama_lengkap: string;
  nip: string;
  jenis_kelamin: string;
  no_telp: string;
  alamat: string;
}
