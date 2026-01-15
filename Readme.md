# 📋 Organiza Listas

**Organiza Listas** é uma ferramenta web moderna e performática para **formatar**, **comparar** e **analisar listas grandes** (até 50.000+ itens) sem travar a interface do navegador.

O projeto foi pensado para uso **corporativo e técnico**, facilitando tarefas comuns como:

* Preparar listas para consultas (SQL, filtros, validações)
* Comparar listas grandes
* Identificar duplicados
* Padronizar formatação

Publicável diretamente no **GitHub Pages** e utilizável como **PWA**.

---

## 🚀 Funcionalidades

### 🔹 Modos de Operação

* **Comparar Listas**

  * Identifica itens encontrados e não encontrados
  * Remove duplicados automaticamente
  * Gera saída formatada em blocos

* **Somente Formatador**

  * Recebe uma lista
  * Normaliza os valores
  * Formata conforme regras definidas

* **Checar Duplicados**

  * Identifica valores repetidos
  * Informa quantidade de ocorrências

---

### 🔹 Recursos Avançados

* ⚡ **Web Worker** (processa 50k+ itens sem travar a UI)
* ⏳ **Barra de progresso** com **estimativa de tempo restante (ETA)**
* 🛑 **Cancelar processamento** a qualquer momento
* 🌙 **Tema claro / escuro**
* 📋 **Copiar resultado para clipboard**
* 📱 **PWA** (instalável e funcional offline)

---

## 🧠 Regras de Formatação

* Remove automaticamente aspas simples `'` ou duplas `"` da entrada
* Aplica apenas o tipo de aspas selecionado na saída
* Suporta listas separadas por:

  * Vírgula
  * Espaço
  * Quebra de linha

### Exemplo

**Entrada:**

```
'80080047',
"80080048",
80080049
```

**Saída (sem aspas):**

```
80080047,
80080048,
80080049
```

**Saída (aspas duplas):**

```
"80080047",
"80080048",
"80080049"
```

---

## 🧱 Arquitetura do Projeto

```text
index.html         → Interface do usuário
styles.css         → Estilos visuais
main.js            → Controle da aplicação e UI
worker.js          → Processamento pesado (Web Worker)
manifest.json      → Configuração PWA
service-worker.js  → Cache e offline
```

### Separação de responsabilidades

* **UI (HTML/CSS)** → Entrada e exibição
* **main.js** → Orquestração e estado
* **worker.js** → Processamento intensivo

---

## ⚙️ Performance

* Processamento incremental em *chunks*
* Estruturas otimizadas (`Set`, `Map`)
* Deduplicação automática
* Limite seguro para grandes volumes

---

## 🧪 Validações

* Entrada vazia
* Remoção de espaços e caracteres inválidos
* Normalização de aspas
* Cancelamento seguro

---

## 📲 Publicação no GitHub Pages

1. Crie um repositório chamado:

   ```
   organiza-listas
   ```

2. Suba os arquivos do projeto

3. Vá em **Settings → Pages**

   * Branch: `main`
   * Folder: `/root`

4. Acesse:

   ```
   https://SEU_USUARIO.github.io/organiza-listas/
   ```

---

## 🧩 Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES2023+)
* Web Workers
* Bootstrap 5
* PWA

---

## 🔮 Possíveis Evoluções

* Exportação automática para `.txt`
* Histórico de execuções
* Upload seguro de arquivos
* Versão CLI (.NET)
* Testes automatizados

---

## 📄 Licença

MIT License

---

> **Organiza Listas** — Simples, rápido e confiável para quem trabalha com listas grandes todos os dias.
