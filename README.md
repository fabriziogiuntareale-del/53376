# Analizador de Lenguaje "Formulario" - UTN FRM (Legajo 53376)

Este proyecto implementa un analizador léxico, sintáctico e intérprete para un lenguaje específico definido en notación EBNF, utilizando ANTLR4 y JavaScript sobre Node.js. El desarrollo sigue los lineamientos de la Guía de Estudio de la asignatura.

## Instalación

### 1. Clonar el repositorio
Para obtener una copia local del proyecto, ejecutá el siguiente comando en tu terminal:
```
git clone https://github.com/FAFAFITA/53376.git
```

### 2. Navegar al directorio
Accedé a la carpeta donde se encuentran los archivos fuente del proyecto:
```
cd 53376
```

### 3. Instalar las dependencias
Descargá el entorno de ejecución de ANTLR4 para JavaScript necesario para que el proyecto funcione:
```
npm install
```

## Instrucciones de Uso

### 1. Preparar la entrada
El analizador procesa el código fuente desde el archivo input.txt. Aseguráte de que este archivo exista en la raíz del proyecto. El lenguaje requiere que el código defina un formulario con un identificador, envuelto en llaves { ... }, y que la declaración de cada campo termine en punto y coma. Ejemplo:
```
formulario RegistroBasico {
usuario: texto = "admin";
contrasena: texto;
recordar: booleano = verdadero;
}
```

### 2. Ejecutar el proyecto
Para iniciar el proceso de análisis e interpretación, ejecutá el comando configurado en el package.json:
```
npm start
```

## Tareas realizadas por el analizador

De acuerdo a la consigna y las pautas de trabajo, el programa realiza lo siguiente:

1. Análisis Léxico y Sintáctico: Valida el código fuente e informa si la entrada es correcta. En caso de error, detalla la línea y la causa del problema.
2. Tabla de Lexemas-Tokens: Genera una visualización en consola con cada lexema reconocido y su respectivo token (ej. ID, NUMERO, CADENA, BOOLEANO).
3. Árbol de Análisis Sintáctico: Construye y muestra la estructura jerárquica del código en formato de texto (Parse Tree).
4. Interpretación: Muestra en la salida el código fuente en lenguaje JavaScript y lo ejecuta como lo haría un intérprete básico utilizando un patrón Visitor.

## Estructura del repositorio

* Formulario.g4: Definición de la gramática (Lexer y Parser) basada en la EBNF asignada.
* index.js: Punto de entrada que coordina el flujo de datos entre el Lexer, Parser y el archivo de entrada.
* CustomFormularioVisitor.js: Clase que hereda de FormularioVisitor para implementar la lógica de interpretación y traducción a JavaScript.
* input.txt: Archivo principal de entrada con el código fuente a analizar.
* Archivos de prueba: Ejemplos requeridos para casos de éxito y falla (input_correcto_1.txt, input_correcto_2.txt, input_incorrecto_1.txt, input_incorrecto_2.txt).