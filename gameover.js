class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }

create(data){

let ancho = this.scale.width;
let alto = this.scale.height;

this.add.image(ancho / 2, alto / 2,"fondoI");

this.add.text(ancho / 2, alto * 0.35,"GAME OVER",{
    fontSize:"40px",
    fill:"#5a0000"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.50,"Puntos: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#000000"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.65,"TOCA PARA REINTENTAR",{
    fontSize:"20px",
    fill:" #000000"
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Juego");
        });
    }
}