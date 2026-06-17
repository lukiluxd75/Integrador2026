package stepdefinitions;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;

public class GeneralSteps {

    // --- Login ---
    @Given("que el usuario se encuentra en la página de login")
    public void queElUsuarioSeEncuentraEnLaPaginaDeLogin() {
        System.out.println("Navegando a la página de login...");
    }

    @When("ingresa credenciales válidas")
    public void ingresaCredencialesValidas() {
        System.out.println("Ingresando usuario y contraseña...");
    }

    @And("hace clic en el botón de iniciar sesión")
    public void haceClicEnElBotonDeIniciarSesion() {
        System.out.println("Haciendo clic en login...");
    }

    @Then("debería ser redirigido al dashboard principal de la aplicación")
    public void deberiaSerRedirigidoAlDashboard() {
        System.out.println("Validando redirección al dashboard...");
    }

    // --- Mapa ---
    @Given("que el usuario accede al modulo de mapa")
    public void queElUsuarioAccedeAlModuloDeMapa() {
        System.out.println("Navegando al mapa...");
    }

    @When("el mapa termina de cargar completamente")
    public void elMapaTerminaDeCargarCompletamente() {
        System.out.println("Esperando carga de elementos del mapa...");
    }

    @Then("se deben mostrar los pines de ubicación por defecto en el área visible")
    public void seDebenMostrarLosPinesDeUbicacionPorDefecto() {
        System.out.println("Validando pines en el mapa...");
    }

    // --- Noticias ---
    @Given("que el usuario visita la sección de noticias")
    public void queElUsuarioVisitaLaSeccionDeNoticias() {
        System.out.println("Navegando a sección de noticias...");
    }

    @When("la página carga el feed de noticias")
    public void laPaginaCargaElFeedDeNoticias() {
        System.out.println("Cargando feed de noticias...");
    }

    @Then("se deben listar los últimos {int} artículos publicados con su titular")
    public void seDebenListarLosUltimosArticulosPublicadosConSuTitular(Integer cantidad) {
        System.out.println("Validando que se muestren " + cantidad + " artículos...");
    }

    // --- Contactos ---
    @Given("que el usuario está en la página de contactos")
    public void queElUsuarioEstaEnLaPaginaDeContactos() {
        System.out.println("Navegando a página de contactos...");
    }

    @When("llena el formulario de contacto con información válida")
    public void llenaElFormularioDeContactoConInformacionValida() {
        System.out.println("Llenando formulario...");
    }

    @And("envía el formulario")
    public void enviaElFormulario() {
        System.out.println("Enviando formulario...");
    }

    @Then("el sistema muestra un mensaje de confirmación de envío exitoso")
    public void elSistemaMuestraUnMensajeDeConfirmacionDeEnvioExitoso() {
        System.out.println("Validando mensaje de éxito...");
    }
}
