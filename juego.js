class Juego extends Phaser.Scene {

constructor(){
    super("Juego");
}

create() {
    // ---------------- PANTALLA ----------------
    this.ancho = this.scale.width;
    this.alto = this.scale.height;

    // ---------------- FONDO ----------------
    this.fondo = this.add.tileSprite(this.ancho / 2, this.alto / 2, this.ancho, this.alto, "fondo");

    // ---------------- ANIMACIÓN ----------------
    // Usamos una condicional para que solo se cree si no existe
    if (!this.anims.exists('fly')) {
        this.anims.create({
            key: 'fly',
            
            frames: this.anims.generateFrameNumbers('conejo', { start: 0, end: 1 }), 
            frameRate: 10,
            repeat: -1 
        });
    }  

    // ---------------- PERSONAJE ----------------
    // Lo llamamos 'bird' para mantener tu lógica,
    this.bird = this.physics.add.sprite(100, this.alto / 2, "conejo");
    this.bird.setScale(1);
    this.bird.play('fly'); // Reproduce la animación
    this.bird.body.gravity.y = 900;

    // Hitbox del personaje
    this.bird.body.setSize(this.bird.width * 0.8 , this.bird.height * 0.8);

    // ---------------- RESTO DE ELEMENTOS ----------------
    this.pipes = this.physics.add.group();

    this.puntos = 0;
    this.textoPuntos = this.add.text(20, 20, "0", {
        fontSize: "40px",
        fill: "#ffffff",
        fontStyle: "bold",
        stroke: "#ffffff",
        strokeThickness: 6
    });

    // Controles
    this.input.on("pointerdown", this.saltar, this);
    this.input.keyboard.on("keydown-SPACE", this.saltar, this);

    // Generador de tubos
    this.time.addEvent({
        delay: 2500,
        callback: this.crearTubos,
        callbackScope: this,
        loop: true
    });

    // Colisiones
    this.physics.add.collider(this.bird, this.pipes, this.gameOver, null, this);

    // Debug (Opcional, quitar al final)
    this.debugGraphics = this.add.graphics();
    this.physics.world.createDebugGraphic();
}

update(){

    this.verificarCaida();
    this.verificarPuntos();
    this.fondo.tilePositionX += 2;

}

// ---------------- SALTO ----------------
saltar(){
    this.bird.setVelocityY(-350);
}

// ---------------- VERIFICAR CAIDA ----------------
verificarCaida(){

    if(this.bird.y > this.alto){
        this.gameOver();
    }

}


// ---------------- CONTAR PUNTOS ----------------
verificarPuntos(){

    this.pipes.getChildren().forEach(pipe=>{

        if(pipe.getData("tipo") == "arriba"){

            if(pipe.x < this.bird.x && !pipe.getData("pasado")){

                pipe.setData("pasado",true);
                this.puntos++;
                this.textoPuntos.setText(this.puntos);
            }
        }
    });
    this.debugGraphics.clear();
    this.physics.world.drawDebug = false;
}

// ---------------- CREAR TUBOS ----------------
crearTubos(){

    let espacio = 200; //Aumenta o disminuye el espacio entre los tubos
    let posicion = Phaser.Math.Between(this.alto * 0.3, this.alto * 0.7);
    

    // tubo arriba
    let arriba = this.pipes.create(this.ancho, posicion-espacio,"pipe");

    arriba.setOrigin(0,1);
    arriba.setScale(1, 1.5); 
    arriba.body.allowGravity = false;
    arriba.setVelocityX(-200);

    arriba.setData("tipo","arriba");
    arriba.setData("pasado",false);


    // Ajusta el tamaño de la colision tubo arriba
    arriba.body.setSize(arriba.width * 0.63, arriba.height);
    arriba.body.setOffset(arriba.width * 0.21, 0);

    // tubo abajo
    let abajo = this.pipes.create(this.ancho,posicion,"pipe");

    abajo.setOrigin(0,0);
    abajo.setScale(1, 1.5);
    abajo.body.allowGravity = false;
    abajo.setVelocityX(-200);

    abajo.setData("tipo","abajo");

    
    // Ajusta el tamaño de la colision tubo abajo
    abajo.body.setSize(abajo.width * 0.63, abajo.height);
    abajo.body.setOffset(abajo.width * 0.21, 20);

    this.pipes.getChildren().forEach(pipe=>{
        if(pipe.x < -100){
            pipe.destroy();
        }
    });
}

// ---------------- GAME OVER ----------------
gameOver(){
        this.scene.start("GameOver",{puntos:this.puntos});
    }
}