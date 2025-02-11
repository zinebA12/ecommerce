console.log('juste pour tester');
        if(localStorage.getItem('panier')==null){
            var panier = {};
        }else{
            panier = JSON.parse(localStorage.getItem('panier'));
        }
        $(document).on('click', '.ted', function (){
            console.log('ajouter');
            var item_id = this.id.toString();
            console.log(item_id);
            if(panier[item_id]!=undefined){
                quantite = panier[item_id][0]+1;
                panier[item_id][0] = quantite;
                panier[item_id][2] += parseFloat(document.getElementById("prix"+item_id).innerHTML)
            }else{
                quantite = 1;
                prix = parseFloat(document.getElementById("prix"+item_id).innerHTML)
                nom = document.getElementById(item_id).innerHTML;
                panier[item_id] = [quantite,nom, prix];
                
            }
            console.log(panier);
            localStorage.setItem('panier', JSON.stringify(panier));
            document.getElementById("panier").innerHTML ="Panier("+ Object.keys(panier).length+")";
            
        });
        

     function AfficherList(panier) {
    var panierElement = document.getElementById('panier');
    var panierString = "<h5>Voici votre liste</h5>";
    var index = 1;

    for (var x in panier) {
        var itemElement = document.getElementById(x);
        if (itemElement) {
            panierString += index + ". " + itemElement.innerHTML + " - Qte: " + panier[x][0] + "<br>";
            index++;
        }
    }

    // Vérifier si le popover existe déjà
    var popoverInstance = bootstrap.Popover.getInstance(panierElement);
    if (popoverInstance) {
        popoverInstance.dispose(); // Supprimer l'ancien popover
    }
    panierString += "<a href='/checkout' class='btn btn-info'>Checkout</a>" 
    // Mettre à jour l'attribut pour le nouveau contenu
    panierElement.setAttribute("data-bs-toggle", "popover");
    panierElement.setAttribute("data-bs-html", "true");
    panierElement.setAttribute("data-bs-content", panierString);

    // Réinitialiser un nouveau popover
    var newPopover = new bootstrap.Popover(panierElement, {
        html: true,
        sanitize: false,
    });

}