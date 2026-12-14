package com.autopark.autopark.model;
import java.time.LocalDateTime;
public class Ticket {
    private Veiculo veiculo;
    private LocalDateTime entrada;
    private LocalDateTime saida;
    private double valor;

    public Ticket(Veiculo veiculo) {
        this.veiculo = veiculo;
        this.entrada = LocalDateTime.now();
    }

    public Veiculo getVeiculo() {
        return veiculo;
    }

    public LocalDateTime getEntrada() {
        return entrada;
    }

    public LocalDateTime getSaida() {
        return saida;
    }

    public double getValor() {
        return valor;
    }

    public void registrarSaida() {
        this.saida = LocalDateTime.now();
        this.valor = veiculo.calcularTarifa();
    }
}
 
