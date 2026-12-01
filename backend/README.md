# Backend — Node.js + Express + MySQL

Substitui o `json-server` por uma API real com MySQL.

## Pré-requisitos

- Node.js instalado
- MySQL rodando (local ou Docker)

## 1. Criar o banco e as tabelas

No MySQL, execute o script:

```bash
mysql -u root -p < db/schema.sql
```

Isso cria o banco `dsw2_atividade_4bim` com as tabelas `newsletter` e `produtos` e insere dados de exemplo.

## 2. Configurar variáveis de ambiente

Copie o exemplo e ajuste a senha:

```bash
cp .env.example .env
```

Edite `.env` com suas credenciais do MySQL.

## 3. Instalar dependências

```bash
npm install
```

## 4. Rodar o servidor

```bash
npm run dev
```

O backend ficará disponível em `http://localhost:3000`.

## Endpoints

| Método | Caminho | Descrição |
|--------|---------|-----------|
| GET | `/newsletter` | Lista inscrições |
| POST | `/newsletter` | Cadastra e-mail |
| GET | `/produtos` | Lista produtos |
| GET | `/produtos/:id` | Detalhe de um produto |
| POST | `/produtos` | Cadastra produto |
| PUT | `/produtos/:id` | Atualiza produto |
| DELETE | `/produtos/:id` | Remove produto |

O frontend já está configurado para consumir `http://localhost:3000` (veja `frontend/src/lib/api.js`), então basta subir ambos e usar normalmente.
