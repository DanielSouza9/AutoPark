package com.autopark.autopark.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.autopark.autopark.dto.EntradaVeiculoRequest;
import com.autopark.autopark.model.Carro;
import com.autopark.autopark.model.Motocicleta;
import com.autopark.autopark.model.Ticket;
import com.autopark.autopark.model.Veiculo;
import com.autopark.autopark.service.EstacionamentoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/estacionamento")
public class EstacionamentoController {

    private final EstacionamentoService service;

    public EstacionamentoController(EstacionamentoService service) {
        this.service = service;
    }

    // Registrar entrada
    @PostMapping("/entrada")
    public ResponseEntity<Ticket> registrarEntrada(
            @Valid @RequestBody EntradaVeiculoRequest dados) {

        Veiculo veiculo;

        switch (dados.tipo().toLowerCase()) {

            case "carro":
                veiculo = new Carro(
                    dados.placa(),
                    dados.marca(),
                    dados.modelo()
                );
                break;

            case "motocicleta":
                veiculo = new Motocicleta(
                    dados.placa(),
                    dados.marca(),
                    dados.modelo()
                );
                break;

            default:
                throw new IllegalArgumentException(
                    "Tipo de veículo inválido."
                );
        }

        Ticket ticket = service.registrarEntrada(veiculo);

        return ResponseEntity.status(HttpStatus.CREATED).body(ticket);
    }

    // Listar veículos estacionados
    @GetMapping("/veiculos")
    public List<Ticket> listarVeiculos() {
        return service.listarVeiculosEstacionados();
    }

    // Listar todos os tickets
    @GetMapping("/tickets")
    public List<Ticket> listarTickets() {
        return service.listarTickets();
    }

    @GetMapping("/vagas")
    public Map<String, Integer> consultarVagas() {
        return Map.of(
        "capacidadeTotal", service.getCapacidade(),
        "vagasDisponiveis", service.vagasDisponiveis()
    );
}

    // Registrar saída
    @PostMapping("/saida/{placa}")
    public Ticket registrarSaida(@PathVariable String placa) {
        return service.registrarSaida(placa);
    }

    // Tratar erros de regras de negócio
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> tratarErro(
            IllegalArgumentException erro) {

        return ResponseEntity
                .badRequest()
                .body(Map.of("erro", erro.getMessage()));
    }
}