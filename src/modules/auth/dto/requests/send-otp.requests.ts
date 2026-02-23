import { ApiProperty } from '@nestjs/swagger'
import { IsEnum, IsString, Validate } from 'class-validator'

import { IdentifierValidator } from '../../../../shared/validators'

export class SendOtpRequest {
	@ApiProperty({
		example: '+380971234567'
	})
	@IsString()
	@Validate(IdentifierValidator)
	public identifier: string

	@ApiProperty({
		example: 'phone',
		enum: ['phone', 'email']
	})
	@IsEnum(['email', 'phone'])
	public type: 'email' | 'phone'
}
