const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const id = document.getElementById("id");
const btnAjout = document.getElementById("btn-ajout");
const liste = document.getElementsByTagName("tbody")[0];

const recherche = document.getElementById("recherche");

const btnPrecedent = document.getElementById("precedent");
const btnSuivant = document.getElementById("suivant");

const page = document.getElementById("page");

//let numero=0;

// TABLEAU QUI VA CONTENIR PLUSIEURS TABLEAUX DE CONTACTS
let tableaux = [[]];

// PAGE ACTUELLE
let pageActuelle = 0;


// blur s'applique a la sortit d un champ
//onblur <- sortie de champ
//onkeyup <- appui de touche du clavier
tel.addEventListener("blur", () => verifTel());
tel.addEventListener("keyup", () => verifTel());

nom.addEventListener("keyup", (e) => {

    if ((e.key >= 'a' && e.key <= 'z') || (e.key >= 'A' && e.key <= 'Z')) {
        nom.style.borderColor = "grey";
    }
    else {
        nom.style.borderColor = "red";
    }

})

function verifTel() {

    //isNaN est un boolen
    if (isNaN(tel.value) == false && tel.value.length == 9) {
        tel.style.borderColor = "grey";
    }
    else {
        tel.style.borderColor = "red";
    }

}

btnAjout.onclick = function () {

    //VERIFIER QUE TOUS LES CHAMPS SONT REMPLIS
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {

        alert('tous les champs sont obligatoires');

    }

    // AJOUT DES ELEMENTS DANS LE TABLEAU
    else {

        //numero++;

        let c = {

            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()

        };

        // si le champs id est vide ,on est en mode ajout
        if (id.value == "") {

            // SI LE TABLEAU ACTUEL CONTIENT 5 CONTACTS
            if (tableaux[pageActuelle].length == 5) {

                // CREATION D'UN NOUVEAU TABLEAU VIDE
                tableaux.push([]);

                // ALLER SUR LE NOUVEAU TABLEAU
                pageActuelle++;

            }

            // AJOUT DU CONTACT DANS LE TABLEAU ACTUEL
            tableaux[pageActuelle].push(c);

        }

        else {

            tableaux[pageActuelle][id.value] = c;

            id.value = "";

            btnAjout.innerText = "Ajouter";

        }

        // Appelle de la fonction lister pour raffraichir le tableau HTML
        lister();

        // VIDER LES CHAMPS
        prenom.value = "";
        nom.value = "";
        tel.value = "";

    }

}

function supprimer(indice) {

    if (confirm("Voulez vous supprimer ce contact")) {

        //splice permet de supprimer un ou des elements a partir de l'indice
        tableaux[pageActuelle].splice(indice, 1);

        lister();

    }

}

function lister() {

    //initialisation du tableau a chaque clic pour (ajouter)
    //sinon tous les elements precedent du tableau vont etre reajoutez
    liste.innerHTML = "";

    // AFFICHAGE DU NUMERO DU TABLEAU ACTUEL
    page.innerText = "Tableau : " + (pageActuelle + 1);

    // RECUPERATION DE LA VALEUR SAISIE DANS LA RECHERCHE
    let valeurRecherche = recherche.value.toLowerCase();

    tableaux[pageActuelle].forEach((element, index) => {

        // CONCATENATION DES DONNEES POUR LA RECHERCHE
        let texte =
            element.prenom.toLowerCase() +
            element.nom.toLowerCase() +
            element.tel.toLowerCase();

        // VERIFIER SI LA RECHERCHE EXISTE DANS LE TEXTE
        if (texte.includes(valeurRecherche)) {

            liste.innerHTML += `

                        <tr>

                            <td>${index + 1}</td>

                            <td>${element.prenom}</td>

                            <td>${element.nom}</td>

                            <td>${element.tel}</td>

                            <td>

                                <button class="btn btn-sm btn-outline-warning"
                                onclick="modifier('${index}')">
                                ✏
                                </button>

                                <button class="btn btn-sm btn-outline-danger"
                                onclick="supprimer('${index}')">
                                ❌
                                </button>

                            </td>

                        </tr> `;
        }

    });

}

function modifier(indice) {

    //ici on fait le remplissage du formulaire apres un clic
    //du boutton modifier sur une ligne (indice) du tableau

    prenom.value = tableaux[pageActuelle][indice].prenom;

    nom.value = tableaux[pageActuelle][indice].nom;

    tel.value = tableaux[pageActuelle][indice].tel;

    id.value = indice;

    //innerText pour changer le texte
    btnAjout.innerText = "Modifier";

}


// RECHERCHE DYNAMIQUE
recherche.addEventListener("keyup", () => {

    lister();

})


// BOUTTON SUIVANT
btnSuivant.onclick = function () {

    // VERIFIER SI ON PEUT PASSER AU TABLEAU SUIVANT
    if (pageActuelle < tableaux.length - 1) {

        pageActuelle++;

        lister();

    }

}


// BOUTTON PRECEDENT
btnPrecedent.onclick = function () {

    // VERIFIER SI ON PEUT REVENIR EN ARRIERE
    if (pageActuelle > 0) {

        pageActuelle--;

        lister();

    }

}


// PREMIER AFFICHAGE
lister();