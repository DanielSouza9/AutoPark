package com.autopark.autopark.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.autopark.autopark.model.Ticket;
import com.autopark.autopark.model.Veiculo;
import com.autopark.autopark.repository.EstacionamentoRepository;

@Service
public class EstacionamentoService {

    private final EstacionamentoRepository repository;

    private final int capacidade = 20;

    public EstacionamentoService(EstacionamentoRepository repository) {
        this.repository = repository;
    }

    public Ticket registrarEntrada(Veiculo veiculo) {

        if (repository.buscarPorPlaca(veiculo.getPlaca()) != null) {
            throw new IllegalArgumentException("Veículo já está estacionado.");
        }

        if (listarVeiculosEstacionados().size() >= capacidade) {
            throw new IllegalArgumentException("Estacionamento lotado.");
        }

        Ticket ticket = new Ticket(veiculo);

        repository.salvar(ticket);

        return ticket;
    }

    public List<Ticket> listarTickets() {
        return repository.listarTodos();
    }

    public List<Ticket> listarVeiculosEstacionados() {

        return repository.listarTodos()
                .stream()
                .filter(ticket -> ticket.getSaida() == null)
                .toList();
    }

    public Ticket registrarSaida(String placa) {

        Ticket ticket = repository.buscarPorPlaca(placa);

        if (ticket == null) {
            throw new IllegalArgumentException("Veículo não encontrado.");
        }

        ticket.registrarSaida();

        return ticket;
    }

    public int getCapacidade() {
        return capacidade;
    }

    public int vagasDisponiveis() {
        return capacidade - listarVeiculosEstacionados().size();
    }
}