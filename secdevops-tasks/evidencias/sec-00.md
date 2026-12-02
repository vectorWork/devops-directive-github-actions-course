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

1. El input mantiene los valores boolenos como boleanos, mientras que el github.event.input no ("github.event.inputs es parte del payload del evento, y solo el evento workflow_dispatch lo trae, con todo convertido a string. inputs es un contexto propio que funciona igual en workflow_dispatch y en workflow_call y respeta los tipos. Por eso uso siempre inputs.")
2. Porque se evita que se injecte codigo malicioso , que puede ser incertado por el input (dices qué evita env:, pero no por qué ocurre la inyección. La frase que buscan es: "${{ }} se reemplaza como texto antes de que el shell ejecute el script, así que el valor del input termina siendo parte del código. Con env:, el valor llega como una variable y el shell lo trata como dato." Lo vas a practicar a fondo en SEC-08)
3. Este se puede agregar información en formato md para que sea leído por el equipo muy útil para resumir que se hace en el workflow(agrega el para qué concreto en un equipo: resultados de tests, hallazgos de escaneo o la URL del deploy, sin tener que leer los logs.)
