SEC-00
link-run Básico:
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/46470938885/job/142032295000
Link-run Completo:
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/46518242810/job/142199630143
Captura:
![Captura 1](./cap/sec-00/sec-00.png)
![Captura 2](./cap/sec-00/sec-00.2.png)
![Captura 3](./cap/sec-00/sec-00.3.png)
![Captura 4](./cap/sec-00/job_summary.png)
Desiciones:
1- Inclui dentro de un un solo job con unos steps, unom para imprimir varios valores , otro para el evento, que depende de una condición y el ultimo imprime el summary. De esta manera se logra tener todos los parametros requeridos para imprimirlos.
2- se usaron env dentro del job-summary para colocar los valores que serian impresos dentro de la tabla md, se colocaron aca porque de esta manera se testeo la funcionalidad de los env internos de un job, tambien se demuestra conocimiento de seguridad evitando el injection de comandos

Respuestas a las preguntas:

1. El input mantiene los valores boolenos como boleanos, mientras que el github.event.input no
2. Porque se evita que se injecte codigo malicioso , que puede ser incertado por el input
3. Este se puede agregar información en formato md para que sea leído por el equipo muy útil para resumir que se hace en el workflow
