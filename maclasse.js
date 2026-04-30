/**
 * j'apprend à créer des classe javascript 
 */

/**
 * comment déclarer une classe?
 * Pour déclarer,
 * 1. je commence par le mot-clé class.
 *  2. je donne un nom à la classe. Le nom de classe doit commencer par une lettre majuscule.
 * 3. je définis les propriétés et les méthode de la classe.
 */


// Ma classe Personne 
class Personne {
    /** 
     * Propriétés de la classe Personne
    * je définis le constructeur de la classe Personne
    * Les propriétées d'une personne sont:
    * -nom
    * -village
    * -année de naissance 
    */
    constructor(nomPersonne, villagePersonne, anneeNaissance) {
        this.nom = nomPersonne;
        this.village = villagePersonne;
        this.annee = anneeNaissance;
    }
    /** */
    // Methode 
    bienvenue(){
        alert("Bienvenue " + this.nom);
    }

  
   calculAge() {
        const anneeActuelle = new Date().getFullYear();
        return anneeActuelle - this.annee;
    }

    age() {
        alert("Vous avez " + this.calculAge() + " ans");
    }


}

// J'utilise la classe personne pour créer une instance (exemplaire) de Personne. Notre personne s'appelle Ali. Il habite à Combani. Il est né en 1999.

let personne1= new Personne("Ali", "Combani", 1999);

// je fais appel à la méthode bienvenue() présente dans la classe Personne 
personne1.bienvenue();
console.log("Personne 1 : ",personne1);
personne1.age();


let personne2= new Personne("Fatima","Chiconi",2014);
console.log("Personne 2 : ",personne2);


//  


class voiture {

   constructor(roue,coteVolant,pedale,boiteDeVitesse,couleur,nombreDePorte,nombreDeSiege) {
        this.roue= roue;
    this.coteVolant= coteVolant;
    this.pedale = pedale;
    this.boiteDeVitesse= boiteDeVitesse;
    this.couleur= couleur;
    this.porte= nombreDePorte;
    this.siege= nombreDeSiege;
    }

    demarrer() {
        alert("VRRROOOUUUMMMMM!!!!!!");
    }

    arreter(){
        alert("KKKKKRRRRR");
    }


    klaxonner(){
        alert("PIPIPIPIPIPIPIPIPIPI");
    }

    allumerFeux(){
        alert("SPLASHHH");
    }

    essuyerGlace(){
        alert("CHCHCHCHCHCH");
    }
}


let Exemplaire1 = new voiture(4,"A droite",3,"Manuel","Rouge",4,5);

console.log("Exemplaire1 : ",Exemplaire1);


let Exemplaire2 = new voiture(4,"A gauche",2,"automatique","bleue",4,5);

console.log("Exemplaire2 : ",Exemplaire2);


let Exemplaire3 = new voiture(4,"A droite",3,"Manuel","Vert,",4,5);

console.log("Exemplaire 3 : ",Exemplaire3);

Exemplaire1.demarrer();