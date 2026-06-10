# Referencias externas - como hoy trabajan equipos grandes con IA, review y guardrails

## Objetivo
Tener un respaldo simple para explicar que la propuesta de `SDD + IA` no sale de la nada, sino que sigue patrones que hoy ya usan equipos grandes: especificacion, CI/CD, code review, automatizacion y ownership humano.

## 1. Google Cloud
Referencia:
- https://docs.cloud.google.com/docs/cloud-approach-to-change

Idea clave:
- Google Cloud documenta un enfoque de cambio basado en `design`, `development`, `qualification` y `rollout`.
- El modelo prioriza `CI`, `CD` y seguridad del cambio antes y despues de escribir codigo.

Lectura para direccion:
- Los equipos grandes no improvisan el cambio solo desde el desarrollo.
- Primero estructuran el cambio y luego lo pasan por etapas de validacion.

## 2. GitHub
Referencias:
- https://github.blog/ai-and-ml/generative-ai/code-review-in-the-age-of-ai-why-developers-will-always-own-the-merge-button/
- https://github.blog/ai-and-ml/github-copilot/60-million-copilot-code-reviews-and-counting/

Ideas clave:
- GitHub plantea que, aun con IA, los desarrolladores siguen siendo dueños del merge.
- Recomiendan usar IA para auto-review y mantener `CI gates` como unit tests, secret scanning, CodeQL, dependency checks y linters.
- Tambien muestran que muchas organizaciones ya usan review asistido por IA por defecto en pull requests.

Lectura para direccion:
- La IA acelera el flujo, pero no elimina responsabilidad humana.
- La calidad se sostiene con review, automatizacion y contexto.

## 3. Microsoft / Azure
Referencia:
- https://devblogs.microsoft.com/all-things-azure/agentic-devops-practices-principles-strategic-direction/

Idea clave:
- Microsoft describe el rol humano como `Quality Steward`.
- El code review pasa a enfocarse menos en sintaxis y mas en arquitectura, especificacion, tradeoffs e intencion del cambio.

Lectura para direccion:
- Con IA, el trabajo humano se mueve hacia gobernanza, guardrails y validacion.

## 4. Cloudflare
Referencia:
- https://blog.cloudflare.com/ai-code-review/

Idea clave:
- Cloudflare explica como orquesta review asistido por IA directamente en CI y merge requests.
- Usa revisores especializados para seguridad, performance, calidad, documentacion y cumplimiento de estandares internos.

Lectura para direccion:
- En organizaciones grandes, la IA no entra de forma aislada.
- Se integra al flujo de review, con reglas, especializacion y control.

## Conclusión para OnVacation
Lo razonable no es copiar todo el modelo enterprise.
Lo razonable es adoptar el patron correcto:

- especificacion mas clara,
- guardrails tecnicos y no funcionales,
- code review mas estructurado,
- validacion con evidencia,
- uso de IA dentro de ese marco.

## Recomendacion ejecutiva
Presentarlo como `piloto controlado`:

1. Empezar con pocos cambios reales.
2. Medir claridad, retrabajo, tiempo y regresiones.
3. Ajustar plantillas y guardrails.
4. Escalar solo lo que demuestre valor.
