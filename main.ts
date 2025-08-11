// EJERCICIO 1: Clase CabeceraPagina
class CabeceraPagina {
    private titulo: string;
    private color: string;
    private fuente: string;
    private alineacion: string;

    constructor() {
        this.titulo = "";
        this.color = "";
        this.fuente = "";
        this.alineacion = "";
    }

    // Primer método: obtener título, color y fuente
    obtenerPropiedades(titulo: string, color: string, fuente: string): void {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }

    // Segundo método: establecer alineación del título
    establecerAlineacion(alineacion: 'centrado' | 'derecha' | 'izquierda'): void {
        this.alineacion = alineacion;
    }

    // Tercer método: imprimir todas las propiedades
    imprimirPropiedades(): void {
        console.log("=== PROPIEDADES DE LA CABECERA ===");
        console.log(`Título: ${this.titulo}`);
        console.log(`Color: ${this.color}`);
        console.log(`Fuente: ${this.fuente}`);
        console.log(`Alineación: ${this.alineacion}`);
    }
}

// EJERCICIO 2: Clase Calculadora
class Calculadora {

    sumar(a: number, b: number): number {
        return a + b;
    }

    restar(a: number, b: number): number {
        return a - b;
    }

    multiplicar(a: number, b: number): number {
        return a * b;
    }

    dividir(a: number, b: number): number {
        if (b === 0) {
            throw new Error("No se puede dividir entre cero");
        }
        return a / b;
    }

    potencia(base: number, exponente: number): number {
        return Math.pow(base, exponente);
    }

    factorial(n: number): number {
        if (n < 0) {
            throw new Error("El factorial no está definido para números negativos");
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        let resultado = 1;
        for (let i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    }
}


// EJERCICIO 3: Clase Canción
class Cancion {
    private titulo: string;
    private genero: string;
    private _autor: string; // Atributo privado

    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
        this._autor = "";
    }

    // Getter para autor
    get autor(): string {
        return this._autor;
    }

    // Setter para autor
    set autor(autor: string) {
        this._autor = autor;
    }

    // Método para mostrar datos de la canción
    mostrarDatos(): void {
        console.log("=== DATOS DE LA CANCIÓN ===");
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this._autor}`);
    }
}


// EJERCICIO 4: Clase Cuenta

class Cuenta {
    private nombre: string;
    private cantidad: number;
    private tipoCuenta: string;
    private numeroCuenta: string;

    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }

    depositar(): void {
        if (this.cantidad < 5.00) {
            console.log("El valor a depositar debe ser mayor a $5.00");
        } else {
            console.log(`Se ha depositado correctamente $${this.cantidad.toFixed(2)}`);
        }
    }

    retirar(valor: number): void {
        if (valor < 5.00) {
            console.log("El valor a retirar debe ser mayor a $5.00");
            return;
        }

        if (this.cantidad === 0) {
            console.log("No hay nada en la cuenta");
            return;
        }

        if (valor > this.cantidad) {
            console.log("No hay suficiente saldo en la cuenta");
            return;
        }

        this.cantidad -= valor;
        console.log(`Ha retirado $${valor.toFixed(2)}. Le quedan $${this.cantidad.toFixed(2)} en su cuenta`);
    }

    mostrarDatos(): void {
        console.log("=== DATOS DE LA CUENTA ===");
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
        console.log(`Número de cuenta: ${this.numeroCuenta}`);
    }
}

// EJERCICIO 5: Clase abstracta Persona y clase Empleado

abstract class Persona {
    protected nombre: string;
    protected apellido: string;
    protected direccion: string;
    protected telefono: string;
    protected edad: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
    }

    esMayorDeEdad(): void {
        if (this.edad >= 18) {
            console.log(`${this.nombre} ${this.apellido} es mayor de edad`);
        } else {
            console.log(`${this.nombre} ${this.apellido} es menor de edad`);
        }
    }

    // Método abstracto que debe ser implementado por las clases hijas
    abstract mostrarDatosPersonales(): void;
}

class Empleado extends Persona {
    private sueldo: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
        super(nombre, apellido, direccion, telefono, edad);
        this.sueldo = 0;
    }

    cargarSueldo(sueldo: number): void {
        this.sueldo = sueldo;
        console.log(`Sueldo cargado: $${sueldo.toFixed(2)}`);
    }

    imprimirSueldo(): void {
        console.log(`Sueldo actual: $${this.sueldo.toFixed(2)}`);
    }

    // Implementación del método abstracto
    mostrarDatosPersonales(): void {
        console.log("=== DATOS PERSONALES DEL EMPLEADO ===");
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Apellido: ${this.apellido}`);
        console.log(`Dirección: ${this.direccion}`);
        console.log(`Teléfono: ${this.telefono}`);
        console.log(`Edad: ${this.edad}`);
    }
}

// EJEMPLOS DE USO
console.log("📄  EJERCICIO 1 - CABECERA PÁGINA");
const cabecera = new CabeceraPagina();
cabecera.obtenerPropiedades("Mi Página Web", "Azul", "Arial");
cabecera.establecerAlineacion("centrado");
cabecera.imprimirPropiedades();

console.log("\n➕ EJERCICIO 2 - CALCULADORA");
const calc = new Calculadora();
console.log("Suma 5 + 3:", calc.sumar(5, 3));
console.log("Resta 10 - 4:", calc.restar(10, 4));
console.log("Multiplicación 6 * 7:", calc.multiplicar(6, 7));
console.log("División 15 / 3:", calc.dividir(15, 3));
console.log("Potencia 2^4:", calc.potencia(2, 4));
console.log("Factorial de 5:", calc.factorial(5));

console.log("\n🎵 EJERCICIO 3 - CANCIÓN");
const cancion = new Cancion("Bohemian Rhapsody", "Rock");
cancion.autor = "Queen";
cancion.mostrarDatos();
console.log("Autor obtenido con getter:", cancion.autor);

console.log("\n💰 EJERCICIO 4 - CUENTA");
const cuenta = new Cuenta("Juan Pérez", 100.00, "Ahorro", "12345678");
cuenta.mostrarDatos();
cuenta.depositar();
cuenta.retirar(30.00);
cuenta.retirar(80.00); // Esto debería mostrar que no hay suficiente saldo

console.log("\n🧑‍💼 EJERCICIO 5 - PERSONA/EMPLEADO");
const empleado = new Empleado("María", "González", "Calle 123", "555-0123", 25);
empleado.mostrarDatosPersonales();
empleado.esMayorDeEdad();
empleado.cargarSueldo(1500.00);
empleado.imprimirSueldo();