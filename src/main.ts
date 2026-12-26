import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { AppModule, ObserveInstrument } from './app.module.js'
import { requestLogger } from './middleware/request-logger.middleware.js'

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		instrument: ObserveInstrument
	})
	app.use(requestLogger)
	app.setGlobalPrefix('api')
	app.useGlobalPipes(new ValidationPipe())
	app.enableCors()
	await app.listen(process.env.PORT ?? 4200)
}
await bootstrap()
