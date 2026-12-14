package com.autopark.autopark.repository;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import com.autopark.autopark.model.Ticket;

@Repository
public class EstacionamentoRepository {

    private List<Ticket> tickets = new ArrayList<>();

    public void salvar(Ticket ticket) {
        tickets.add(ticket);
    }

    public List<Ticket> listarTodos() {
        return tickets;
    }

    public Ticket buscarPorPlaca(String placa) {

        for (Ticket ticket : tickets) {

            if (ticket.getVeiculo().getPlaca().equalsIgnoreCase(placa)
                    && ticket.getSaida() == null) {

                return ticket;
            }
        }

        return null;
    }
}