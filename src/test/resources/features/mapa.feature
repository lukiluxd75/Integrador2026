Feature: Modulo Mapa
  Como usuario
  Quiero ver el mapa interactivo
  Para encontrar ubicaciones relevantes y puntos de interés

  @external @mapa
  Scenario: Carga inicial del mapa con puntos de interés
    Given que el usuario accede al modulo de mapa
    When el mapa termina de cargar completamente
    Then se deben mostrar los pines de ubicación por defecto en el área visible
