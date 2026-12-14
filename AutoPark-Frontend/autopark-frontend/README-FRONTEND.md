# Frontend do AutoPark

Este pacote adiciona somente arquivos estáticos de interface. **Não altera classes, endpoints, regras ou configurações do backend.**

## Como instalar

1. Descompacte o arquivo.
2. Copie a pasta `static` para dentro de `src/main/resources/` do projeto AutoPark.
   - Se `src/main/resources/static` já existir, copie os arquivos e pastas para dentro dela, sem apagar arquivos existentes.
3. Inicie o backend como você já faz:
   ```powershell
   .\\mvnw.cmd spring-boot:run
   ```
4. Abra no navegador:
   `http://localhost:8080/`

## O que a tela integra

- `GET /api/estacionamento/vagas`
- `GET /api/estacionamento/veiculos`
- `GET /api/estacionamento/tickets`
- `POST /api/estacionamento/entrada`
- `POST /api/estacionamento/saida/{placa}`

A tela consulta os dados ao abrir e atualiza automaticamente a cada 15 segundos. Também há botão para atualizar manualmente.

## Importante

- Abra a interface por `http://localhost:8080/`, e não pelo Live Server. Assim, HTML e API usam a mesma origem e não é necessário habilitar CORS no backend.
- O frontend espera os nomes de campos do DTO de entrada: `tipo`, `placa`, `marca` e `modelo`.
- Os registros continuam armazenados em memória, conforme a implementação atual do backend. Reiniciar a aplicação limpa os dados.
- A tarifação continua sendo calculada pelo backend; a interface apenas exibe o valor retornado pelo ticket.
