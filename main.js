let jsonData;

// Main character class
class Character{
    constructor(pname, health, attackPower, defense, level = 1){
    this.pname = pname;
    this.health;
    this.attackPower;
    this.defense;
    this.level = level;
    }

    loadData(data){
        this.health = data.health;
        this.attackPower = data.attackPower;
        this.defense = data.defense;

    }

    attack(opponent){
        const damage = Math.max(1, this.attackPower - opponent.defense)
        opponent.takeDamage(damage);
        return damage;
    }

    takeDamage(dmgAmount){
        this.health = Math.max(0, this.health - dmgAmount);
    }
    heal(value){
        this.health = Math.min(this.health + value);

    }
    isAlive(){
        return this.health > 0;
    }
}

// write a function that would grab a user'
async function grabData(){
    const res = await fetch('./data.json');
    const data = await res.json();

}
    // access player class specifically by creating variable and calling array "playerClass" 
    const playerClasses = data.playerClasses;
    const elements = []; // this will hold instances in array
    playerClasses.forEach(singleData => {
        const singleElement = new Character(); // create a new instance
        singleElement.loadData(singleData); // load data into the instance
        elements.push(singleElement); // store instance in the array
    });
        
        
// Subclasses
class Player extends Character {

    //create a constructor to get stats from character class
    // extend the Chracter class by including the types of class the player can choose
    constructor(pname, health, attackPower, defense, level){
        super(pname, health, attackPower, defense, level);
        this.class;
        this.skill;
    }
    loadData(data){
        this.class = data.class;
        this.skill = data.skill;
        
    }
    

}
grabData();