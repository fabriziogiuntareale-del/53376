// Generated from c:/Users/FafaG/OneDrive/Escritorio/SSL/ssl-antlr-calculator/Formulario.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import FormularioListener from './FormularioListener.js';
import FormularioVisitor from './FormularioVisitor.js';

const serializedATN = [4,1,14,33,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,1,0,1,0,
1,0,1,0,5,0,13,8,0,10,0,12,0,16,9,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,3,1,25,8,
1,1,1,1,1,1,2,1,2,1,3,1,3,1,3,0,0,4,0,2,4,6,0,2,1,0,2,4,2,0,5,5,11,12,30,
0,8,1,0,0,0,2,19,1,0,0,0,4,28,1,0,0,0,6,30,1,0,0,0,8,9,5,1,0,0,9,10,5,13,
0,0,10,14,5,6,0,0,11,13,3,2,1,0,12,11,1,0,0,0,13,16,1,0,0,0,14,12,1,0,0,
0,14,15,1,0,0,0,15,17,1,0,0,0,16,14,1,0,0,0,17,18,5,7,0,0,18,1,1,0,0,0,19,
20,5,13,0,0,20,21,5,8,0,0,21,24,3,4,2,0,22,23,5,9,0,0,23,25,3,6,3,0,24,22,
1,0,0,0,24,25,1,0,0,0,25,26,1,0,0,0,26,27,5,10,0,0,27,3,1,0,0,0,28,29,7,
0,0,0,29,5,1,0,0,0,30,31,7,1,0,0,31,7,1,0,0,0,2,14,24];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class FormularioParser extends antlr4.Parser {

    static grammarFileName = "Formulario.g4";
    static literalNames = [ null, "'formulario'", "'texto'", "'numero'", 
                            "'booleano'", null, "'{'", "'}'", "':'", "'='", 
                            "';'" ];
    static symbolicNames = [ null, "FORMULARIO", "TIPO_TEXTO", "TIPO_NUMERO", 
                             "TIPO_BOOLEANO", "BOOLEANO", "LBRACE", "RBRACE", 
                             "COLON", "ASSIGN", "SEMI", "CADENA", "NUMERO", 
                             "ID", "WS" ];
    static ruleNames = [ "formulario", "campo", "tipo", "valor" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = FormularioParser.ruleNames;
        this.literalNames = FormularioParser.literalNames;
        this.symbolicNames = FormularioParser.symbolicNames;
    }



	formulario() {
	    let localctx = new FormularioContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, FormularioParser.RULE_formulario);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 8;
	        this.match(FormularioParser.FORMULARIO);
	        this.state = 9;
	        this.match(FormularioParser.ID);
	        this.state = 10;
	        this.match(FormularioParser.LBRACE);
	        this.state = 14;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===13) {
	            this.state = 11;
	            this.campo();
	            this.state = 16;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 17;
	        this.match(FormularioParser.RBRACE);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	campo() {
	    let localctx = new CampoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, FormularioParser.RULE_campo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 19;
	        this.match(FormularioParser.ID);
	        this.state = 20;
	        this.match(FormularioParser.COLON);
	        this.state = 21;
	        this.tipo();
	        this.state = 24;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===9) {
	            this.state = 22;
	            this.match(FormularioParser.ASSIGN);
	            this.state = 23;
	            this.valor();
	        }

	        this.state = 26;
	        this.match(FormularioParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo() {
	    let localctx = new TipoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, FormularioParser.RULE_tipo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 28;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 28) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	valor() {
	    let localctx = new ValorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, FormularioParser.RULE_valor);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 30;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 6176) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

FormularioParser.EOF = antlr4.Token.EOF;
FormularioParser.FORMULARIO = 1;
FormularioParser.TIPO_TEXTO = 2;
FormularioParser.TIPO_NUMERO = 3;
FormularioParser.TIPO_BOOLEANO = 4;
FormularioParser.BOOLEANO = 5;
FormularioParser.LBRACE = 6;
FormularioParser.RBRACE = 7;
FormularioParser.COLON = 8;
FormularioParser.ASSIGN = 9;
FormularioParser.SEMI = 10;
FormularioParser.CADENA = 11;
FormularioParser.NUMERO = 12;
FormularioParser.ID = 13;
FormularioParser.WS = 14;

FormularioParser.RULE_formulario = 0;
FormularioParser.RULE_campo = 1;
FormularioParser.RULE_tipo = 2;
FormularioParser.RULE_valor = 3;

class FormularioContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_formulario;
    }

	FORMULARIO() {
	    return this.getToken(FormularioParser.FORMULARIO, 0);
	};

	ID() {
	    return this.getToken(FormularioParser.ID, 0);
	};

	LBRACE() {
	    return this.getToken(FormularioParser.LBRACE, 0);
	};

	RBRACE() {
	    return this.getToken(FormularioParser.RBRACE, 0);
	};

	campo = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(CampoContext);
	    } else {
	        return this.getTypedRuleContext(CampoContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterFormulario(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitFormulario(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitFormulario(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CampoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_campo;
    }

	ID() {
	    return this.getToken(FormularioParser.ID, 0);
	};

	COLON() {
	    return this.getToken(FormularioParser.COLON, 0);
	};

	tipo() {
	    return this.getTypedRuleContext(TipoContext,0);
	};

	SEMI() {
	    return this.getToken(FormularioParser.SEMI, 0);
	};

	ASSIGN() {
	    return this.getToken(FormularioParser.ASSIGN, 0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterCampo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitCampo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitCampo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TipoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_tipo;
    }

	TIPO_TEXTO() {
	    return this.getToken(FormularioParser.TIPO_TEXTO, 0);
	};

	TIPO_NUMERO() {
	    return this.getToken(FormularioParser.TIPO_NUMERO, 0);
	};

	TIPO_BOOLEANO() {
	    return this.getToken(FormularioParser.TIPO_BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterTipo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitTipo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitTipo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_valor;
    }

	CADENA() {
	    return this.getToken(FormularioParser.CADENA, 0);
	};

	NUMERO() {
	    return this.getToken(FormularioParser.NUMERO, 0);
	};

	BOOLEANO() {
	    return this.getToken(FormularioParser.BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterValor(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitValor(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitValor(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




FormularioParser.FormularioContext = FormularioContext; 
FormularioParser.CampoContext = CampoContext; 
FormularioParser.TipoContext = TipoContext; 
FormularioParser.ValorContext = ValorContext; 
