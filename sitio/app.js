import { $, crear, boton, enfocar } from "./comun.js"; import { CONDICIONES, RUTINAS, claseIMC, crearPersonas, grupoEdad, imc, recomendar } from "./rutinas.js";
const personas = crearPersonas(), num = (x, d = 1) => x.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d }); let notas = RUTINAS.map(() => null), hecho = false;
CONDICIONES.forEach((c, i) => $("condicion").append(new Option(c, i)));
const perfil = () => ({ edad: +$("edad").value, sexo: $("sexo").value, peso: +$("peso").value, estatura: +$("estatura").value, ritmo: +$("ritmo").value, condicion: +$("condicion").value, notas });
function mostrar() {
  const yo = perfil(), { vecinos, prediccion } = recomendar(yo, personas), x = imc(yo); hecho = true; $("salida").hidden = false;
  $("resumen").textContent = `Grupo de edad: ${grupoEdad(yo.edad)}. Índice de masa corporal ${num(x)} (${claseIMC(x)}). Condición: ${CONDICIONES[yo.condicion].toLowerCase()}.`;
  $("rutinas").replaceChildren(...prediccion.slice(0, 5).map(({ rutina: r, indice: i, nota, votos }) => {
    const f = crear("div", { className: "fila notas" }, crear("span", {}, "Su nota")); for (const n of [1, 2, 3, 4, 5]) { const b = boton(String(n), () => { notas[i] = notas[i] === n ? null : n; mostrar(); $("aviso").textContent = `${r.nombre}: ${notas[i] == null ? "nota retirada" : "nota " + n}. ${notas.filter((q) => q != null).length < 2 ? "Con dos notas cambian las personas parecidas." : "La lista ya tiene en cuenta sus notas."}`; document.querySelector(`[data-nota="${i}-${n}"]`)?.focus(); }); b.dataset.nota = `${i}-${n}`; b.setAttribute("aria-label", `Nota ${n} para ${r.nombre}`); b.setAttribute("aria-pressed", notas[i] === n); f.append(b); }
    return crear("li", { className: "caja" }, crear("h3", {}, r.nombre), crear("p", {}, r.detalle), crear("p", { className: "suave" }, `Nota esperada ${num(nota)} de 5, según ${votos} ${votos === 1 ? "persona parecida" : "personas parecidas"}.`), f);
  }));
  $("vecinos").replaceChildren(...vecinos.map(({ persona: p, similitud: s }) => crear("tr", {}, ...[[`Persona ${p.id}`], [num(s, 3), 1], [p.edad, 1], [p.sexo], [num(imc(p)), 1], [p.ritmo, 1], [CONDICIONES[p.condicion]]].map(([t, n]) => crear("td", { className: n ? "n" : "" }, String(t))))));
}
$("perfil").onsubmit = (e) => { e.preventDefault(); mostrar(); $("aviso").textContent = ""; enfocar($("t-salida")); };
$("quitar").onclick = () => { notas = RUTINAS.map(() => null); if (hecho) mostrar(); $("aviso").textContent = "Notas borradas."; };
