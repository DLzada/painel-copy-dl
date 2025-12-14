# 🤖 CopyGenius - Assistente de Marketing com IA

![Project Status](https://img.shields.io/badge/status-concluído-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

O **CopyGenius** é uma aplicação web Full Stack que utiliza Inteligência Artificial para gerar textos de marketing instantâneos. O projeto ajuda empreendedores e criadores de conteúdo a criar legendas para Instagram, Tweets e E-mails de vendas apenas fornecendo o nome e a descrição de um produto.

Este projeto foi desenvolvido para demonstrar a integração entre um Frontend moderno, um Backend em Node.js e APIs de IA de alta performance .

## 🚀 Tecnologias Utilizadas

### Frontend
* ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) **HTML5**: Estrutura semântica.
* ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) **CSS3**: Estilização responsiva e design limpo.
* ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) **JavaScript (Vanilla)**: Manipulação do DOM e consumo da API do Backend.

### Backend
* ![NodeJS](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white) **Node.js**: Ambiente de execução JavaScript.
* ![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white) **Express**: Framework para criação da API RESTful.
* **CORS**: Para gerenciamento de requisições entre origens diferentes.
* **Dotenv**: Para gerenciamento seguro de variáveis de ambiente.

### Inteligência Artificial
* ⚡ **Groq API**: Utilizada pela sua velocidade extrema de inferência.
* 🦙 **Modelo Llama 3.1**: Um dos modelos de código aberto mais avançados da Meta, rodando na infraestrutura da Groq.
* 📚 **OpenAI SDK**: Biblioteca client utilizada para conectar com a API da Groq (devido à compatibilidade).

---

## ⚙️ Arquitetura do Projeto

O projeto segue uma arquitetura cliente-servidor para garantir a segurança da Chave de API (API Key):

1.  **Frontend**: Coleta os dados do usuário e envia para o servidor local.
2.  **Backend (Proxy)**: Recebe a requisição, adiciona a API Key segura (armazenada no servidor) e monta o prompt.
3.  **IA (Groq)**: Processa o prompt e retorna os textos gerados.
4.  **Backend**: Recebe a resposta da IA e devolve para o Frontend exibir ao usuário.

---

## 🔧 Como Rodar o Projeto

### Pré-requisitos
* [Node.js](https://nodejs.org/) instalado.
* Uma chave de API da [Groq Cloud](https://console.groq.com/).

### Passo a Passo

1.  **Clone o repositório**
    ```bash
    git clone [https://github.com/SEU-USUARIO/copy-genius.git](https://github.com/SEU-USUARIO/copy-genius.git)
    cd copy-genius
    ```

2.  **Configure o Backend**
    Entre na pasta do backend e instale as dependências:
    ```bash
    cd backend
    npm install
    ```

3.  **Configure as Variáveis de Ambiente**
    Crie um arquivo chamado `.env` dentro da pasta `backend` e adicione sua chave:
    ```env
    GROQ_API_KEY=sua_chave_da_groq_aqui
    ```

4.  **Inicie o Servidor**
    ```bash
    node server.js
    ```
    *O terminal deve exibir: `🚀 Servidor backend rodando em http://localhost:3000`*

5.  **Acesse o Frontend**
    Abra o arquivo `index.html` (localizado na pasta raiz) diretamente no seu navegador ou use uma extensão como o "Live Server" do VS Code.

---

## 📸 Exemplo de Uso

**Entrada do Usuário:**
* *Produto:* Café Super Grão
* *Descrição:* Um café gourmet, 100% arábica, com notas de chocolate.

**Saída da IA:**
* Generação automática de 3 formatos de texto (Instagram, Twitter, Email) formatados e prontos para uso.

---

### 🖥️ Telas do Projeto

Aqui estão algumas capturas de tela do CopyGenius em funcionamento.

#### 1. Formulário de Entrada
A tela inicial onde o usuário insere o nome e a descrição do produto.

![Formulário de Entrada](./assets/image_1.png)

#### 2. Resultados Gerados
Os textos de marketing criados pela IA para Instagram, Twitter e E-mail.

![Resultados Gerados](./assets/image_2.png)

#### 3. Visão Geral da Aplicação
A página completa, mostrando o fluxo desde a entrada de dados até a exibição dos resultados.

![Visão Geral da Aplicação](./assets/image_3.png)


## 👨‍💻 Autor

Desenvolvido por **Daniel Luiz (Dois L)**
* [LinkedIn](https://www.linkedin.com/in/daniel-luiz1607)
* [GitHub](https://github.com/danielluiz07)

---