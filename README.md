# n8n App - Aplicação Completa de Automação

Aplicação completa do n8n para automação de workflows e integração de serviços.

## 📋 Pré-requisitos

- Node.js >= 18.10.0
- npm >= 9.0.0

## 🚀 Instalação

1. Clone ou baixe este repositório
2. Instale as dependências:

```bash
npm install
```

## 🎯 Como Usar

### Iniciar o n8n (modo normal)

```bash
npm start
```

Isso iniciará o n8n na porta padrão (5678). Acesse em: `http://localhost:5678`

### Iniciar o n8n com tunnel

Para acessar o n8n de forma externa usando tunnel:

```bash
npm run start:tunnel
```

Ou diretamente:

```bash
npx n8n start --tunnel
```

### Outros comandos

```bash
# Modo desenvolvimento
npm run dev

# Comando n8n direto
npm run n8n
```

## ⚙️ Configuração

1. O arquivo `.env` já foi criado automaticamente com as configurações recomendadas.

2. Se necessário, edite o arquivo `.env` com suas configurações personalizadas.

### Configurações Principais

- **N8N_PORT**: Porta do servidor (padrão: 5678)
- **N8N_HOST**: Host do servidor (padrão: localhost)
- **NODE_ENV**: Ambiente de execução (production/development)
- **TZ**: Timezone (padrão: America/Sao_Paulo)

### Configurações de Depreciação (já configuradas)

O arquivo `.env` já inclui as seguintes configurações para evitar avisos de depreciação:

- **DB_SQLITE_POOL_SIZE=5**: Pool de conexões SQLite (obrigatório)
- **N8N_RUNNERS_ENABLED=true**: Habilita task runners (obrigatório)
- **N8N_BLOCK_ENV_ACCESS_IN_NODE=false**: Permite acesso a variáveis de ambiente nos nós
- **N8N_GIT_NODE_DISABLE_BARE_REPOS=true**: Desabilita bare repositories por segurança

### Sobre a Licença

O aviso sobre licença SDK é normal para uso gratuito do n8n. Se você tiver uma licença comercial, adicione no `.env`:

```
N8N_LICENSE_CERT_PATH=/caminho/para/licenca.crt
N8N_LICENSE_KEY=chave_da_licenca
```

## 📁 Estrutura do Projeto

```
n8n/
├── index.js          # Script principal para iniciar o n8n
├── package.json      # Dependências e scripts
├── .env              # Configurações do ambiente (criado automaticamente)
├── env.example.txt   # Exemplo de configurações
├── .gitignore        # Arquivos ignorados pelo git
└── README.md         # Este arquivo
```

## 🔧 Funcionalidades

- ✅ Inicialização do n8n com um único comando
- ✅ Suporte a modo tunnel para acesso externo
- ✅ Configuração via variáveis de ambiente
- ✅ Tratamento de erros e sinais
- ✅ Logs informativos

## 📝 Notas

- Os dados do n8n são armazenados em `.n8n/` por padrão
- Para produção, considere usar um banco de dados PostgreSQL
- O modo tunnel cria uma URL pública temporária para acesso externo

## 🆘 Solução de Problemas

### Erro: "n8n não encontrado"

Certifique-se de que as dependências foram instaladas:

```bash
npm install
```

### Erro de porta em uso

Altere a porta no arquivo `.env`:

```
N8N_PORT=5679
```

### Problemas com tunnel

O modo tunnel requer conexão com a internet. Verifique sua conexão e tente novamente.

### Avisos de Depreciação

Se você ainda ver avisos de depreciação, certifique-se de que o arquivo `.env` existe e contém todas as configurações necessárias. Reinicie o n8n após modificar o `.env`.

### Avisos do npm durante instalação

Os avisos do npm sobre pacotes deprecados (como `rimraf`, `glob`, `lodash.get`, etc.) são normais e não afetam o funcionamento do n8n. Esses avisos vêm de dependências indiretas do n8n e serão corrigidos nas próximas versões.

### Erro: "n8n: not found" ou código 127

Este erro foi corrigido na versão atual do `index.js`. Se ainda ocorrer:

1. Certifique-se de que executou `npm install`
2. Tente usar os comandos diretos:
   ```bash
   npm run start:direct
   # ou
   npm run start:direct:tunnel
   ```

## 📚 Documentação

Para mais informações sobre o n8n, consulte:
- [Documentação oficial do n8n](https://docs.n8n.io/)
- [Comunidade n8n](https://community.n8n.io/)

## 📄 Licença

ISC

