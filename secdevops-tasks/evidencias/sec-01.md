# sec-01

## Link-run:

#### Primera corrida:

https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/46879789172

#### segunda corrida:

<!-- merge realizado a main cambios realizados en apps/api-node/README.md -->

https://github.com/vectorWork/devops-directive-github-actions-course/pull/11

#### tercera corrida:

<!-- merge realizado a main cambios realizados en apps/api-golang/main.go -->

https://github.com/vectorWork/devops-directive-github-actions-course/pull/12

#### cuarta corrida:

<!-- merge realizado a main cambios realizados para test/sec01-node -->

run:
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/46964049901
pr:https://github.com/vectorWork/devops-directive-github-actions-course/pull/13

#### quinta corrida:

<!-- dos pushes seguidos en main para apps/api-node/no-opfile -->

run 1 del paso 5
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/47011425452
run 2 del paso 5
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/47011431655

#### quinta corrida:

<!-- Error del test example.test.js -->

run paso 6
https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/47013251235
pull del error paso 6
https://github.com/vectorWork/devops-directive-github-actions-course/pull/14

## Captura:

![Captura1](./secdevops-tasks/evidencias/cap/sec-01/resumen.png)
![Captura2](./secdevops-tasks/evidencias/cap/sec-01/parte-1-run.png)
![Captura3](./secdevops-tasks/evidencias/cap/sec-01/parte-2-run.png)
![Captura4](./secdevops-tasks/evidencias/cap/sec-01/parte-final-run.png)
![Captura5](./secdevops-tasks/evidencias/cap/sec-01/run-2.png)
![Captura6](./secdevops-tasks/evidencias/cap/sec-01/pr-11-readme.png)
![Captura7](./secdevops-tasks/evidencias/cap/sec-01/pr-12-main.go.png)
![Captura8](./secdevops-tasks/evidencias/cap/sec-01/lista-de-runs.png)
![Captura9](./secdevops-tasks/evidencias/cap/sec-01/error_de_test.png)

## Decisiones:

Se realizo un workflow que se ejecuta en tres triggers , pull_request ,push ambos solo a rama main y workflow_dispatch , solamente cuando se hacen cambios en la carpeta api-node execptuando los .md, se uso concurrency a nivel de workflow ya que se requiere aplicar para todo el flujo, en que se cancele cualquier workflow en ejecución de este mismo si no es en main.
Internamente en el job validar-cambios-node, este tiene un temporizador de 10 min en caso de que tome mas de eso , este se cancela, para facilitar la movilidad de la carpeta en el repositorio se uso defaults con el run de working-directory a ./apps/api-node , de esta manera cualquier step en este caso dos que requerian estar en la carpeta ya lo estarian,se clono e lrepositorio con la version de checkout v6.0.3 , para usar node se uso setup-node v5.0.0 ,tiene comentado el sefmento de cache con la la version 5.0.5 . Se verifica que los cambios realizados sean en la carpeta package-lock.json en caso de que algo cambie en esa carpeta se realiza nuevamente el cache, en la version de node se coloco el node-version-file, de esta manera se apunta el package.json del proyecto para que este use exactamente la version de node que estamos usando sin escribirlo manualmente.
en los run se usa npm ci porque este es más reproducible, verifica que package-lock.json y package.json sean los mismos si no este falla, este elimina el node_modules y lo crea de nuevo, este no reescribe el package-lock.json

## Respuestas a las preguntas:

1. Cuando se usan ambos el workflow se vuelve invalido, por esa razón si se quiere incluir y excluir se usa paths con patrones ! , el orden es el que indica que patron coincide

2. npm ci es optimo para ejecutarse en integridad continua porque ejecuta la instalación de dependencias desde el package.lock.json, al usar este, no tiene que confirmar árbol de dependencias, instala exactamente lo que se requiere, si no coincide el package.json con el package-lock.json este se cancela, crea de nuevo el node_modules después de borrarlo, no reescribe el package-lock.json agiliza todo el proceso de instalación de dependencias

3. Esto se debe a que los cambios que son subidos a main deben de tener su propio commit, se mantiene compeltamente controlado los cambios, y se puede vizualizar claramente todo el proceso.
   En el pr el último commit es el que importa, cancelarlo ahorra minutos. En main cada commit debe llevar su propio reultado, publicar artefactos, desplegar, cancelarlo deja commits sin validar o despliegues a medias
