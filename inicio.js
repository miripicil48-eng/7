class Inicio extends Phaser.Scene {
    constructor() {
        super("Inicio");
    }

    preload() {
        this.load.image("fondo", "fondo.jpeg");
        this.load.image("fondoI", "FondoI.jpeg");
        this.load.image("boton", "boton.png");
        this.load.image("bird","personaje.png");
        this.load.image("pipe","tube.png");


        // Corregido el typo de frameHeight
        this.load.spritesheet("conejo", "personaje.png", {
            frameWidth: 64,
            frameHeight: 64 
        });
    }

    create() {
        const ancho = this.scale.width;
        const alto = this.scale.height;

        // Fondo
        this.add.image(ancho / 2, alto / 2, "fondoI");

        // Texto centrado para que no estorbe al botón
        this.add.text(ancho / 2, alto * 0.17, "Bunny Flip", {
            fontSize: "40px",
            fill: "#cf0072",
            fontStyle: "bold"
        }).setOrigin(0.5);

        // Botón con ajustes de profundidad e interactividad clara
        let boton = this.add.image(ancho / 2, alto / 2 - 120, "boton");
        
        boton.setInteractive({ useHandCursor: true }); // Muestra la manita del ratón
        boton.setDepth(1); // Lo ponemos por delante del fondo

        boton.on("pointerdown", () => {
            console.log("¡Botón presionado!"); // Para confirmar en la consola (F12)
            this.scene.start("Juego");
        });

        // Efecto visual para confirmar que detecta el mouse
        boton.on("pointerover", () => boton.setTint(0xcccccc));
        boton.on("pointerout", () => boton.clearTint());
    }
}