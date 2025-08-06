# CodeceptJS Web BDD

Projeto de automação de testes usando CodeceptJS com Gherkin (BDD).

## Instalação

```bash
npm install
```

## Execução dos Testes

```bash
# Executar todos os testes
npm test

# Executar teste dry-run (sem execução real)
npm run test:dry

# Verificar configuração
npm run test:check

# Executar apenas features
npm run test:feature

# Ver passos disponíveis
npm run steps
```

## Estrutura do Projeto

- `features/` - Arquivos .feature com cenários BDD
- `step_definitions/` - Implementação dos passos
- `codecept.conf.js` - Configuração do CodeceptJS
- `output/` - Relatórios e screenshots dos testes

## Configuração

O projeto está configurado para:
- Browser: Chrome
- URL base: https://automationpratice.com.br/
- Screenshots em caso de falha
- Plugins: tryTo, retryFailedStep, retryTo, eachElement
