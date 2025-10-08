# dia-calc-front

### Стек технологий

В проекте используется следующий стек технологий:

- [TypeScript](https://www.typescriptlang.org/docs/)
- [React](https://react.dev/) (фреймворк)
- [React Router v.7](https://reactrouter.com/) (маршрутизация)
- [Vite](https://vite.dev/guide/) (сборщик проекта)
- [StyledComponents](https://styled-components.com/docs) (стилизация)
- [Axios](https://axios-http.com/docs/intro) + [TanStack](https://tanstack.com/query/latest/docs/framework/react/overview) (взаимодействие с бэком)
- [Ant Design](https://ant.design/) (ui-kit)
- [React Hook Form](https://www.react-hook-form.com/) + [Yup](https://www.npmjs.com/package/yup/v/1.0.0-alpha.3) (работа с формами и валидация)
- [date-fns](https://date-fns.org/docs/Getting-Started) (работа с датами)

#### Установка зависимсостей

```bash
npm i
```

#### Скрипты

`dev` - запуск проекта в режиме разработки
`build` - запуск сборки проекта, итоговая сборка будет размещена в каталоге `dist`
`lint` - проверка кода с помощью ESLint
`lint:fix` - автоматическое исправление ESLint ошибок
`format` - форматирование кода с помощью Prettier
`format:check` - проверка соответствия форматированию Prettier (без изменения файлов)
`preview` - превью проекта, позволяет протестировать сборку в том виде, в котором она будет работать на продакшене. Использует файлы из папки `dist`.

### Архитектура проекта

В проекте предполагается использование модульной структуры. Разделение на модули можно выполнять основываясь на доменах (`Domain Driven Design`) и принципе единственной ответственности (`Single-responsibility Principle`).

В директории `common` должен находиться код, не зависимый от какого-либо домена и который используется во всем приложении.

В директории `shared` должен находится код, не зависимый от какого-либо домена и который можно использовать повторно.

В директории `modules` должны находиться модули.

Ниже приведен пример структуры проекта и модулей:

```
└───src
    ├───common
    │   ├───containers
    │   ├───ui-kit
    │   └───index.ts
    ├───modules
    │   │
    │   └───main
    │       ├───api
    │       ├───components
    │       ├───constants
    │       ├───containers
    │       ├───helpers
    │       ├───hooks
    │       ├───types
    │       └───index.ts
    └───shared
         ├───assets
         ├───components
         ├───constants
         ├───containers
         ├───helpers
         ├───hooks
         ├───types
         ├───theme
         └───index.ts
```

Для экспорта компонентов из модулей необходимо использовать `public API`. Т.е. в корне модуля должен быть размещен файл index.ts, содержащий экспорты всего того, что можно использовать из этого модуля.

### Добавление нового модуля:

1. Создать директорию нового модуля.
2. Добавить путь в `paths` к новому модулю в `tsconfig.app.json`:

```json
"compilerOptions": {
    "paths": {
        ...
        "@newModule": ["newModule"],
    }
}
```

3. Добавить новый модуль в линтер, файл `eslint.config.js`:

```js
settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.ts', '.tsx'],
      },
      alias: {
        map: [
          ...
          ['@newModule', './src/modules/newModule'],
        ],
        extensions: ['.ts', '.js', '.tsx', '.json'],
      },
    },
  },
```

4. Настроить изоляцию модулей в файле `eslint.config.js`:

```js
rules: {
    'import-plugin/no-restricted-paths': [
      'error',
      {
        zones: [
          {
            target: ['./src/modules/module1'],
            from: ['./src/modules/module2'],
            message: 'Импорт из модуля module1 в module2 запрещен',
          },
        ],
      },
    ],
}
```

### Работа с запросами

Для создания запроса в БД необходимо использовать httpClient из `src/common/data-access/httpClient.ts`. В данном клиенте настроен axiosInstance.

### apiClient

`apiClient` - набор методов для выполнения HTTP-запросов. Определяется для каждого модуля отдельно в файле `src/modules/your-module/helpers/apiClient.ts`. У `apiClient` должен быть определен интерфейс, позволяющий в дальнейшем использовать другие реализации методов.

Пример:

```ts
import { httpClient } from '@common/data-access';

import { AuthRequestType, AuthApiClientType } from '../types';

const getAuth = async (request: AuthRequestType) => {
  const { data } = await httpClient.request<AuthRequestType>({
    url: `site/login`,
    method: 'POST',
    data: request,
  });

  return data;
};

export const apiClient: AuthApiClientType = { getAuth };
```
