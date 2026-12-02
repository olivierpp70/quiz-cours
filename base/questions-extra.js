window.LEVELS[0].questions.push(
['Représentants et villes','Affiche le numéro, le nom et la ville des représentants.','SELECT NUMEREPR, NOMEREPR, VILLREPR FROM representant'],
['Produits à petit stock','Affiche la référence, la désignation et le stock des produits ayant moins de 10 en stock.','SELECT REFEPROD, DESIPROD, QTESPROD FROM produit WHERE QTESPROD < 10'],
['Produits et prix','Affiche la désignation et le prix HT des produits dont le prix est compris entre 100 et 1000 inclus.','SELECT DESIPROD, PUHTPROD FROM produit WHERE PUHTPROD BETWEEN 100 AND 1000'],
['Clients de Nice triés',"Affiche le numéro et le nom des clients de Nice, triés par nom croissant.","SELECT NUMECLIE, NOMECLIE FROM client WHERE VILLCLIE = 'Nice' ORDER BY NOMECLIE"],
['Factures et dates','Affiche le numéro, la date et le numéro du client des factures du 1er janvier 2019.','SELECT NUMEFACT, DATEFACT, NUMECLIE FROM facture WHERE DATEFACT = \'2019-01-01\''],
['Représentant Dupont',"Affiche le nom et la ville des clients suivis par le représentant dont le nom est Dupont.","SELECT client.NOMECLIE, client.VILLCLIE FROM client INNER JOIN representant ON client.NUMEREPR = representant.NUMEREPR WHERE representant.NOMEREPR = 'Dupont'"],
['Factures et noms','Affiche le numéro et la date de chaque facture puis le nom du client correspondant.','SELECT facture.NUMEFACT, facture.DATEFACT, client.NOMECLIE FROM facture INNER JOIN client ON facture.NUMECLIE = client.NUMECLIE'],
['Lignes facturées',"Affiche le numéro de facture, la référence et la quantité facturée pour l'article '10001'.","SELECT NUMEFACT, REFEPROD, QTEFURER FROM facturer WHERE REFEPROD = '10001'"],
['Produits facturés','Affiche le numéro de facture puis la désignation du produit pour chaque ligne facturée.','SELECT facturer.NUMEFACT, produit.DESIPROD FROM facturer INNER JOIN produit ON facturer.REFEPROD = produit.REFEPROD'],
['Produits par prix','Affiche la référence et le prix HT des produits, triés par prix croissant.','SELECT REFEPROD, PUHTPROD FROM produit ORDER BY PUHTPROD']
);
window.LEVELS[1].questions.push(
['Agences et coordonnées','Affiche le code, la ville et le téléphone de toutes les agences.','SELECT CodeAgence, Ville, telephone FROM agence'],
['Intérimaires et civilité','Affiche la civilité, le nom et le prénom de chaque intérimaire.','SELECT Civilite, Nom, Prenom FROM interimaire'],
['Agence et intérimaires','Affiche le nom de l’intérimaire, le code et la ville de son agence.','SELECT interimaire.Nom, agence.CodeAgence, agence.Ville FROM interimaire INNER JOIN agence ON interimaire.CodeAgence = agence.CodeAgence'],
['Habiter à Vannes',"Affiche le nom, le prénom et la ville des intérimaires habitant à Vannes.","SELECT Nom, Prenom, Ville FROM interimaire WHERE Ville = 'Vannes'"],
['Agences et secteur',"Affiche le code, la ville et le secteur de l'agence de Rennes.","SELECT CodeAgence, Ville, DescriptifSecteur FROM agence WHERE Ville = 'Rennes'"],
['Prénoms débutant par J',"Affiche le nom et le prénom des intérimaires dont le prénom commence par J.","SELECT Nom, Prenom FROM interimaire WHERE Prenom LIKE 'J%'"],
['Toutes les agences','Affiche le code de toutes les agences puis le nom de leurs intérimaires. Conserve les agences sans intérimaire : le nom sera NULL.','SELECT agence.CodeAgence, interimaire.Nom FROM agence LEFT JOIN interimaire ON agence.CodeAgence = interimaire.CodeAgence'],
['Agences sans intérimaire','Affiche le code et la ville des agences qui ne sont rattachées à aucun intérimaire.','SELECT agence.CodeAgence, agence.Ville FROM agence LEFT JOIN interimaire ON agence.CodeAgence = interimaire.CodeAgence WHERE interimaire.NumInt IS NULL'],
['Femmes à Brest',"Affiche le nom, le prénom et la ville des intérimaires de civilité 'Madame' qui habitent à Brest.","SELECT Nom, Prenom, Ville FROM interimaire WHERE Civilite = 'Madame' AND Ville = 'Brest'"],
['Naissance après 1990',"Affiche le nom, le prénom et la date de naissance des intérimaires nés à partir du 1er janvier 1990 inclus.","SELECT Nom, Prenom, DateNaiss FROM interimaire WHERE DateNaiss >= '1990-01-01'"]
);
window.LEVELS[2].questions.push(
['Fiches navires','Affiche le nom, le type et l’année de construction de tous les navires.','SELECT nom, type, annee_construction FROM navires'],
['Navires et équipage complet','Affiche le nom du navire, puis le nom et le grade de son membre d’équipage.','SELECT navires.nom, equipages.nom, equipages.grade FROM navires INNER JOIN equipages ON navires.id = equipages.navire_id'],
['Missions et dates','Affiche le nom du navire, la description et la date de début de ses missions.','SELECT navires.nom, missions.description, missions.date_debut FROM navires INNER JOIN missions ON navires.id = missions.navire_id'],
['Toutes les missions d’un navire','Affiche le nom et le type de chaque navire puis la description de ses missions. Conserve les navires sans mission, avec une description NULL.','SELECT navires.nom, navires.type, missions.description FROM navires LEFT JOIN missions ON navires.id = missions.navire_id'],
['Navires sans mission','Affiche le nom et le type des navires sans mission.','SELECT navires.nom, navires.type FROM navires LEFT JOIN missions ON navires.id = missions.navire_id WHERE missions.id IS NULL'],
['Navires et maintenances','Affiche tous les noms de navires puis la description et la date de maintenance, même pour un navire sans maintenance.','SELECT navires.nom, maintenance.description, maintenance.date FROM navires LEFT JOIN maintenance ON navires.id = maintenance.navire_id'],
['Navires, missions et équipage','Affiche le nom du navire, la description de la mission et le nom du membre d’équipage associé pour chaque combinaison liée au même navire.','SELECT navires.nom, missions.description, equipages.nom FROM navires INNER JOIN missions ON navires.id = missions.navire_id INNER JOIN equipages ON navires.id = equipages.navire_id'],
['Frégates en mission',"Affiche le nom du navire, son type et la description de sa mission pour les navires de type Frégate.","SELECT navires.nom, navires.type, missions.description FROM navires INNER JOIN missions ON navires.id = missions.navire_id WHERE navires.type = 'Frégate'"],
['Petits tonnages','Affiche le nom et le tonnage des navires de 3600 à 7000 tonnes inclus.','SELECT nom, tonnage FROM navires WHERE tonnage BETWEEN 3600 AND 7000'],
['Navires et missions en cours','Affiche le nom du navire, la description et la date de début des missions sans date de fin.','SELECT navires.nom, missions.description, missions.date_debut FROM navires INNER JOIN missions ON navires.id = missions.navire_id WHERE missions.date_fin IS NULL']
);
window.LEVELS.push({name:'Niveau 4 · Bibliothèque',base:'biblio',questions:[
['Les adhérents','Affiche le numéro, le nom et le prénom de tous les adhérents.','SELECT num, nom, prenom FROM adherent'],
['Les livres','Affiche le numéro, le titre et le prix de tous les livres.','SELECT num, titre, prix FROM livre'],
['Adhérents à Paris',"Affiche le nom, le prénom et la ville des adhérents qui habitent à Paris.","SELECT nom, prenom, adrVille FROM adherent WHERE adrVille = 'Paris'"],
['Adresses mail manquantes','Affiche le nom et le prénom des adhérents dont l’adresse mail est NULL.','SELECT nom, prenom FROM adherent WHERE mel IS NULL'],
['Livres à prix modéré','Affiche le titre et le prix des livres dont le prix est inférieur ou égal à 10.','SELECT titre, prix FROM livre WHERE prix <= 10'],
['Auteurs et nationalité','Affiche le nom, le prénom et la nationalité des auteurs triés par nom croissant.','SELECT nom, prenom, nationalite FROM auteur ORDER BY nom'],
['Livre et auteur','Affiche le titre de chaque livre, puis le nom et le prénom de son auteur.','SELECT livre.titre, auteur.nom, auteur.prenom FROM livre INNER JOIN auteur ON livre.numAuteur = auteur.num'],
['Livre et genre','Affiche le titre de chaque livre puis le libellé de son genre.','SELECT livre.titre, genre.libelle FROM livre INNER JOIN genre ON livre.numGenre = genre.num'],
['Prêts et adhérents','Affiche la date de chaque prêt puis le nom et le prénom de l’adhérent correspondant.','SELECT pret.datePret, adherent.nom, adherent.prenom FROM pret INNER JOIN adherent ON pret.numAdherent = adherent.num'],
['Prêts et livres','Affiche la date de prêt puis le titre du livre correspondant à chaque prêt.','SELECT pret.datePret, livre.titre FROM pret INNER JOIN livre ON pret.numLivre = livre.num'],
['Tous les adhérents et leurs prêts','Affiche le nom et le prénom de tous les adhérents puis la date de leurs prêts. Conserve les adhérents sans prêt, avec une date NULL.','SELECT adherent.nom, adherent.prenom, pret.datePret FROM adherent LEFT JOIN pret ON adherent.num = pret.numAdherent'],
['Adhérents sans prêt','Affiche le nom et le prénom des adhérents qui n’ont aucun prêt.','SELECT adherent.nom, adherent.prenom FROM adherent LEFT JOIN pret ON adherent.num = pret.numAdherent WHERE pret.numAdherent IS NULL'],
['Auteurs et leurs livres','Affiche le nom de tous les auteurs puis le titre de leurs livres. Conserve les auteurs sans livre, avec un titre NULL.','SELECT auteur.nom, livre.titre FROM auteur LEFT JOIN livre ON auteur.num = livre.numAuteur'],
['Chemin adhérent vers livre','Pour chaque prêt, affiche le nom de l’adhérent, le titre du livre et la date du prêt.','SELECT adherent.nom, livre.titre, pret.datePret FROM adherent INNER JOIN pret ON adherent.num = pret.numAdherent INNER JOIN livre ON pret.numLivre = livre.num'],
['Chemin livre vers auteur et genre','Affiche le titre de chaque livre, le nom de son auteur et le libellé de son genre.','SELECT livre.titre, auteur.nom, genre.libelle FROM livre INNER JOIN auteur ON livre.numAuteur = auteur.num INNER JOIN genre ON livre.numGenre = genre.num']
]});
