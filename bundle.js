/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   buscarPalabra: () => (/* binding */ buscarPalabra),\n/* harmony export */   reemplazarPalabra: () => (/* binding */ reemplazarPalabra)\n/* harmony export */ });\nfunction buscarPalabra(texto, palabra) {\n  if (!palabra.trim()) return {\n    textoMarcado: texto,\n    cantidadTotal: 0,\n    palabrasCompletas: 0,\n    parciales: 0\n  };\n\n  // Coincidencias de palabra completa usando \\b\n  var regexPalabra = new RegExp(\"\\\\b\".concat(palabra, \"\\\\b\"), \"gi\");\n  var coincidenciasPalabra = texto.match(regexPalabra) || [];\n  var palabrasCompletas = coincidenciasPalabra.length;\n\n  // Coincidencias totales (palabra completa + parciales)\n  var regexTotal = new RegExp(\"\".concat(palabra), \"gi\");\n  var coincidenciasTotal = texto.match(regexTotal) || [];\n  var cantidadTotal = coincidenciasTotal.length;\n  var parciales = cantidadTotal - palabrasCompletas;\n\n  // Resaltar todas las coincidencias\n  var textoMarcado = texto.replace(regexTotal, '<span class=\"highlight\">$&</span>');\n  return {\n    textoMarcado: textoMarcado,\n    cantidadTotal: cantidadTotal,\n    palabrasCompletas: palabrasCompletas,\n    parciales: parciales\n  };\n}\nfunction reemplazarPalabra(texto, palabra, reemplazo) {\n  if (!palabra.trim() || !reemplazo) return {\n    textoModificado: texto,\n    cantidadTotal: 0,\n    palabrasCompletas: 0,\n    parciales: 0\n  };\n\n  // Coincidencias totales\n  var regexTotal = new RegExp(\"\".concat(palabra), \"gi\");\n  var coincidenciasTotal = texto.match(regexTotal) || [];\n  var cantidadTotal = coincidenciasTotal.length;\n\n  // Coincidencias de palabra completa\n  var regexPalabra = new RegExp(\"\\\\b\".concat(palabra, \"\\\\b\"), \"gi\");\n  var palabrasCompletas = (texto.match(regexPalabra) || []).length;\n  var parciales = cantidadTotal - palabrasCompletas;\n  var textoModificado = texto.replace(regexTotal, reemplazo);\n  return {\n    textoModificado: textoModificado,\n    cantidadTotal: cantidadTotal,\n    palabrasCompletas: palabrasCompletas,\n    parciales: parciales\n  };\n}\ndocument.addEventListener(\"DOMContentLoaded\", function () {\n  var textInput = document.getElementById(\"textInput\");\n  var searchInput = document.getElementById(\"searchInput\");\n  var replaceInput = document.getElementById(\"replaceInput\");\n  var searchBtn = document.getElementById(\"searchBtn\");\n  var replaceBtn = document.getElementById(\"replaceBtn\");\n  var result = document.getElementById(\"result\");\n  var modifiedResult = document.getElementById(\"modifiedResult\");\n  var counter = document.getElementById(\"counter\");\n  function contarEspacios(texto) {\n    var espacios = texto.match(/ /g);\n    return espacios ? espacios.length : 0;\n  }\n  searchBtn.addEventListener(\"click\", function () {\n    var texto = textInput.value;\n    var palabra = searchInput.value.trim();\n    var totalEspacios = contarEspacios(texto);\n    if (!palabra) {\n      counter.textContent = \"Espacios en el texto: \".concat(totalEspacios);\n      result.innerHTML = texto || \"<em>No hay texto para mostrar.</em>\";\n      return;\n    }\n    var _buscarPalabra = buscarPalabra(texto, palabra),\n      textoMarcado = _buscarPalabra.textoMarcado,\n      cantidadTotal = _buscarPalabra.cantidadTotal,\n      palabrasCompletas = _buscarPalabra.palabrasCompletas,\n      parciales = _buscarPalabra.parciales;\n    if (cantidadTotal === 0) {\n      Swal.fire({\n        icon: \"info\",\n        title: \"Sin coincidencias\",\n        text: \"No se encontraron coincidencias en el texto.\"\n      });\n    }\n    counter.textContent = \"Coincidencias totales: \".concat(cantidadTotal, \" | Palabras completas: \").concat(palabrasCompletas, \" | Parciales: \").concat(parciales, \" | Espacios: \").concat(totalEspacios);\n    result.innerHTML = textoMarcado;\n    modifiedResult.innerHTML = \"<em>Texto modificado aparecerá aquí.</em>\";\n  });\n  replaceBtn.addEventListener(\"click\", function () {\n    var texto = textInput.value;\n    var palabra = searchInput.value.trim();\n    var reemplazo = replaceInput.value;\n    if (!palabra || !reemplazo) {\n      Swal.fire({\n        icon: \"warning\",\n        title: \"Campos incompletos\",\n        text: \"Debes ingresar la palabra, letra o carácter a buscar y la palabra de reemplazo.\"\n      });\n      return;\n    }\n    var _reemplazarPalabra = reemplazarPalabra(texto, palabra, reemplazo),\n      textoModificado = _reemplazarPalabra.textoModificado,\n      cantidadTotal = _reemplazarPalabra.cantidadTotal,\n      palabrasCompletas = _reemplazarPalabra.palabrasCompletas,\n      parciales = _reemplazarPalabra.parciales;\n    if (cantidadTotal === 0) {\n      Swal.fire({\n        icon: \"info\",\n        title: \"Sin coincidencias\",\n        text: \"No se encontraron coincidencias para reemplazar.\"\n      });\n    }\n\n    // Resaltar coincidencias en el texto modificado\n    var _buscarPalabra2 = buscarPalabra(textoModificado, reemplazo),\n      modificadoMarcado = _buscarPalabra2.textoMarcado;\n    modifiedResult.innerHTML = modificadoMarcado;\n    counter.textContent = \"Coincidencias totales: \".concat(cantidadTotal, \" | Palabras completas: \").concat(palabrasCompletas, \" | Parciales: \").concat(parciales, \" | Reemplazos realizados: \").concat(cantidadTotal, \" | Espacios: \").concat(contarEspacios(texto));\n  });\n});\n\n//# sourceURL=webpack://unidad1/./src/index.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/index.js"](0,__webpack_exports__,__webpack_require__);
/******/ 	
/******/ })()
;