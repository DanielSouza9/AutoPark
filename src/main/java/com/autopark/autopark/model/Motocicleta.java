package com.autopark.autopark.model;


public class Motocicleta extends Veiculo {


    public Motocicleta(String placa, String marca, String modelo) {
        super(placa, marca, modelo);
    }

    @Override
    public double calcularTarifa() {
        return 5.00;
    }
}
