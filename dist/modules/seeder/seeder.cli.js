"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const seeder_module_1 = require("./seeder.module");
const seeder_service_1 = require("./services/seeder.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(seeder_module_1.SeederModule);
    try {
        const seederService = app.get(seeder_service_1.SeederService);
        console.log('Starting data seeding...');
        await seederService.generateAndSeedData(1000);
        const stats = await seederService.getStats();
        console.log('\n=== Seeding Complete ===');
        console.log(`Jobs created: ${stats.jobs}`);
        console.log(`Candidates created: ${stats.candidates}`);
        console.log(`Interviews created: ${stats.interviews}`);
    }
    catch (error) {
        console.error('Error during seeding:', error);
        process.exit(1);
    }
    await app.close();
    process.exit(0);
}
bootstrap();
//# sourceMappingURL=seeder.cli.js.map