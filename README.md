# 💰 FinanJovem - Sistema de Controle Financeiro

**Controle Financeiro para Jovens Empreendedores**

Sistema completo de gestão financeira desenvolvido com React no frontend e Node.js no backend, focado em auxiliar jovens empreendedores no controle de receitas e despesas.

## 📌 Descrição do Projeto

Este projeto implementa um sistema CRUD completo para controle financeiro com:

1. **CREATE** (Criar) - Registrar novas transações financeiras (receitas e despesas)
2. **READ** (Ler) - Visualizar resumo financeiro, histórico e análises por categoria
3. **UPDATE** (Atualizar) - Editar transações existentes
4. **DELETE** (Deletar) - Remover transações do sistema

### 🎯 Objetivo
Transformar desafios em oportunidades através do controle financeiro, auxiliando jovens empreendedores a gerenciar suas finanças de forma eficiente e organizada.

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para Node.js
- **PostgreSQL** - Banco de dados relacional
- **Sequelize** - ORM para PostgreSQL
- **Docker** - Containerização do banco de dados
- **CORS** - Middleware para habilitar CORS
- **dotenv** - Gerenciamento de variáveis de ambiente

### Frontend
- **React** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool e dev server
- **Axios** - Cliente HTTP para requisições
- **CSS3** - Estilização moderna e responsiva

## 📋 Funcionalidades

### 💵 Gestão de Transações
- **Criar Transação**: Registrar receitas e despesas com descrição, valor, tipo, categoria, data e observações
- **Listar Transações**: Visualizar todas as transações ordenadas por data
- **Editar Transação**: Modificar informações de transações existentes
- **Excluir Transação**: Remover transações do sistema com confirmação

### 📊 Resumo Financeiro
- **Cards Informativos**: Visualização de total de receitas, despesas, saldo e quantidade de transações
- **Resumo por Categoria**: Análise detalhada de receitas e despesas agrupadas por categoria
- **Últimas Transações**: Visualização rápida das 5 transações mais recentes

### 🔍 Histórico e Filtros
- **Busca por Descrição**: Filtro de texto para encontrar transações específicas
- **Filtro por Tipo**: Visualizar apenas receitas, despesas ou ambas
- **Filtro por Categoria**: Agrupar transações por categorias específicas

### 📑 Categorias Disponíveis
- Venda de Produto
- Prestação de Serviço
- Investimento
- Matéria Prima
- Marketing
- Transporte
- Equipamentos
- Aluguel
- Internet/Telefone
- Doação
- Prêmio/Edital
- Outros

## 📁 Estrutura do Projeto

```
SysMod/
├── backend/
│   ├── config/
│   │   └── database.js                # Configuração PostgreSQL + Fallback
│   ├── controllers/
│   │   └── transacaoController.js     # Lógica CRUD e cálculos financeiros
│   ├── models/
│   │   └── Item.js                    # Model Transacao (Sequelize)
│   ├── routes/
│   │   └── itemRoutes.js              # Rotas da API
│   ├── services/
│   │   └── localStorageService.js     # Fallback JSON (sem banco)
│   ├── data/
│   │   └── transactions.json          # Dados em modo fallback
│   ├── .env                           # Variáveis de ambiente
│   ├── package.json
│   └── server.js                      # Servidor Express
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TransacaoForm.jsx      # Formulário de transações
│   │   │   ├── ResumoFinanceiro.jsx   # Dashboard financeiro
│   │   │   └── HistoricoTransacoes.jsx # Lista com filtros
│   │   ├── services/
│   │   │   └── api.js                 # Cliente HTTP (Axios)
│   │   ├── App.jsx                    # Componente principal + navegação
│   │   ├── App.css                    # Estilos completos
│   │   └── main.jsx                   # Ponto de entrada
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml                  # Container PostgreSQL
├── DIAGRAMAS.md                        # Diagramas UML (Mermaid)
├── FALLBACK.md                         # Documentação do fallback
├── PROJETO.md                          # Descrição acadêmica
└── README.md                           # Este arquivo
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

Certifique-se de ter instalado:
- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (para rodar o PostgreSQL)
- npm (geralmente vem com Node.js)

### 1. Iniciar o Banco de Dados PostgreSQL com Docker

```powershell
# Na raiz do projeto
cd c:\workspace\SysMod

# Iniciar o container PostgreSQL
docker-compose up -d

# Verificar se está rodando
docker-compose ps
```

### 2. Configurar e Executar o Backend

```powershell
# Navegar até a pasta do backend
cd c:\workspace\SysMod\backend
### 3. Configurar e Executar o Frontend

Abra um novo terminal:

# Executar o servidor (modo desenvolvimento)
npm run dev

# OU executar normalmente
npm start
```

O servidor estará rodando em: `http://localhost:5000`

### 2. Configurar e Executar o Frontend

Abra um novo terminal:

```powershell
# Navegar até a pasta do frontend
cd c:\workspace\SysMod\frontend

# Instalar dependências
npm install

# Executar o servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em: `http://localhost:3000`

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/items` | Criar nova transação |
| GET | `/items` | Listar todas as transações + resumo financeiro |
| GET | `/items/:id` | Buscar transação por ID |
| PUT | `/items/:id` | Atualizar transação |
| DELETE | `/items/:id` | Deletar transação |
| GET | `/items/resumo/categoria` | Obter resumo agrupado por categoria |

### Exemplo de Request Body (POST/PUT)

```json
{
  "descricao": "Venda de produto artesanal",
  "valor": 150.00,
  "tipo": "Receita",
  "categoria": "Venda de Produto",
  "data": "2025-12-04",
  "observacoes": "Primeira venda do mês"
}
```

### Exemplo de Response (GET /items)

```json
{
  "success": true,
  "count": 2,
  "resumo": {
    "totalReceitas": "2050.00",
    "totalDespesas": "800.00",
    "saldo": "1250.00"
  },
  "data": [
    {
      "id": 1,
      "descricao": "Venda de produto",
      "valor": "150.00",
      "tipo": "Receita",
      "categoria": "Venda de Produto",
      "data": "2025-12-04",
      "observacoes": "Primeira venda",
      "createdAt": "2025-12-04T10:30:00.000Z",
      "updatedAt": "2025-12-04T10:30:00.000Z"
    }
  ]
}
## 🔧 Configuração do Banco de Dados

O projeto usa PostgreSQL rodando em Docker. As configurações padrão são:

**Docker Compose** (`docker-compose.yml`):
- Imagem: `postgres:15-alpine`
- Porta: `5432`
- Usuário: `admin`
- Senha: `admin123`
- Banco: `crud_db`

**Backend** (`.env`):
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=admin
DB_PASSWORD=admin123
DB_NAME=crud_db
```

### Comandos Úteis do Docker

```powershell
# Iniciar container
docker-compose up -d

# Parar container
docker-compose down

# Ver logs
docker-compose logs -f postgres

# Parar e remover volumes (apaga dados)
docker-compose down -v
```🔧 Configuração do Banco de Dados

O projeto usa MongoDB. Por padrão, a conexão está configurada para:
## 📐 Modelagem UML

Diagramas completos disponíveis em [`DIAGRAMAS.md`](./DIAGRAMAS.md)

### Casos de Uso Principais
- Criar Transação
- Listar Transações
- Atualizar Transação
- Deletar Transação
- Visualizar Resumo Financeiro
- Filtrar Histórico

### Diagrama de Classes (Simplificado)

```
Transacao
-----------------------------
- id: INTEGER (PK)
- descricao: STRING
- valor: DECIMAL(10,2)
- tipo: ENUM('Receita', 'Despesa')
- categoria: STRING
- data: DATE
- observacoes: TEXT
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
-----------------------------
+ create()
+ findAll()
+ findByPk()
+ update()
+ destroy()
```

### Diagramas de Sequência
Todos os diagramas estão em formato **Mermaid** no arquivo [`DIAGRAMAS.md`](./DIAGRAMAS.md):
- Criar Transação
- Listar Transações (Resumo Financeiro)
- Atualizar Transação
- Deletar Transação
- Filtrar Histórico
## 🔄 Sistema de Fallback

O sistema possui um **fallback automático** que permite funcionar sem o PostgreSQL!

### Com Banco de Dados (Modo Normal)
```
✅ PostgreSQL conectado com sucesso!
✅ Tabelas sincronizadas!
```

### Sem Banco de Dados (Modo Fallback)
```
⚠️  Erro ao conectar ao PostgreSQL
🔄 Usando fallback: LocalStorage (JSON)
```

Neste modo, os dados são armazenados em `backend/data/transactions.json`

📖 Documentação completa do fallback em [`FALLBACK.md`](./FALLBACK.md)

## 🐛 Troubleshooting

### Erro de conexão com PostgreSQL
```powershell
# Verificar Docker
docker --version

# Verificar container
docker-compose ps

# Ver logs
docker-compose logs postgres

# Reiniciar container
docker-compose restart

# Recriar container
docker-compose down
docker-compose up -d
```

### Backend não inicia
```powershell
# Verificar se a porta 5000 está em uso
Get-NetTCPConnection -LocalPort 5000

# Parar processo na porta
$processId = (Get-NetTCPConnection -LocalPort 5000).OwningProcess
Stop-Process -Id $processId -Force
```

### Frontend não conecta ao Backend
- Verifique se o backend está rodando: `http://localhost:5000`
- Confirme a URL da API em `frontend/src/services/api.js`
- Verifique o console do navegador para erros CORS

### Dados não aparecem
- Verifique se há transações cadastradas
- Limpe o cache do navegador (Ctrl + Shift + R)
- Verifique o console do navegador para erros

### Docker não inicia
- Certifique-se que o Docker Desktop está rodando
- Verifique se a porta 5432 não está em uso por outro PostgreSQL
- Reinicie o Docker Desktop

## 📊 Regras de Negócio

1. **Valores**: Podem ser positivos ou negativos para ambos os tipos
2. **Despesas**: Sempre subtraem do saldo (usando valor absoluto)
3. **Receitas**: Sempre somam ao saldo
4. **Categorias**: Compartilhadas entre receitas e despesas
5. **Saldo**: Calculado como (Total Receitas - Total Despesas)
6. **Ordenação**: Transações ordenadas por data (mais recente primeiro)

## 🎨 Interface

### Páginas do Sistema
1. **📊 Resumo Financeiro** - Dashboard com cards, categorias e últimas transações
2. **➕ Nova Transação** - Formulário completo para cadastro/edição
3. **📋 Histórico** - Lista com filtros de busca, tipo e categoria

### Design
- Fundo verde gradiente temático
- Cards brancos com bordas e sombras
- Tipografia limpa e responsiva
- Layout otimizado para 1920x1080
- Responsivo para telas menores

## 👥 Informações do Projeto

- **Disciplina**: Análise e Modelagem de Sistemas
- **Instituição**: [Sua Instituição]
- **Período**: 2025.2
- **Tema**: Sistema de Controle Financeiro para Jovens Empreendedores

## 📚 Documentação Adicional

- [`DIAGRAMAS.md`](./DIAGRAMAS.md) - Diagramas UML completos em Mermaid
- [`FALLBACK.md`](./FALLBACK.md) - Sistema de fallback LocalStorage
- [`PROJETO.md`](./PROJETO.md) - Descrição acadêmica do projeto

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais.

---

**💰 FinanJovem** - Desenvolvido com ❤️ para a disciplina de Análise e Modelagem de Sistemas
