package com.autopark.autopark.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record EntradaVeiculoRequest(

    @NotBlank(message = "O tipo do veículo é obrigatório.")
    @Pattern(
        regexp = "(?i)^(carro|motocicleta)$",
        message = "O tipo deve ser carro ou motocicleta."
    )
    String tipo,

    @NotBlank(message = "A placa é obrigatória.")
    @Pattern(
        regexp = "(?i)^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$",
        message = "A placa deve seguir o padrão ABC1234 ou ABC1D23."
    )
    String placa,

    @NotBlank(message = "A marca é obrigatória.")
    @Size(max = 50, message = "A marca deve ter no máximo 50 caracteres.")
    String marca,

    @NotBlank(message = "O modelo é obrigatório.")
    @Size(max = 50, message = "O modelo deve ter no máximo 50 caracteres.")
    String modelo

) {
}