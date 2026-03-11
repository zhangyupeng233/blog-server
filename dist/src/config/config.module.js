"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
function validateEnv(config) {
    const required = ['DATABASE_URL', 'JWT_SECRET'];
    for (const key of required) {
        if (!config[key] || String(config[key]).trim() === '') {
            throw new Error(`Missing or empty required env: ${key}`);
        }
    }
    return {
        ...config,
        port: parseInt(String(config['PORT'] || '3000'), 10),
        jwtSecret: config['JWT_SECRET'],
        jwtExpiresIn: config['JWT_EXPIRES_IN'] || '7d',
        nodeEnv: config['NODE_ENV'] || 'development',
    };
}
let ConfigModule = class ConfigModule {
};
exports.ConfigModule = ConfigModule;
exports.ConfigModule = ConfigModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validate: validateEnv,
            }),
        ],
    })
], ConfigModule);
//# sourceMappingURL=config.module.js.map