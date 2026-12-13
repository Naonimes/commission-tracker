import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ParseCommissionDto {
  @IsString()
  @IsNotEmpty({ message: 'Teks pesan klien tidak boleh kosong' })
  @MinLength(5, { message: 'Teks terlalu pendek, minimal 5 karakter' })
  @MaxLength(1000, { message: 'Teks terlalu panjang, maksimal 1000 karakter' })
  text: string;
}
