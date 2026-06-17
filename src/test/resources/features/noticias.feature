Feature: Modulo Noticias
  Como visitante de la aplicación
  Quiero leer las últimas noticias
  Para estar informado de las novedades

  @external @noticias
  Scenario: Ver listado de noticias recientes
    Given que el usuario visita la sección de noticias
    When la página carga el feed de noticias
    Then se deben listar los últimos 5 artículos publicados con su titular
