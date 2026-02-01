"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const timeout_interceptor_1 = require("./common/interceptor/timeout.interceptor");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    var _a;
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe());
    app.useGlobalFilters(new http_exception_filter_1.AllExceptionsFilter());
    app.useGlobalInterceptors(new timeout_interceptor_1.TimeoutInterceptor());
    const options = new swagger_1.DocumentBuilder()
        .setTitle('Super Flights - API Gateway')
        .setDescription('API Gateway de Super Flights')
        .setVersion('2.0.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, options);
    swagger_1.SwaggerModule.setup('api/docs', app, document, {
        swaggerOptions: {
            filter: true,
        }
    });
    await app.listen((_a = process.env.PORT) !== null && _a !== void 0 ? _a : 3000);
}
bootstrap();
