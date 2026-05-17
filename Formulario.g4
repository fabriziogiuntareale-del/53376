grammar Formulario;

formulario : FORMULARIO ID LBRACE campo* RBRACE ;
campo      : ID COLON tipo (ASSIGN valor)? SEMI ;
tipo       : TIPO_TEXTO | TIPO_NUMERO | TIPO_BOOLEANO ;
valor      : CADENA | NUMERO | BOOLEANO ;

FORMULARIO    : 'formulario' ;
TIPO_TEXTO    : 'texto' ;
TIPO_NUMERO   : 'numero' ;
TIPO_BOOLEANO : 'booleano' ;
BOOLEANO      : 'verdadero' | 'falso' ;
LBRACE        : '{' ;
RBRACE        : '}' ;
COLON         : ':' ;
ASSIGN        : '=' ;
SEMI          : ';' ;
CADENA        : '"' ~["]* '"' ;
NUMERO        : [0-9]+ ;
ID            : [a-zA-Z]+ ;
WS            : [ \t\r\n]+ -> skip ;