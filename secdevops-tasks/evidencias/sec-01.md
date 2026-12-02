# sec-01

## Link-run:

#### Primera corrida:

https://github.com/vectorWork/devops-directive-github-actions-course/actions/runs/46879789172

#### Segunda corrida:

## Captura:

![Captura1](/secdevops-tasks/evidencias/cap/sec-01/resumen.png)
![Captura2](/secdevops-tasks/evidencias/cap/sec-01/parte-1-run.png)
![Captura3](/secdevops-tasks/evidencias/cap/sec-01/parte-2-run.png)
![Captura4](/secdevops-tasks/evidencias/cap/sec-01/parte-final-run.png)

## Decisiones:

Se realizo un workflow que se ejecuta en tres triggers , pull_request ,push ambos solo a rama main y workflow_dispatch , solamente cuando se hacen cambios en la carpeta api-node execptuando los .md, se uso concurrency a nivel de workflow ya que se requiere aplicar para todo el flujo, en que se cancele cualquier workflow en cola de este mismo si no es en main.
Internamente en el job validar-cambios-node, este tiene un temporizador de 10 min en caso de que tome mas de eso , este se cancela, para facilitar la movilidad de la carpeta en el repositorio se uso defaults con el run de working-directory a ./apps/api-node , de esta manera cualquier step en este caso dos que requerian estar en la carpeta ya lo estarian,se clono e lrepositorio con la version de checkout v5.0.0 , para usar node se uso setup-node v4.4.0 ,se intento usar versiones superiores pero estos tenian conclifctos con composite docker, para cache se uso la version 4.2.4 . Se verifica que los cambios realizados sean en la carpeta package-lock.json en caso de que algo cambie en esa carpeta se realiza nuevamente el cache, en la version de node se coloco el node-version-file, de esta manera se apunta el package.json del proyecto para que este use exactamente la version de node que estamos usando sin escribirlo manualmente.
en los run se usa npm ci porque este es más rápido que npm i

## Respuestas a las preguntas:

1. Cuando se usan ambos el workflow se vuelve invalido, por esa razón si se quiere incluir y excluir se usa paths con patrones ! , el orden es el que indica que patron coincide

2. npm ci es optimo para ejecutarse en integridad continua porque ejecuta la instalación de dependencias desde el package.lock.json, al usar este, no tiene que confirmar árbol de dependencias, instala exactamente lo que se requiere, lo que agiliza todo el proceso de instalación de dependencias

3. Esto se debe a que los cambios que son subidos a main deben de tener su propio commit, y no deben de sobreescribir de ninguna manera a cambios que estan en proceso de ser subidos, se mantiene compeltamente controlado los cambios, y se puede vizualizar claramente todo el proceso.
   En el pr el último commit es el que importa, cancelarlo ahorra minutos. En main cada commit debe llevar su propio reultado, publicar artefactos, desplegar, cancelarlo deja commits sin validar o despliegues a medias
