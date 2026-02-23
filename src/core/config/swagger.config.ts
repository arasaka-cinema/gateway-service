import { ConfigService } from '@nestjs/config'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

export function getSwaggerConfig(config: ConfigService) {
	return new DocumentBuilder()
		.setTitle('Arasaka Cinema API')
		.setDescription('Arasaka Cinema API description')
		.setVersion('1.0.0')
		.addBearerAuth()
		.build()
}
