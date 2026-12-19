export const CONDICIONES = ["Hipertensión", "Enfermedad coronaria", "Arritmia", "Insuficiencia cardiaca", "Enfermedad valvular"];
export const RUTINAS = [
  ["Caminata suave", "Caminar en terreno plano, a un paso que permita conversar."], ["Bicicleta estática", "Pedalear sin resistencia, con la espalda apoyada."], ["Estiramientos sentado", "Estirar brazos, cuello y piernas desde una silla."],
  ["Ejercicio en el agua", "Caminar y mover los brazos en una piscina poco profunda."], ["Taichí", "Movimientos lentos y continuos, de pie."], ["Respiración y movilidad", "Respirar con calma mientras se mueven hombros y tobillos."],
  ["Baile lento", "Seguir una canción tranquila con pasos cortos."], ["Yoga en silla", "Posturas suaves con apoyo."], ["Jardinería ligera", "Regar, podar y sembrar sin levantar peso."], ["Subir un escalón", "Subir y bajar un escalón bajo, con apoyo de la pared."],
].map(([nombre, detalle]) => ({ nombre, detalle }));
export const imc = (p) => p.peso / (p.estatura / 100) ** 2;
export const claseIMC = (x) => (x < 18.5 ? "bajo peso" : x < 25 ? "peso normal" : x < 30 ? "sobrepeso" : "obesidad");
export const grupoEdad = (e) => (e <= 26 ? "juventud" : e <= 59 ? "adultez" : "vejez");

function generador(s) { return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
/** Ochenta personas inventadas. La semilla es fija, así que siempre son las mismas. */
export function crearPersonas(cuantas = 80) {
  const r = generador(2021), entre = (a, b) => Math.round(a + (b - a) * r());
  // Gusto medio por condición en estos datos inventados. No es un criterio médico.
  const base = [[4.4, 3.8, 3.1, 3.6, 3.4, 3.0, 3.7, 3.2, 3.5, 2.9], [4.2, 4.0, 3.3, 3.4, 3.6, 3.5, 3.0, 3.4, 3.2, 2.4], [3.7, 3.3, 3.6, 3.2, 4.2, 4.3, 2.9, 4.0, 3.3, 2.3], [3.2, 2.9, 4.4, 3.0, 3.3, 4.5, 2.5, 4.1, 3.1, 1.9], [3.8, 3.4, 3.9, 3.5, 3.9, 4.0, 2.8, 3.8, 3.4, 2.2]];
  return Array.from({ length: cuantas }, (_, i) => {
    const condicion = i % 5, edad = entre(22, 82), sexo = r() < 0.5 ? "Mujer" : "Hombre", estatura = entre(sexo === "Mujer" ? 150 : 160, sexo === "Mujer" ? 172 : 185), peso = Math.round(entre(20, 35) * (estatura / 100) ** 2), ritmo = entre(58, 98);
    const notas = base[condicion].map((m, j) => { const ajuste = (edad > 59 ? [0, -.2, .4, .1, .3, .2, -.4, .3, 0, -.6][j] : [.1, .2, -.4, 0, -.1, -.2, .5, -.1, 0, .4][j]) + (r() - .5) * 1.6; return r() < 0.35 ? null : Math.max(1, Math.min(5, Math.round(m + ajuste))); });
    return { id: i + 1, edad, sexo, estatura, peso, ritmo, condicion, notas };
  });
}
/** Edad, sexo, índice de masa corporal, ritmo y condición en una escala común. */
export const vector = (p) => [p.edad / 90, p.sexo === "Mujer" ? 0.5 : 0, p.sexo === "Hombre" ? 0.5 : 0, imc(p) / 40, p.ritmo / 120, ...CONDICIONES.map((_, i) => (i === +p.condicion ? 1 : 0))];
export function coseno(a, b) { let s = 0, x = 0, y = 0; for (let i = 0; i < a.length; i++) { s += a[i] * b[i]; x += a[i] ** 2; y += b[i] ** 2; } return x && y ? s / Math.sqrt(x * y) : 0; }
const comunes = (a, b) => a.map((_, i) => i).filter((i) => a[i] != null && b[i] != null);
/** Parecido del perfil. Con dos o más calificaciones, la mitad la ponen las notas en común. */
export function similitud(yo, otra) {
  const perfil = coseno(vector(yo), vector(otra)); if ((yo.notas ?? []).filter((n) => n != null).length < 2) return perfil;
  const c = comunes(yo.notas, otra.notas); return (perfil + (c.length ? coseno(c.map((i) => yo.notas[i]), c.map((i) => otra.notas[i])) : 0)) / 2;
}
/** Filtrado colaborativo entre usuarios: promedio de las notas de los vecinos, con la similitud como peso. */
export function recomendar(yo, personas, k = 10) {
  const vecinos = personas.map((persona) => ({ persona, similitud: similitud(yo, persona) })).sort((a, b) => b.similitud - a.similitud).slice(0, k);
  const prediccion = RUTINAS.map((rutina, i) => { const v = vecinos.filter((x) => x.persona.notas[i] != null), t = v.reduce((s, x) => s + x.similitud, 0); return { rutina, indice: i, nota: t ? v.reduce((s, x) => s + x.similitud * x.persona.notas[i], 0) / t : null, votos: v.length }; });
  return { vecinos, prediccion: prediccion.filter((p) => p.nota != null).sort((a, b) => b.nota - a.nota) };
}
