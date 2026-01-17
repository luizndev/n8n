#!/usr/bin/env node

/**
 * Script para iniciar o n8n
 * Suporta modo normal e modo tunnel
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Verifica se o argumento --tunnel foi passado
const args = process.argv.slice(2);
const useTunnel = args.includes('--tunnel');

// Verifica se o n8n está instalado e encontra o binário
const nodeModulesPath = path.join(__dirname, 'node_modules');
const n8nPackagePath = path.join(nodeModulesPath, 'n8n');

if (!fs.existsSync(n8nPackagePath)) {
  console.error('❌ n8n não encontrado em node_modules');
  console.error('\n💡 Instale as dependências primeiro:');
  console.error('   npm install');
  process.exit(1);
}

// Encontra o binário do n8n
const n8nBinPath = path.join(nodeModulesPath, '.bin', 'n8n');
const n8nBinWin = n8nBinPath + '.cmd';
const n8nBinPs1 = n8nBinPath + '.ps1';

// Tenta encontrar o binário correto
let n8nCommand;
let n8nArgs = ['start'];

if (process.platform === 'win32') {
  // Windows: tenta .cmd, depois sem extensão
  if (fs.existsSync(n8nBinWin)) {
    n8nCommand = n8nBinWin;
  } else if (fs.existsSync(n8nBinPath)) {
    n8nCommand = n8nBinPath;
  } else {
    // Fallback: usa node para executar o binário diretamente
    const n8nMainPath = path.join(n8nPackagePath, 'dist', 'cli', 'main.js');
    if (fs.existsSync(n8nMainPath)) {
      n8nCommand = process.execPath; // node
      n8nArgs = [n8nMainPath, 'start'];
    } else {
      // Último recurso: tenta npx
      n8nCommand = 'npx';
      n8nArgs = ['n8n', 'start'];
    }
  }
} else {
  // Linux/Mac: verifica binário direto
  if (fs.existsSync(n8nBinPath)) {
    n8nCommand = n8nBinPath;
  } else {
    // Fallback: usa node para executar o binário diretamente
    const n8nMainPath = path.join(n8nPackagePath, 'dist', 'cli', 'main.js');
    if (fs.existsSync(n8nMainPath)) {
      n8nCommand = process.execPath; // node
      n8nArgs = [n8nMainPath, 'start'];
    } else {
      // Último recurso: tenta npx
      n8nCommand = 'npx';
      n8nArgs = ['n8n', 'start'];
    }
  }
}

if (useTunnel) {
  n8nArgs.push('--tunnel');
  console.log('🚀 Iniciando n8n com tunnel...');
} else {
  console.log('🚀 Iniciando n8n...');
}

// Inicia o processo n8n
const n8nProcess = spawn(n8nCommand, n8nArgs, {
  stdio: 'inherit',
  shell: false, // Corrige o aviso de segurança
  cwd: __dirname,
  env: process.env
});

// Tratamento de erros
n8nProcess.on('error', (error) => {
  console.error('❌ Erro ao iniciar n8n:', error.message);
  console.error('\n💡 Certifique-se de que o n8n está instalado:');
  console.error('   npm install');
  process.exit(1);
});

// Tratamento de saída
n8nProcess.on('exit', (code) => {
  if (code !== 0) {
    console.error(`\n❌ n8n encerrado com código ${code}`);
    process.exit(code);
  }
});

// Tratamento de sinais (Ctrl+C)
process.on('SIGINT', () => {
  console.log('\n\n⏹️  Encerrando n8n...');
  n8nProcess.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  n8nProcess.kill('SIGTERM');
  process.exit(0);
});

