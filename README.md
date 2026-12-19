# SR ActiveLife, versión web

Sugiere rutinas suaves con filtrado colaborativo. Es una demostración con datos inventados y no es una recomendación médica.

**En línea:** https://cardel-trabajos-de-grado.github.io/C15-activelife-web/

| | |
|---|---|
| Trabajo de grado | Desarrollo de prototipo de sistema de recomendación para rutina de ejercicio cardiovascular |
| Autora | Paola Andrea Lenis Franco |
| Director | Carlos Andrés Delgado Saavedra |
| Universidad y programa | Universidad del Valle, sede Tuluá. Ingeniería de Sistemas |
| Año | 2021 |
| Código original | [Servidor](https://github.com/cardel-trabajos-de-grado/C15-Backend) y [aplicación móvil](https://github.com/cardel-trabajos-de-grado/C15-Frontend-TG) |

## Qué trae

- **Perfil.** Edad, sexo, peso, estatura, ritmo en reposo y condición.
- **Cinco rutinas.** Cada una con la nota que se espera de la persona.
- **Personas parecidas.** La tabla muestra las diez que se usaron y su similitud.

## Cómo funciona

1. Compara el perfil con el de 80 personas inventadas, con la similitud del coseno.
2. Toma las diez más parecidas.
3. Promedia sus notas para cada rutina, con la similitud como peso.
4. Cuando la persona califica dos o más rutinas, la mitad de la similitud sale de las notas en común.

## Diferencias con la aplicación original

- **Datos.** Las personas y las calificaciones se generan con una semilla fija. No hay datos de los participantes del trabajo.
- **Rutinas.** Son diez actividades suaves, sin tiempos ni cargas.
- **Perfil.** No se guarda ni sale del navegador.

## Cómo ejecutarla

```bash
python3 -m http.server -d sitio 8000
```

Las pruebas corren con Node 22: `node --test tests/rutinas.test.js`.

## Licencia

El repositorio original no declara licencia. Los derechos del trabajo son de su autora.
