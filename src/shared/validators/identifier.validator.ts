import {
	ValidationArguments,
	ValidatorConstraint,
	ValidatorConstraintInterface
} from 'class-validator'

import { SendOtpRequest } from '../../modules/auth/dto'

@ValidatorConstraint({ name: 'IdentifierValidator', async: false })
export class IdentifierValidator implements ValidatorConstraintInterface {
	public defaultMessage(args: ValidationArguments): string {
		const object = args.object as SendOtpRequest

		if (object.type === 'email') return 'identifier must be a valid email'
		if (object.type === 'phone')
			return 'identifier must be a valid phone number'

		return 'Invalid identifier'
	}

	public validate(value: string, args: ValidationArguments): boolean {
		const object = args.object as SendOtpRequest

		if (object.type === 'email') {
			return (
				typeof value === 'string' &&
				/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
			)
		} else if (object.type === 'phone') {
			return typeof value === 'string' && /^\+?[1-9]\d{7,14}$/.test(value)
		}

		return false
	}
}
