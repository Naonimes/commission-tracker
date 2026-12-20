import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from '../dist/app.module.js';
import { configureApp } from '../dist/app.setup.js';

const server = express();
let isInitialized = false;

async function bootstrapServer() {
  if (!isInitialized) {
    const app = await NestFactory.create(
      AppModule,
      new ExpressAdapter(server),
    );
    configureApp(app);
    await app.init();
    isInitialized = true;
  }
  return server;
}

export default async function handler(req, res) {
  const appServer = await bootstrapServer();
  return appServer(req, res);
}
