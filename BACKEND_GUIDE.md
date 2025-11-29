# Руководство по Backend (NestJS)

Поскольку в браузере работает только Frontend часть, вот инструкция, как создать реальный Backend на NestJS для этого проекта.

## 1. Структура Монорепозитория
Создайте папку `apps`, перенесите текущий фронтенд в `apps/client`, а бэкенд создайте в `apps/api`.

```
/my-project
  /apps
    /client (React App)
    /api    (NestJS App)
```

## 2. Установка NestJS
В папке `apps`:
```bash
npm i -g @nestjs/cli
nest new api
```

## 3. Модуль Товаров (Products)
В `apps/api/src`:
```bash
nest g resource products
```

`products.service.ts` пример:
```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [/* Скопируйте данные из mockData.ts сюда */];

  findAll() {
    return this.