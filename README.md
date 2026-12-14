# 🚗 AutoPark

Sistema de gerenciamento de estacionamento desenvolvido em Java com Spring Boot, aplicando os principais conceitos de Programação Orientada a Objetos (POO).

O AutoPark permite registrar a entrada e saída de veículos, consultar veículos estacionados, visualizar o histórico de movimentações e acompanhar a disponibilidade de vagas.

## 🛠️ Tecnologias utilizadas

- Java 25
- Spring Boot
- Maven
- Spring Web
- Bean Validation
- API REST
- Git e GitHub

## 📚 Conceitos de POO aplicados

O projeto utiliza os seguintes conceitos de Programação Orientada a Objetos:

- **Encapsulamento:** atributos privados e métodos de acesso para controlar os dados dos objetos.
- **Herança:** as classes `Carro` e `Motocicleta` herdam características da classe `Veiculo`.
- **Polimorfismo:** cada tipo de veículo implementa seu próprio cálculo de tarifa.
- **Abstração:** a classe `Veiculo` define características e comportamentos comuns aos veículos.
- **Interfaces:** a interface `Tarifavel` estabelece um contrato para o cálculo de tarifas.

## ⚙️ Funcionalidades

- Registrar a entrada de carros e motocicletas.
- Registrar a saída de veículos.
- Consultar os veículos atualmente estacionados.
- Consultar o histórico de tickets.
- Consultar a capacidade total e a quantidade de vagas disponíveis.
- Impedir o cadastro de veículos com placas já estacionadas.
- Impedir novas entradas quando o estacionamento estiver cheio.
- Validar os dados enviados nas requisições.

## 📁 Estrutura do projeto

```text
autopark/
├── src/
│   └── main/
│       ├── java/com/autopark/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── exception/
│       │   ├── model/
│       │   ├── repository/
│       │   ├── service/
│       │   └── AutoParkApplication.java
│       └── resources/
│           └── application.properties
├── .mvn/
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## 💻 Como executar o projeto

### Pré-requisitos

Antes de executar, é necessário ter instalado:

- JDK 25 ou compatível com a configuração do projeto.
- Git (opcional, para clonar o repositório).

O Maven não precisa ser instalado separadamente, pois o projeto utiliza Maven Wrapper.

### 1. Clonar o repositório

```bash
git clone https://github.com/DanielSouza9/AutoPark.git
```

Entre na pasta do projeto:

```bash
cd autopark
```

**Observação:** execute os comandos na pasta que contém o arquivo `pom.xml`.

### 2. Executar a aplicação

No Windows, utilizando PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

No Linux ou macOS:

```bash
./mvnw spring-boot:run
```

Aguarde a inicialização do Spring Boot.

A aplicação estará disponível em:

```text
http://localhost:8080
```

## 🧪 Como testar a API

Os testes podem ser realizados utilizando PowerShell, cURL, Postman ou outra ferramenta capaz de enviar requisições HTTP.

A URL base da API é:

```text
http://localhost:8080/api/estacionamento
```

### 1. Consultar vagas disponíveis

**Método:** GET

```http
GET /api/estacionamento/vagas
```

Exemplo:

```text
http://localhost:8080/api/estacionamento/vagas
```

Retorno esperado:

```json
{
  "capacidadeTotal": 20,
  "vagasDisponiveis": 20
}
```

### 2. Registrar entrada de um carro

**Método:** POST

```http
POST /api/estacionamento/entrada
```

Corpo da requisição:

```json
{
  "tipo": "carro",
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla"
}
```

### 3. Registrar entrada de uma motocicleta

**Método:** POST

```http
POST /api/estacionamento/entrada
```

Corpo da requisição:

```json
{
  "tipo": "motocicleta",
  "placa": "XYZ1A23",
  "marca": "Honda",
  "modelo": "CG 160"
}
```

### 4. Consultar veículos estacionados

**Método:** GET

```http
GET /api/estacionamento/veiculos
```

Retorna os tickets dos veículos que ainda não registraram saída.

### 5. Consultar histórico de tickets

**Método:** GET

```http
GET /api/estacionamento/tickets
```

Retorna os tickets registrados, incluindo aqueles que já possuem horário de saída.

### 6. Registrar saída de um veículo

**Método:** POST

```http
POST /api/estacionamento/saida/{placa}
```

Exemplo:

```text
http://localhost:8080/api/estacionamento/saida/ABC1234
```

A operação registra o horário de saída e calcula a tarifa correspondente ao tipo de veículo.

## 🖥️ Testando pelo PowerShell

Para registrar um veículo, abra um segundo terminal enquanto a aplicação estiver executando.

Exemplo de cadastro de um carro:

```powershell
$body = @{
    tipo = "carro"
    placa = "ABC1234"
    marca = "Toyota"
    modelo = "Corolla"
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
    -Uri "http://localhost:8080/api/estacionamento/entrada" `
    -ContentType "application/json" `
    -Body $body
```

Para consultar os veículos estacionados:

```powershell
Invoke-RestMethod -Method Get `
    -Uri "http://localhost:8080/api/estacionamento/veiculos"
```

Para consultar as vagas:

```powershell
Invoke-RestMethod -Method Get `
    -Uri "http://localhost:8080/api/estacionamento/vagas"
```

Para registrar a saída:

```powershell
Invoke-RestMethod -Method Post `
    -Uri "http://localhost:8080/api/estacionamento/saida/ABC1234"
```

## ⚠️ Observações importantes

- O estacionamento possui capacidade inicial de 20 veículos.
- As tarifas são fixas nesta versão: R$ 10,00 para carros e R$ 5,00 para motocicletas.
- Os dados são armazenados temporariamente em memória, utilizando uma lista (`ArrayList`).
- Ao reiniciar a aplicação, os registros são perdidos, pois ainda não existe integração com banco de dados.
- As requisições de entrada possuem validação de campos obrigatórios e formato de placa.

## 🎯 Objetivo acadêmico

Este projeto foi desenvolvido com o objetivo de aplicar, na prática, os conceitos de Programação Orientada a Objetos utilizando Java, além de explorar a criação de APIs REST com Spring Boot.

O desenvolvimento permitiu trabalhar com organização em camadas, modelagem de classes, regras de negócio, validação de dados e comunicação HTTP.