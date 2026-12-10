# ADR 0001: Monolito modular en vez de microservicios
## Contexto       (qué proyecto, qué equipo, qué tiempo)
Plataforma de gestion de asociaciones, tomando de referencia un grupo scout.
- Personas en el desarrollo del proyecto: 1.
- Tiempo: 2 meses, 4 horas al dia.
- Carga: casi ninguna
- Qué se quiere: que sirva para otras asociaciones reales sin reescribirlo
## Decisión       (qué elegimos)
Elijo un backend de nodejs dividido en modulos con fronteras claras y se despliega de una sola pieza, cada modulo tiene una serie de limitaciones
## Alternativas   (qué descartamos y por qué)
-Microservicios: inviable por tiempo a priori, se podrá reflexionar sobre añadirlos mas adelante si voy sobrado de tiempo
-Monolito sin estructura: dificil de mantener y propenso a errores por acumulacion, si escala, es imposible mantener cientos de lineas de codigo en un solo archivo
## Consecuencias  (qué ganamos y qué pagamos)
¿Qué ganamos?
Modularidad, podemos extraer modulos sin tener grandes errores en el proyecto
Escalabilidad, mas facil de escalar, solo es añadir y modificar modulos
Testeo mas facil y sencillo
Depuración mas sencilla
