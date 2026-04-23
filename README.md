# Gym App Backend - DDD Architecture

Backend Node.js para aplicativo de academia focado em gestão de treinos e compartilhamento, utilizando Domain-Driven Design (DDD).

## Tecnologias

- **Node.js** com **Express**
- **TypeScript**
- **PostgreSQL** com **Prisma ORM**
- **JWT** para autenticação
- **bcrypt** para hash de senha
- **Zod** para validação

## Estrutura do Projeto (DDD)

```
src/
├── domain/                    # Camada de Domínio
│   ├── entities/              # Entidades de negócio
│   ├── value-objects/         # Objetos de valor
│   └── repositories/          # Interfaces dos repositórios
│
├── application/               # Camada de Aplicação
│   ├── use-cases/             # Casos de uso
│   └── dtos/                  # Data Transfer Objects
│
├── infrastructure/            # Camada de Infraestrutura
│   ├── database/              # Configuração do Prisma
│   ├── repositories/          # Implementações dos repositórios
│   └── auth/                  # Providers de autenticação
│
├── presentation/              # Camada de Apresentação
│   ├── controllers/           # Controllers da API
│   ├── routes/                # Rotas Express
│   └── middlewares/           # Middlewares
│
└── shared/                    # Código compartilhado
    ├── errors/                # Classes de erro
    └── utils/                 # Utilitários
```

## Instalação

```bash
# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Gerar cliente Prisma
pnpm prisma:generate

# Executar migrations
pnpm prisma:migrate

# Popular banco com dados de teste
pnpm seed
```

## Executando

```bash
# Desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Executar build
pnpm start
```

## API Endpoints

### Autenticação

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrar novo usuário |
| POST | `/api/auth/login` | Login de usuário |

### Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/users/me` | Obter perfil do usuário autenticado |

### Treinos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/workouts` | Criar novo treino |
| GET | `/api/workouts` | Listar treinos do usuário |
| PUT | `/api/workouts/:id` | Atualizar treino |
| DELETE | `/api/workouts/:id` | Deletar treino |
| POST | `/api/workouts/:id/clone` | Clonar treino |
| POST | `/api/workouts/:id/share` | Compartilhar treino |

### Exercícios

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/exercises` | Criar novo exercício |
| GET | `/api/exercises` | Listar exercícios |

### Performance

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/performance` | Registrar performance |
| GET | `/api/performance/history` | Histórico de performance |

## Regras de Negócio

### Usuários
- Email deve ser único
- Personal Trainer deve ter CREF válido (formato: XXXXXX-G/UF)

### Treinos
- Treino pertence a um único usuário
- Apenas treino original pode ser compartilhado
- Clone deve ser independente (não pode ser clonado novamente)

### Clonagem de Treinos
- Copia apenas estrutura (séries/repetições)
- **NÃO** copia cargas (cada usuário define sua própria progressão)
- Cria novo treino independente
- Incrementa contador de clones do treino original

## Exemplos de Uso

### Registrar Usuário

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "123456",
    "tipo": "ALUNO"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "123456"
  }'
```

### Criar Treino

```bash
curl -X POST http://localhost:3000/api/workouts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "nome": "Treino de Peito"
  }'
```

### Registrar Performance

```bash
curl -X POST http://localhost:3000/api/performance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "exerciseId": "UUID_DO_EXERCICIO",
    "carga": 80,
    "repeticoes": 10
  }'
```

## Credenciais de Teste (após seed)

- **Aluno:** joao@email.com / 123456
- **Personal:** maria@email.com / 123456
