import FormularioLexer from "./generated/FormularioLexer.js";
import FormularioParser from "./generated/FormularioParser.js";
import CustomFormularioVisitor from "./CustomFormularioVisitor.js";
import { CharStreams, CommonTokenStream } from "antlr4";
import fs from 'fs';

async function main() {
    const fileName = 'input.txt';
    let input;

    try {
        input = fs.readFileSync(fileName, 'utf8');
        console.log(`--- CÓDIGO FUENTE (${fileName}) ---\n${input}\n`);
    } catch (err) {
        console.error("Error: No se encontró input.txt");
        return;
    }

    const inputStream = CharStreams.fromString(input);
    const lexer = new FormularioLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);

    console.log("TABLA DE LEXEMAS-TOKENS");
    console.log("-------------------------------------------");
    tokenStream.fill();
    tokenStream.tokens.forEach(t => {
        const symName = FormularioLexer.symbolicNames[t.type] || "EOF";
        if (symName !== 'WS' && t.type !== -1) {
            console.log(`${t.text.padEnd(15)} | ${symName}`);
        }
    });
    console.log("-------------------------------------------\n");

    const parser = new FormularioParser(tokenStream);
    const tree = parser.formulario();

    if (parser.syntaxErrorsCount > 0) {
        console.error("\nERROR: La entrada contiene errores sintácticos.");
    } else {
        console.log("Sintaxis válida.");
        
        console.log("\nÁRBOL DE ANÁLISIS SINTÁCTICO:");
        console.log(tree.toStringTree(parser.ruleNames));

        console.log("\n--- EJECUCIÓN DEL INTÉRPRETE ---");
        const visitor = new CustomFormularioVisitor();
        visitor.visit(tree);
    }
}

main();