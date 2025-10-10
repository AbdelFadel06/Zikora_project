from django.contrib import admin
from .models import Categorie,  Commande, Composition, ImageProduit, Ingredient, Panier, Produit, ArticleCommande, ArticlePanier, Avis, Engagement


admin.site.register(Categorie);
admin.site.register(Composition);
admin.site.register(Commande);
admin.site.register(Produit);
admin.site.register(Panier);
admin.site.register(Ingredient);
admin.site.register(ImageProduit);
admin.site.register(ArticleCommande);
admin.site.register(ArticlePanier);
admin.site.register(Avis);
admin.site.register(Engagement);
