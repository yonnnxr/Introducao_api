# API de Podcasts

Uma API simples para gerenciar e filtrar episódios de podcasts.

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

O servidor será iniciado na porta 3000 (ou na porta definida na variável de ambiente PORT).

## Endpoints

### GET /podcasts
Retorna todos os episódios de podcasts.

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "NomeEp": "Como Cuidar da Pele no Verão",
      "Capa": "https://exemplo.com/capa-verao.jpg",
      "Link": "https://youtube.com/watch?v=abc123",
      "VideoId": "abc123",
      "categoria": "[Beleza,Saude]"
    }
  ]
}
```

### GET /podcasts/filter?p={nome}
Filtra episódios por nome.

**Parâmetros:**
- `p`: Nome do episódio para filtrar

**Exemplo:**
```
GET /podcasts/filter?p=Exercícios
```

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "NomeEp": "Exercícios para Iniciantes",
      "Capa": "https://exemplo.com/capa-exercicios.jpg",
      "Link": "https://youtube.com/watch?v=ghi789",
      "VideoId": "ghi789",
      "categoria": "[Fitness,Saude]"
    }
  ]
}
```

## Estrutura do Projeto

```
src/
├── config.ts           # Configurações do servidor
├── server.ts           # Servidor HTTP principal
├── controllers/        # Controladores da API
├── services/          # Lógica de negócio
├── data/              # Dados e modelos
└── models/            # Definições de tipos
```

## Tecnologias

- Node.js
- TypeScript
- HTTP (nativo)
