package com.autopark.autopark.model;


public class Carro extends Veiculo {
    public Carro(String placa, String marca, String modelo) {
        super(placa, marca, modelo);
    }

    @Override
    public double calcularTarifa() {
        return 10.00;
    }
}
