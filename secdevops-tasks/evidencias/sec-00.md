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
1- Inclui dentro de un un solo job varios steps, cada step se dedica a imprimir parametros por separado. Esto con el objetivo de usar un solo runner , de esta manera se logra tener todos los parametros requeridos para imprimirlos.
2- se usaron env dentro del job-summary para colocar los valores que serian impresos dentro de la tabla md, se colocaron aca porque de esta manera se testeo la funcionalidad de los env internos de un job

Respuestas a las preguntas:

1. the value of github.events.inputs and inputs are identical execpt the inputs preserves the boolean values as booleans instead of converting them to strings.
2. that's because can inject malicius comands, in that case we need to use env, in my workflow I used it when verify the mativo value
3. the github_step_summary is so important because this we can add , details about what are doing in the job, the summary in unique for each step, the limit is 1MB
