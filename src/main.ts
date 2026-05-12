import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as path from 'path';
import { engine } from 'express-handlebars';
import { AppModule } from './app.module';
import { runLab4 } from './lab4/lab4.runner';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Setup views
  app.setBaseViewsDir(path.join(process.cwd(), 'views'));

  // Configure express-handlebars
  app.engine('hbs', engine({
    extname: 'hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(process.cwd(), 'views'),
    partialsDir: path.join(process.cwd(), 'views', 'partials'),
    helpers: {
      eq: (a: unknown, b: unknown) => a === b,
      statusBadge: (result: string) => {
        const map: Record<string, string> = {
          Passed: 'success',
          Failed: 'danger',
          Pending: 'warning',
        };
        return map[result] ?? 'light';
      },
      shortId: (id: string) => (id ? id.slice(0, 8) : ''),
      formatDate: (d: Date | string) => {
        if (!d) return '';
        const date = new Date(d);
        return date.toLocaleString('uk-UA');
      },
    },
  }));

  app.setViewEngine('hbs');

  // Run Lab4 - Strategy Pattern demonstration
  console.log('\n=====================================');
  console.log('🧪 Lab 4 - Strategy Pattern Demo');
  console.log('=====================================');
  await runLab4();
  console.log('=====================================\n');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


