'use strict'; // Fuerza al navegador a ejecutar el código bajo reglas estrictas de desarrollo, ayudando a evitar errores de sintaxis comunes.

// El evento 'load' garantiza que el código JavaScript se ejecute únicamente cuando todo el HTML, imágenes y estilos de la página se hayan cargado por completo en el navegador.
window.addEventListener('load', function() {

    // =========================================================================
    // 1. EVENTO RATÓN: CAMBIO DE COLOR EN NOMBRE (JUAN CARLOS DÍAZ)
    // =========================================================================
    // Capturamos el elemento con el ID '#nombre-juan' usando el selector de JavaScript.
    var nombreJuan = document.querySelector("#nombre-juan");
    
    // Verificamos que el elemento exista en la página antes de aplicarle los listeners para prevenir errores en consola.
    if (nombreJuan) {
        // EVENTO 'mouseover': Se activa cuando el puntero del ratón ingresa en el área del texto.
        nombreJuan.addEventListener('mouseover', function() {
            // Cambiamos el color de la fuente directamente usando estilos en línea (Amarillo Dorado Bootstrap).
            nombreJuan.style.color = "#ffc107"; 
        });

        // EVENTO 'mouseout': Se activa cuando el puntero del ratón sale del área del texto.
        nombreJuan.addEventListener('mouseout', function() {
            // Limpiamos la propiedad color para que vuelva a adoptar el estilo original por defecto de la página.
            nombreJuan.style.color = ""; 
        });
    }

    // =========================================================================
    // 2. EVENTO RATÓN: CAMBIO DE FONDO EN SECCIÓN "SOBRE MÍ"
    // =========================================================================
    // Capturamos la sección completa del perfil profesional usando su ID.
    var seccionPerfil = document.querySelector("#perfil");
    
    if (seccionPerfil) {
        // Al entrar al área de "Sobre Mí", el fondo cambia a un gris oscuro metálico para destacar.
        seccionPerfil.addEventListener('mouseover', function() {
            seccionPerfil.style.backgroundColor = "#1e293b"; 
        });

        // Al salir del área de "Sobre Mí", limpiamos el estilo para recuperar el color de fondo original de Bootstrap.
        seccionPerfil.addEventListener('mouseout', function() {
            seccionPerfil.style.backgroundColor = ""; 
        });
    }

    // =========================================================================
    // 3. EVENTO RATÓN: CAMBIO DE COLOR EN TARJETAS DE "HABILIDADES TÉCNICAS"
    // =========================================================================
    // .querySelectorAll() captura todos los elementos que compartan la clase '.skill-card' y los agrupa en una lista.
    var tarjetasHabilidades = document.querySelectorAll(".skill-card");

    // Recorremos las tarjetas una a una usando un bucle tradicional (ideal para comprender la iteración).
    for (var i = 0; i < tarjetasHabilidades.length; i++) {
        var tarjetaSkill = tarjetasHabilidades[i];

        // Cambiar el fondo a azul Bootstrap y las letras a color blanco al pasar el mouse por encima.
        tarjetaSkill.addEventListener('mouseover', function() {
            this.style.backgroundColor = "#0d6efd"; // Azul primario
            this.style.color = "#ffffff";           // Letras blancas
        });

        // Restaurar el estado original al retirar el ratón de la tarjeta.
        tarjetaSkill.addEventListener('mouseout', function() {
            this.style.backgroundColor = ""; 
            this.style.color = ""; 
        });
    }

    // =========================================================================
    // 4. EVENTO RATÓN: CAMBIO DE COLOR EN CUADROS DE "EXPERIENCIA"
    // =========================================================================
    // Seleccionamos todos los bloques de experiencia por su clase '.exp-card'.
    var tarjetasExperiencia = document.querySelectorAll(".exp-card");

    // Usamos el método .forEach() para recorrer cada bloque y aplicarle el evento de forma compacta y moderna.
    tarjetasExperiencia.forEach(function(tarjetaExp) {
        // Al colocar el cursor sobre un cuadro, se ilumina con un tono gris carbón elegante.
        tarjetaExp.addEventListener('mouseover', function() {
            tarjetaExp.style.backgroundColor = "#212529"; 
        });

        // Al retirar el cursor, se limpia la propiedad para restablecer el estilo original.
        tarjetaExp.addEventListener('mouseout', function() {
            tarjetaExp.style.backgroundColor = ""; 
        });
    });

    // =========================================================================
    // 5. EVENTO RATÓN: CAMBIO DE COLOR EN CUADROS DE "FORMACIÓN ACADÉMICA"
    // =========================================================================
    // Seleccionamos las tarjetas académicas usando la clase '.edu-card'.
    var tarjetasEducacion = document.querySelectorAll(".edu-card");

    tarjetasEducacion.forEach(function(tarjetaEdu) {
        // Al pasar el mouse, cambia a un tono verde oscuro agradable que simboliza aprendizaje y crecimiento.
        tarjetaEdu.addEventListener('mouseover', function() {
            tarjetaEdu.style.backgroundColor = "#0f3d26"; 
        });

        // Retorna al color base del tema al salir.
        tarjetaEdu.addEventListener('mouseout', function() {
            tarjetaEdu.style.backgroundColor = ""; 
        });
    });

    // =========================================================================
    // 6. CÓDIGO DE FECHA Y HORA ACTUAL (WIDGET DINÁMICO EN TIEMPO REAL)
    // =========================================================================
    // Capturamos el div contenedor del widget por su ID único.
    var widgetFecha = document.querySelector("#widget-fecha");
    
    if (widgetFecha) {
        // Creamos una función interna para que el navegador pueda calcular la hora en cualquier momento.
        function actualizarReloj() {
            // Instanciamos el objeto Date para obtener la fecha y hora actual del sistema local.
            var fecha = new Date();

            var year = fecha.getFullYear();     // Obtiene el año de cuatro dígitos (ej: 2026).
            var mes = fecha.getMonth() + 1;     // getMonth() devuelve un índice de 0 a 11. Sumamos 1 para obtener meses del 1 al 12.
            var dia = fecha.getDate();          // Obtiene el número del día actual del mes.
            var hora = fecha.getHours();        // Obtiene la hora actual (formato de 24 horas).
            var minutos = fecha.getMinutes();    // Obtiene los minutos actuales.
            var segundos = fecha.getSeconds();  // Obtiene los segundos actuales (clave para dar dinamismo).

            // Lógica estética: Agregamos un cero delante si los valores son inferiores a 10 (ej: muestra "05" en vez de "5").
            if (minutos < 10) {
                minutos = "0" + minutos;
            }
            if (segundos < 10) {
                segundos = "0" + segundos;
            }
            if (mes < 10) {
                mes = "0" + mes;
            }
            if (dia < 10) {
                dia = "0" + dia;
            }

            // Estructuramos la salida HTML utilizando plantillas de texto dinámicas (Template Literals).
            // Usamos clases nativas de Bootstrap 5 para el formateo de colores y textos.
            var textoHora = `
                <p class="text-info fw-bold mb-1"><i class="bi bi-clock-history"></i> Fecha / Hora en vivo:</p>
                <div class="text-secondary">Fecha: <span class="text-white fw-semibold">${dia} ${mes} ${year}</span></div>
                <div class="text-secondary">Hora: <span class="text-info fw-bold">${hora}:${minutos}:${segundos}</span></div>
            `;

            // Insertamos el código de marcado estructurado dentro de nuestro nodo contenedor.
            widgetFecha.innerHTML = textoHora;
        }

        // 1. Ejecutamos la función inmediatamente al cargar la página para evitar que el widget aparezca vacío durante el primer segundo.
        actualizarReloj();

        // 2. Usamos el temporizador nativo 'setInterval' para volver a ejecutar la función cada 1000 milisegundos (1 segundo).
        // De esta manera, el segundero "corre" activamente en tiempo real en la pantalla del usuario.
        setInterval(actualizarReloj, 1000);
    }

    // =========================================================================
    // 7. CERRAR MENÚ MÓVIL AUTOMÁTICAMENTE AL HACER CLIC EN UN ENLACE (CORRECCIÓN)
    // =========================================================================
    // 1. Capturamos todos los enlaces que están dentro del contenedor de la barra de navegación móvil.
    var enlacesMenu = document.querySelectorAll("#menuNavegacion .nav-link");
    // 2. Capturamos el contenedor colapsable que tiene la clase 'collapse' de Bootstrap.
    var menuColapsable = document.querySelector("#menuNavegacion");

    // Verificamos que ambos elementos existan en la página.
    if (enlacesMenu && menuColapsable) {
        // Recorremos cada uno de los enlaces con un bucle for o forEach.
        enlacesMenu.forEach(function(enlace) {
            // Asignamos el evento 'click' a cada enlace.
            enlace.addEventListener("click", function() {
                // Verificamos si el menú móvil está actualmente abierto (Bootstrap le añade la clase 'show' para mostrarlo).
                if (menuColapsable.classList.contains("show")) {
                    // Usamos la API oficial de Bootstrap 5 para obtener o crear la instancia del colapso de este menú.
                    var bootstrapCollapse = bootstrap.Collapse.getInstance(menuColapsable);
                    
                    // Si la instancia no existe, la inicializamos para poder controlarla.
                    if (!bootstrapCollapse) {
                        bootstrapCollapse = new bootstrap.Collapse(menuColapsable);
                    }
                    
                    // Ejecutamos el método .hide() para cerrar el menú de forma animada y suave.
                    bootstrapCollapse.hide();
                }
            });
        });
    }
});