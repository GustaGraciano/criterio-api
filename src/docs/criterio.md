# 📄 Padrão de Critério de Aceite

Este documento define o padrão utilizado neste chat para criação de critérios de aceite.

---

## 🧩 Estrutura padrão

```txt
Template para o criterio de aceite
-----------------------------------------------
cha: XXXXXXX - Descricao do problema
⏳ Chamado do suporte, tipo: bug, sugestão ou migração.
🔄 Atualizações: xxx.exe
📎 Arquivos: [arquivos](link)

🛠️ Solução:
Descrição da solução implementada

🌐 Ambiente:
Descrição do ambiente envolvido (quando informado)

✅ Validações:
Validações que o QA deve realizar

🧪 Verificações e Teste
Mapa de testes para o QA:

Passo a passo detalhado

🔗 [suporte](https://app.pdvnet.com.br/app/Chamado/XXXXXXX)
📁 [pasta com arquivos](link)
```

---

## 📌 Regras importantes

### 📎 Arquivos

* Sempre utilizar o formato de link:

  * `[arquivos](link)`

### 🔗 Suporte

* Sempre montar o link do chamado usando o número do CHA:

  * `https://app.pdvnet.com.br/app/Chamado/{numero-do-cha}`
* Exemplo para o CHA `1234567`:

  * `[suporte](https://app.pdvnet.com.br/app/Chamado/1234567)`

### 🏷️ Prefixo do chamado

* Sempre usar o prefixo antes do número do chamado e seguido de dois-pontos.
* Utilizar o prefixo conforme o tipo informado:

  * Bug: `cha: 1234567 - Descrição do problema`
  * Sugestão: `sug: 1234567 - Descrição do problema`
  * Migração: `mig: 1234567 - Descrição do problema`

### 🔗 Links finais

* Sempre incluir:

  * Suporte
  * Pasta de arquivos
* **Não incluir link do Discord**

### 🛠️ Solução

* Deve ser clara e objetiva
* Explicar **causa + correção aplicada**

### 🌐 Ambiente

* Incluir esta seção após **Solução** e antes de **Validações**
* Utilizar somente as informações recebidas no campo Ambiente
* Omitir a seção quando o campo Ambiente não for informado

### ✅ Validações

* Devem ser diretas
* Focadas no comportamento esperado

### 🧪 Testes

* Sempre em formato de passo a passo
* Verbos no infinitivo (ex: *Acessar, Selecionar, Validar*)
* Evitar termos vagos
* Incluir exemplos quando necessário

### ⚠️ Observações

* Manter informações críticas do teste quando necessário (ex: códigos de produto, DOC, etc.)
* Incluir observações como:

  * uso de backup
  * necessidade de API

---

## 🎯 Boas práticas

* Evitar textos longos demais
* Ser técnico, mas claro
* Garantir que o QA consiga executar sem contexto adicional
* Sempre validar cenário real do problema

---

## 🧠 Padrão de emojis

| Seção        | Emoji |
| ------------ | ----- |
| Chamado      | ⏳     |
| Ambiente     | 🌐     |
| Atualizações | 🔄    |
| Arquivos     | 📎    |
| Solução      | 🛠️   |
| Validações   | ✅     |
| Testes       | 🧪    |
| Suporte      | 🔗    |
| Pasta        | 📁    |

---

## ✅ Resultado esperado

O critério de aceite deve:

* Explicar o problema
* Mostrar a solução
* Permitir validação clara
* Guiar o QA no teste

---

Se seguir esse padrão, o critério fica consistente, claro e reutilizável 🚀
