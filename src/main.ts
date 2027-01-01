import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { AppModule, ObserveInstrument } from './app.module.js'
import { setupSwagger } from './config/swagger.config.js'
import { DEFAULT_PORT } from './constants/app.constants.js'
import { requestLogger } from './middleware/request-logger.middleware.js'

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		instrument: ObserveInstrument
	})
	app.use(requestLogger)
	app.setGlobalPrefix('api')
	app.useGlobalPipes(new ValidationPipe())
	app.enableCors()
	setupSwagger(app)
	await app.listen(process.env.PORT ?? DEFAULT_PORT)
}
await bootstrap()
