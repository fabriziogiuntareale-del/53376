import FormularioListener from "./generated/FormularioListener.js";

export class CustomFormularioListener extends FormularioListener {

    enterStat(ctx) {
        console.log(`Se detectó una: ${ctx.constructor.name}`);
    }

}