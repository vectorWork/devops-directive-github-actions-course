<!-- Modelo para usar en todas las evidencias -->

# SEC-02

## Link-run:

## Captura:

![Captura1](./secdevops-tasks/evidencias/cap/)

## Decisiones:

action | versión | SHA | cómo verificaste que el SHA corresponde a esa versión
| upload-artifact | v4 | ea165f8d65b6e75b540449e92b4886f43607fa02 | gh api repos/actions/upload-artifact/commits/v4 --jq ".sha"
| download-artifact | v4 | d3f86a106a0bac45b974a628896c90dbdf5c8093 | gh api repos/actions/download-artifacts/commits/v4 --jq ".sha"
| checkout | v4 | 11d5960a326750d5838078e36cf38b85af677262 | gh api repos/actions/checkout/v4 --jq ".sha"
| checkout | v6.0.3 | df4cb1c069e1874edd31b4311f1884172cec0e10 | gh api repos/actions/checkout/commits/v6.0.3 --jq ".sha"
| setup-node | v5.0.0 | a0853c24544627f65ddf259abe73b1d18a591444 | gh api repos/actions/setup-node/commits/v5.0.0 --jq ".sha"

## Respuestas a las preguntas:

1. Porque las versiones siguientes han realizado correcciones ,de bugs, así como también mejoras. La version 4.2.2 también tiene icompatibilidades por deprecación,es decir que esta obsoleta, al existir mejores versiones , es mejor actualizar

2. Todo permiso no declarado serán none

3. Cuando este esta configurado a nivel de repositorio para los fork que soliciten pull_request, es un mínimo de permisos asignados
