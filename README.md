# Agendador

Aplicação de agendamento para barbearias. Os usuários podem buscar barbearias, ver os serviços oferecidos e reservar um horário após entrar com a conta Google.

## Funcionalidades

- Listagem e busca de barbearias por nome (`title`) ou serviço (`service`)
- Página de detalhes da barbearia com serviços e contatos
- Agendamento de horário com seleção de data e verificação de horários ocupados
- Autenticação com Google (NextAuth)
- Página "Meus agendamentos" (`/bookings`)

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, React Compiler) e React 19
- [Prisma 7](https://www.prisma.io) + PostgreSQL (`@prisma/adapter-pg`)
- [NextAuth v4](https://next-auth.js.org) com Google Provider e Prisma Adapter
- [Tailwind CSS v4](https://tailwindcss.com) e [shadcn/ui](https://ui.shadcn.com) (estilo `base-nova`, sobre `@base-ui/react`)
- react-hook-form, date-fns, sonner

## Pré-requisitos

- Node.js 20+
- Banco de dados PostgreSQL
- Credenciais OAuth do Google ([Google Cloud Console](https://console.cloud.google.com/apis/credentials))

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um arquivo `.env` na raiz com as variáveis:

   ```env
   DATABASE_URL="postgresql://usuario:senha@localhost:5432/agendador"
   GOOGLE_CLIENT_ID="seu-client-id"
   GOOGLE_CLIENT_SECRET="seu-client-secret"
   NEXTAUTH_SECRET="um-segredo-aleatorio"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. Aplique as migrações e gere o client do Prisma:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. (Opcional) Popule o banco com barbearias e serviços de exemplo:

   ```bash
   npx prisma db seed
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando               | Descrição                                   |
| --------------------- | ------------------------------------------- |
| `npm run dev`         | Servidor de desenvolvimento                 |
| `npm run build`       | Build de produção (também checa os tipos)   |
| `npm run start`       | Executa o build de produção                 |
| `npm run lint`        | ESLint em `app/`                            |
| `npm run lint:fix`    | ESLint com correção automática              |
| `npm run format`      | Prettier em `app/`                          |
| `npm run format-lint` | Lint com correção + formatação              |

## Estrutura do projeto

```
app/
├── _actions/      # Server Actions (createBooking, getDayBookings)
├── _components/   # Componentes compartilhados (ui/ = shadcn)
├── _lib/          # Prisma client, configuração do NextAuth, utilitários
├── _providers/    # Providers (AuthProvider)
├── api/auth/      # Rotas do NextAuth
├── barbershops/   # Listagem/busca e detalhes (/barbershops/[id])
├── bookings/      # Agendamentos do usuário
└── page.tsx       # Home
prisma/
├── schema.prisma  # Modelos
├── migrations/
├── seed.ts
└── generated/     # Client gerado (versionado)
```

Pastas iniciadas por `_` são privadas e não geram rotas.

## Convenções

- Alias `@/*` aponta para a raiz do repositório.
- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/) (validados via husky + `git-commit-msg-linter`).
- O pre-commit executa `eslint --fix` e `prettier --write` nos arquivos `.ts/.tsx` staged.
- Imagens remotas são permitidas apenas de `utfs.io` (`next.config.ts`).
