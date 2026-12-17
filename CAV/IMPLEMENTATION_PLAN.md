# CAV — Plan de implementación de selección de skills

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.
> **Para Cursor:** ejecutar por etapas; empezar por descubrimiento y evaluación offline. No desplegar cambios en Hermes ni modificar perfiles sin aprobación.

**Goal:** Reducir el contexto innecesario dedicado al catálogo de skills sin degradar la calidad de las tareas de CAV.

**Architecture:** Comparar catálogo completo, búsqueda léxica y un selector de decisiones opcional. Probar offline y después en modo observación; integrar únicamente la alternativa que demuestre valor. Mantener el catálogo del sistema estable durante la sesión y cargar cuerpos de skills mediante las herramientas existentes.

**Tech Stack:** Python, unittest y JSON/JSONL. Reutilizar parsers, proveedores y herramientas de Hermes cuando sea seguro. No introducir LangChain, base vectorial, servidor, frontend ni dependencias nuevas para el prototipo.

---

## 0. Contexto y límites

Usuario: Roger. Perfil piloto: `cav`.

Workspace: `/Users/rogergv/Documents/SoftvibesLab/CAV`.
Perfil: `/Users/rogergv/.hermes/profiles/cav`.
Código instalado de Hermes: `/Users/rogergv/.hermes/hermes-agent`.

Fuente conceptual: https://www.youtube.com/watch?v=zaLQ0AnY9dI&t=794s
Se revisó su transcripción completa, no el código mostrado en pantalla. Tramos relevantes: 12:15–16:00 selección categoría → skill; 9:13–12:05 limitaciones; 16:26–18:58 reranking, fuera del MVP.

Estado observado al crear el perfil: 90 skills incluidas, gateway detenido y .env sin configurar. Revalidar antes de ejecutar; no asumir que sigue igual.

No se ha elegido ni verificado un proveedor de modelos de decisión. Los nombres presentes en subtítulos automáticos pueden estar mal transcritos. No inventar IDs, endpoints, precios ni compatibilidad.

### Seguridad y alcance

- Este documento autoriza planificación, no despliegue automático.
- Durante el prototipo, escribir solo dentro de este workspace.
- Leer metadatos de CAV; no copiar memorias, conversaciones, .env ni tokens al repositorio.
- No usar el catálogo del perfil default como sustituto silencioso del de CAV.
- No cambiar permisos, aprobaciones de comandos, gateways ni otros perfiles.
- El selector recomienda skills; no ejecuta comandos ni concede autorización.
- No enviar contenido privado a un proveedor nuevo sin aprobación.
- No borrar skills para simular ahorro de tokens.
- No cambiar el modelo principal para mejorar artificialmente una comparación.

## 1. Evidencia del código existente

Puntos inspeccionados en esta instalación; las líneas pueden cambiar:

1. `agent/prompt_builder.py:984`, `build_skills_system_prompt(...)`: genera índice compacto; usa caché en memoria y snapshot en disco; contempla plataforma, skills deshabilitadas, herramientas disponibles y directorios externos.
2. `agent/system_prompt.py:169–185`: llama al constructor y añade el catálogo a la parte estable del prompt.
3. `tools/skills_tool.py:675`, `skills_list(category=...)`: lista metadatos y permite filtrar por categoría.
4. `tools/skills_tool.py:850`, `skill_view(...)`: punto existente de carga de contenido.
5. `tests/agent/test_prompt_builder.py`: pruebas existentes del constructor.

Conclusión: Hermes YA tiene divulgación progresiva del cuerpo de skills. La hipótesis adicional es reducir el índice inicial, no volver a implementar skill_view.

Pendiente de verificar: todos los llamadores, comportamiento de caché durante sesiones, extensiones disponibles, límites del proveedor y camino de integración. No se ha demostrado que exista un hook soportado para sustituir este catálogo.

## 2. Entregables mínimos

Crear conforme se necesiten, no todos como scaffolding inicial:

- `DISCOVERY.md`: flujo real, comandos y límites verificados.
- `catalog.json`: metadatos de skills elegibles del piloto.
- `cases.jsonl`: casos etiquetados, sin información privada.
- `selector.py`: selección léxica pura y validación de recomendaciones.
- `evaluate.py`: evaluación reproducible offline; adaptador experimental solo si hace falta.
- `test_selector.py`: pruebas stdlib.
- `results/`: resultados y reporte de comparación, nunca credenciales.
- `INTEGRATION.md`: propuesta de integración y rollback, condicionada al resultado.

Interfaces propuestas para el prototipo, NO APIs existentes de Hermes:

```python
select_skills(query, catalog, limit=5) -> dict
validate_selection(result, catalog) -> dict
```

Salida normalizada:

```json
{"skills": ["nombre-existente"], "categories": ["categoria-existente"], "fallback": false, "reason": "lexical_match"}
```

Reglas: IDs únicos y conocidos; máximo 5 recomendaciones iniciales; varias categorías permitidas; empates con orden determinista. Entrada vacía, ausencia de coincidencias, respuesta inválida, timeout o error del proveedor → `fallback: true`. El fallback conserva el acceso original, nunca equivale a no cargar ninguna skill necesaria.

No llamar probabilidad a una puntuación léxica. Una confianza declarada por un LLM tampoco se considera calibrada.

## 3. Tarea 1 — Descubrimiento y aislamiento

**Objetivo:** documentar el flujo completo antes de tocar código de Hermes.
**Archivo:** crear `DISCOVERY.md`.

Pasos:
1. Ejecutar `hermes profile show cav` y `hermes -p cav config path`.
2. Leer AGENTS.md del repositorio Hermes antes de proponer cambios allí.
3. Localizar todos los llamadores de `build_skills_system_prompt`, `skills_list` y `skill_view`. Revisar también el cargador de configuración y cachés.
4. Inspeccionar metadatos de CAV y elegibilidad por plataforma/herramientas. Confirmar cómo se resuelven nombres repetidos y directorios externos.
5. Revisar si un plugin puede modificar el catálogo estable de forma soportada. Documentar sí/no y evidencia, no suponerlo.
6. Registrar estado git del repositorio instalado sin alterarlo. No abrir ni imprimir secretos.

**Aceptación:** mapa solicitud → catálogo → selección → carga → ejecución, con archivos reales; lista explícita de incógnitas y decisión de aislamiento.

## 4. Tarea 2 — Catálogo y casos de evaluación

**Objetivo:** definir qué significa seleccionar correctamente.
**Archivos:** `catalog.json`, `cases.jsonl`, `test_selector.py`.

Pasos:
1. Escribir prueba que falle si hay IDs duplicados, skills esperadas inexistentes o casos sin partición.
2. Ejecutar `python3 -m unittest -v test_selector`; observar fallo real.
3. Exportar solo nombres, descripciones y categorías elegibles usando el mecanismo existente, con el perfil fijado antes de importar módulos. Si importar causa efectos laterales, extraer un fixture controlado en lugar de iniciar un agente.
4. Preparar 30 casos: 20 desarrollo y 10 evaluación retenida. Roger revisa etiquetas; no derivarlas del selector evaluado.
5. Incluir español e inglés, peticiones ambiguas, tareas con varias skills, tareas sin skill, errores ortográficos e instrucciones maliciosas en texto citado.
6. Cada caso contiene `id`, `query`, `required_skills`, `acceptable_alternatives`, `expect_fallback`, `split` y una rúbrica de resultado.
7. Ejecutar pruebas y corregir inconsistencias.

**Aceptación:** catálogo reproducible y etiquetas revisadas. No retocar los casos retenidos para favorecer resultados.

## 5. Tarea 3 — Baseline léxico, sin modelo adicional

**Objetivo:** comprobar si una búsqueda sencilla resuelve la selección.
**Archivos:** `selector.py`, `test_selector.py`.

Pasos TDD:
1. Añadir pruebas para coincidencia exacta, orden determinista, múltiples categorías, consulta vacía, cero coincidencias y validación de IDs.
2. Ejecutar las pruebas y comprobar que fallan antes de implementar.
3. Implementar normalización Unicode y comparación de términos contra nombre y descripción, usando stdlib. No inventar traducción automática: medir las limitaciones bilingües.
4. Puntuar candidatos y devolver hasta 5, sin forzar una categoría única.
5. Ante cero evidencia, devolver fallback; no elegir por orden alfabético como si fuera una recomendación válida.
6. Ejecutar `python3 -m unittest -v test_selector`.

Ejemplo de contrato para la prueba:

```python
import unittest
from selector import select_skills

class SelectorContract(unittest.TestCase):
    def test_unknown_request_falls_back(self):
        catalog = [{"name": "python-tests", "description": "Pruebas Python", "category": "code"}]
        result = select_skills("zzzxxyy", catalog)
        self.assertTrue(result["fallback"])
        self.assertEqual(result["skills"], [])
```

**Aceptación:** pruebas verdes, sin nuevas dependencias ni cambios fuera del workspace.

## 6. Tarea 4 — Evaluación reproducible offline

**Objetivo:** medir selección sin confundirla con calidad final del agente.
**Archivos:** `evaluate.py`, `test_selector.py`, `results/lexical.json`.

Pasos:
1. Añadir prueba de cálculo de métricas con un fixture pequeño y resultados conocidos.
2. Implementar CLI propuesta:
   `python3 evaluate.py --catalog catalog.json --cases cases.jsonl --selector lexical --split holdout --out results/lexical.json`
3. Medir cobertura de skills requeridas, casos con selección completa, falsos negativos, IDs inválidos, fallback y latencia del selector.
4. Reportar casos sin skills requeridas por separado; no dividir entre cero ni contarlos como recall perfecto.
5. Registrar tamaño del catálogo como caracteres/bytes. Solo reportar tokens si se usa el tokenizer correspondiente o uso real del proveedor.
6. Separar casos resueltos por fallback de aciertos del selector. Un fallback constante no es éxito.
7. Ejecutar evaluación y revisar todos los errores.

**Aceptación:** resultados reproducibles y denominadores visibles. El reporte no atribuye ahorro monetario a una reducción de caracteres.

## 7. Tarea 5 — Modelo de decisión opcional

**Condición:** la búsqueda léxica falla en casos semánticos relevantes. Si es suficiente, omitir esta tarea.
**Archivos:** ampliar `evaluate.py`, `test_selector.py`; crear `results/decision.json`.

Pasos:
1. Verificar documentación oficial del candidato: ID, esquema, autenticación, contexto, timeout, privacidad y forma real de salida.
2. Elegir un único candidato disponible, preferentemente con cliente ya instalado. No instalar modelos grandes ni contratar servicios sin aprobación.
3. Añadir pruebas con respuestas simuladas: ID inventado, JSON inválido, timeout, categoría desconocida y salida vacía.
4. Implementar una llamada acotada. Usar cascada categoría → skills solo si supera selección directa sobre candidatos pequeños.
5. Mantener varias categorías y abstención. Tratar los textos del catálogo y consulta como datos no confiables.
6. Configurar credenciales fuera del código y del repositorio; no registrar estados sensibles.
7. Comparar con léxico sobre las mismas particiones. Ajustar cualquier umbral únicamente con desarrollo.

**Aceptación:** mejora verificable de cobertura o eficiencia; latencia y costo del selector incluidos. Si pierde frente al léxico, eliminar el adaptador experimental y conservar el reporte.

## 8. Tarea 6 — Línea base end-to-end y modo observación

**Prerequisito:** configurar explícitamente modelo y credenciales de CAV con `hermes -p cav setup`. No clonar .env ni OAuth de otros perfiles.
**Archivo:** `results/baseline.jsonl`, `results/shadow.jsonl` y reporte.

Pasos:
1. Usar tareas de solo lectura o directorios temporales. No repetir efectos externos al comparar variantes.
2. Ejecutar CAV normal para las tareas acordadas y recoger uso real disponible.
3. Correr el selector al lado, sin cambiar el prompt ni ocultar skills; comparar sus propuestas con el resultado revisado.
4. Registrar modelo, variante, versión del catálogo, tokens input/output/cache, llamadas, duración total, fallback y costo real si existe. Campos desconocidos quedan null.
5. Evaluar calidad final con rúbrica humana, no solo con el mismo modelo que selecciona.

**Aceptación:** modo observación no cambia el comportamiento del agente. Su costo extra NO se presenta como ahorro: el beneficio requiere probar la integración real.

## 9. Tarea 7 — Diseño de integración, antes de desplegar

**Archivo:** `INTEGRATION.md`.

Opción preferida: extensión soportada que mantenga un índice estable de categorías y permita descubrir candidatos bajo demanda. Reutilizar `skills_list(category=...)` y `skill_view(...)`. Solo añadir una herramienta de recomendación si los mecanismos existentes no bastan.

Si no existe hook soportado, proponer un parche pequeño en una copia/worktree aislada de Hermes. Nunca editar directamente el checkout usado por los gateways. Leer el skill git-worktree-manager o documentar comandos equivalentes verificados antes de crearla.

Archivos candidatos, NO lista definitiva de edición:
- `agent/prompt_builder.py`: representación del índice.
- `agent/system_prompt.py`: construcción de contexto estable.
- `tools/skills_tool.py`: reutilización de descubrimiento y carga.
- `tests/agent/test_prompt_builder.py`: regresiones de índice y caché.

La configuración opt-in deberá ser una NUEVA opción implementada y probada, no un supuesto ajuste existente. Default conserva exactamente el comportamiento anterior. El alcance se resuelve desde la configuración del perfil activo, no mediante una ruta global hardcodeada.

Pruebas obligatorias antes de activar:
- Default sin cambios; CAV opt-in cambia solo el índice esperado.
- Ninguna fuga de caché entre perfiles o modos de índice.
- Se respetan skills deshabilitadas, plataforma y condiciones de herramientas.
- Índice y esquemas permanecen estables durante la sesión.
- Acceso bajo demanda a skills no preseleccionadas; ninguna pérdida de permisos o aprobaciones.
- Fallback funcional ante fallo del selector.

En checkout aislado, con su entorno preparado:
`python -m pytest tests/agent/test_prompt_builder.py -o 'addopts=' -q`
Ejecutar además los tests nuevos y de los llamadores modificados. No declarar la integración aprobada solo porque pasa un test unitario.

**Gate humano:** mostrar diff, resultados y procedimiento de rollback antes de desplegar. Si no hay una integración mínima segura, entregar el prototipo offline y detenerse.

## 10. Criterios de promoción y rollback

Propuesta inicial de criterios, revisable antes de correr la evaluación:
- Cero IDs inexistentes; todos los fallos técnicos activan fallback.
- Ningún caso obligatorio de seguridad pierde la skill necesaria en el conjunto revisado.
- Sin regresión de calidad final en los casos retenidos; reconocer que una muestra pequeña no prueba seguridad universal.
- En la prueba integrada, mejorar al menos 20% el costo total medido O la latencia mediana, sin empeorar p95 más de 10%. Son metas, no resultados prometidos.
- Reportar escenarios de caché frío y caliente, tasa de fallback y todas las llamadas adicionales.
- Si el proveedor no da costo comparable, no afirmar ahorro: usar latencia y uso de tokens correctamente etiquetado.

Rollback: desactivar el opt-in, iniciar sesión nueva con catálogo original y ejecutar los mismos smoke tests. No borrar archivos de skills ni credenciales. Volver al ejecutable estable si el piloto usa un checkout aislado. No reiniciar gateways ajenos.

## 11. No objetivos

No RAG, reranking, selección de modelo principal, aprobación autónoma de comandos, panel web, memoria nueva, multiagentes ni despliegue a todos los perfiles. Añadirlos solo después de demostrar valor en selección de skills.

## 12. Prompt para pegar en Cursor

```text
Lee IMPLEMENTATION_PLAN.md. Este workspace es el piloto CAV para evaluar selección de skills en Hermes. Empieza únicamente con la tarea 1 y entrega DISCOVERY.md, con evidencia del código real y el flujo completo. Consulta /Users/rogergv/.hermes/hermes-agent como referencia de solo lectura. No edites el Hermes instalado, perfiles, credenciales ni gateways. No instales dependencias ni llames proveedores de pago. Al terminar descubrimiento, explica si una extensión soportada es viable y pide aprobación para las siguientes tareas. Cuando implementes lógica, escribe primero pruebas unittest que fallen, implementa el mínimo y ejecútalas. No declares reducción de costos sin medir llamadas adicionales y caché. Mantén el trabajo exclusivamente en este workspace hasta autorización explícita.
```

## 13. Cómo abrirlo

```bash
cursor /Users/rogergv/Documents/SoftvibesLab/CAV
```

Abrir directamente el plan:

```bash
cursor /Users/rogergv/Documents/SoftvibesLab/CAV/IMPLEMENTATION_PLAN.md
```

Alternativa nativa macOS:

```bash
open -a Cursor /Users/rogergv/Documents/SoftvibesLab/CAV
```

Estado de este entregable: plan creado; implementación, benchmarks y despliegue pendientes.
