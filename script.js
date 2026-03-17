 /* 
VARIAVEIS : o que são?

palavras para criar varaveis: 
const
let
var 


CONST-> 
 */
const idade = 30;

// let quando o valor pode mudar
let nome ="Carlos";

// var forma antiga de declarar variaveis (evitar de usar)
 var cidade = "São Caetano do Sul";

 // Imprimindo os valores 
 /*
 console.log(idade);// imprimi o valor de 30 
 console.log(nome);// imprimi o valor de Carlos
 console.log(cidade);// imprimi o valor Sao caetano do sul
*/

 // alterando valores
 /*
 console.log(nome); // antes alterar o nome  
 nome = "Neymar";
console.log(nome); // depois alterar o nome 

console.log(idade);
idade = 24;
console.log(idade);
*/
/*
let tamanho; // permite criar uma variavel vazia 
const cor; // não permite criar variavel vazia 
*/

// interpolação
console.log(`Meu nome é ${nome}, tenho ${idade} anos de idade.`)
console.log("Juntando nome" + nome + "com idade"+ idade)

// tipos primitivos 

// 1. string (textos em geral)
let mensagem = "Ola Mundo";
console.log(typeof mensagem); // imprimi o tipo de dado

// 2. number (numero : armazena numeros inteiros ou decimais)
let quantidade = 5;   // numero inteiro
let temperatura = 35.6;  // numero q tem decimais (casas depois da virgula)
console.log(typeof quantidade);

// 3. boolean : true e false (verdadeira ou falsa)
let estaChovendo = true;
let temSol= false;
console.log(typeof temSol);

// 4. Underfined -> variavel ainda não recebeu valor 
let pedido;
console.log(typeof pedido);

// 5.  null usado para representar ausencia intencional de valor 
let endereço = null;
console.log(typeof endereço);


// conversão de tipos

// conversão impicita (automatica)
console.log("5"+ 3); // concatenação- 53 (tipo string)
console.log("5"- 3);// 2 (tipo number)

// coneverção explicita (manual)
 

// converção para numeros 
let numero = "42";
console.log(typeof numero);

let numeroConvertido = Number(numero);
console.log(typeof nunberConvertido);

// converter para string
let num = 100;
console.log(typeof num);

let texto = String(num); // convertendo o numero para texto 
console.log(typeof texto);

//converter booleano para numero 
let trueConvertido = Number(true);
console.log(trueConvertido); 

let falseConvertido= Number(false);
console.log(falseConvertido);

//operadores relacionais 
//servem para compara valores 

/*
> maior que 
< menor que 
>= maior ou igual
<= menor ou igual 
== igualdade (ignora o tipo) 
=== igualdade (ele verifica o tipo)
!=  DIFERENTE (ignora o tipo)
!== diferente (verifica o tipo)
*/


//Exemplos 

console.log(10 > 5);   // true      (verdadeiro)
console.log(10 < 5);   // false     (falso) 

// Exemplo 2 
// diferença entre == e ===

console.log(5 == "5");   // ignora o tipo (true)
console.log(5 === "5");   // verifica o tipo (false)


// operadores matematicos 
// são usados para fazer calculos  - como soma, multiplicação, etc


/*
+ soma 
* multiplicação 
/ divisão 
% resto da divisão
** potencia 
*/

// exemplos
let a = 10;
let b = 5;

console.log(a + b);       //soma    ->15
console.log(a - b);       //subtração  -> 50 
console.log(a * b);       // multiplição -> 2 
console.log(a / b);       // divisão -> 10 


//exemplos
// operadores de resto 

console.log(10 % 3);  // retornar o resto = 1


// operador de potencia 
console.log(2 ** 3);  // 2 elevado a 3 = 2 * 2 * 2

