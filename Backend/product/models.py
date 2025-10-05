# models.py
from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator

class Categorie(models.Model):
    nom = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to='categories/')
    est_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Catégorie"
        verbose_name_plural = "Catégories"

    def __str__(self):
        return self.nom

class Ingredient(models.Model):
    nom = models.CharField(max_length=100)
    origine = models.CharField(max_length=100, blank=True)  # ex: "Local", "Bio", etc.
    bienfaits = models.TextField(blank=True)
    est_naturel = models.BooleanField(default=True)

    def __str__(self):
        return self.nom

class Produit(models.Model):
    TYPES_PRODUITS = [
        ('beurre', 'Beurre'),
        ('savon', 'Savon'),
        ('creme', 'Crème'),
        ('huile', 'Huile'),
        ('autre', 'Autre'),
    ]

    categorie = models.ForeignKey(Categorie, on_delete=models.CASCADE)
    nom = models.CharField(max_length=200)
    description = models.TextField()
    description_longue = models.TextField(blank=True)
    type_produit = models.CharField(max_length=20, choices=TYPES_PRODUITS)
    prix = models.DecimalField(max_digits=10, decimal_places=2)
    prix_promotion = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    en_stock = models.BooleanField(default=True)
    quantite_stock = models.IntegerField(default=0)
    sku = models.CharField(max_length=50, unique=True)

    # Caractéristiques naturalistes
    est_bio = models.BooleanField(default=True)
    est_vegan = models.BooleanField(default=True)
    sans_paraben = models.BooleanField(default=True)
    sans_sulfates = models.BooleanField(default=True)
    fait_main = models.BooleanField(default=True)

    # Composition
    ingredients = models.ManyToManyField(Ingredient, through='Composition')
    pourcentage_karite = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        default=0
    )

    # Images
    image_principale = models.ImageField(upload_to='produits/')

    # Métadonnées
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Produit"
        verbose_name_plural = "Produits"
        ordering = ['-created_at']

    def __str__(self):
        return self.nom

    @property
    def est_en_promotion(self):
        return self.prix_promotion is not None and self.prix_promotion < self.prix

    @property
    def prix_actuel(self):
        return self.prix_promotion if self.est_en_promotion else self.prix

class Composition(models.Model):
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE)
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    pourcentage = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        help_text="Pourcentage dans la composition"
    )

    class Meta:
        unique_together = ['produit', 'ingredient']

class ImageProduit(models.Model):
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE, related_name='images_produit')
    image = models.ImageField(upload_to='produits/images/')
    alt_text = models.CharField(max_length=200, blank=True)
    ordre = models.IntegerField(default=0)

    class Meta:
        ordering = ['ordre']


class Panier(models.Model):
    utilisateur = models.OneToOneField(User, on_delete=models.CASCADE, related_name='panier')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def total(self):
        return sum(item.sous_total for item in self.items.all())

    @property
    def nombre_articles(self):
        return sum(item.quantite for item in self.items.all())

class ArticlePanier(models.Model):
    panier = models.ForeignKey(Panier, on_delete=models.CASCADE, related_name='items')
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE)
    quantite = models.PositiveIntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['panier', 'produit']

    @property
    def sous_total(self):
        return self.produit.prix_actuel * self.quantite

class Commande(models.Model):
    STATUT_COMMANDE = [
        ('en_attente', 'En attente'),
        ('confirmee', 'Confirmée'),
        ('en_preparation', 'En préparation'),
        ('expediee', 'Expédiée'),
        ('livree', 'Livrée'),
        ('annulee', 'Annulée'),
    ]

    MODES_PAIEMENT = [
        ('carte', 'Carte bancaire'),
        ('mobile', 'Paiement mobile'),
        ('espece', 'Paiement à la livraison'),
    ]

    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE, related_name='commandes')
    numero_commande = models.CharField(max_length=20, unique=True)
    statut = models.CharField(max_length=20, choices=STATUT_COMMANDE, default='en_attente')
    mode_paiement = models.CharField(max_length=20, choices=MODES_PAIEMENT)

    # Informations de livraison
    nom_complet = models.CharField(max_length=200)
    email = models.EmailField()
    telephone = models.CharField(max_length=20)
    adresse = models.TextField()
    ville = models.CharField(max_length=100)
    code_postal = models.CharField(max_length=10)
    pays = models.CharField(max_length=100, default='Sénégal')

    # Totaux
    sous_total = models.DecimalField(max_digits=10, decimal_places=2)
    frais_livraison = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2)

    # Métadonnées
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Commande"
        verbose_name_plural = "Commandes"
        ordering = ['-created_at']

    def __str__(self):
        return f"Commande {self.numero_commande} - {self.utilisateur.username}"

class ArticleCommande(models.Model):
    commande = models.ForeignKey(Commande, on_delete=models.CASCADE, related_name='articles')
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE)
    quantite = models.PositiveIntegerField()
    prix_unitaire = models.DecimalField(max_digits=10, decimal_places=2)

    @property
    def sous_total(self):
        return self.prix_unitaire * self.quantite

    def __str__(self):
        return f"{self.quantite} x {self.produit.nom}"
class Avis(models.Model):
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE, related_name='avis')
    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)
    note = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    commentaire = models.TextField()
    est_approuve = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Avis"
        verbose_name_plural = "Avis"
        unique_together = ['produit', 'utilisateur']

    def __str__(self):
        return f"Avis de {self.utilisateur.username} sur {self.produit.nom}"

class Engagement(models.Model):
    titre = models.CharField(max_length=200)
    description = models.TextField()
    icone = models.CharField(max_length=50, help_text="Classe CSS pour l'icône")
    ordre = models.IntegerField(default=0)

    class Meta:
        ordering = ['ordre']

    def __str__(self):
        return self.titre
