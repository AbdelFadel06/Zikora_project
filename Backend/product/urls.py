# product/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()

# Routes principales
router.register(r'categories', views.CategorieViewSet, basename='categorie')
router.register(r'ingredients', views.IngredientViewSet, basename='ingredient')
router.register(r'produits', views.ProduitViewSet, basename='produit')
router.register(r'engagements', views.EngagementViewSet, basename='engagement')

# Routes panier et commandes
router.register(r'panier', views.PanierViewSet, basename='panier')
router.register(r'commandes', views.CommandeViewSet, basename='commande')

# Routes avis
router.register(r'avis', views.AvisViewSet, basename='avis')

# Routes statistiques (admin seulement)
router.register(r'statistiques', views.StatistiquesViewSet, basename='statistiques')

# URLs personnalisées pour l'authentification
auth_urls = [
    path('inscription/', views.InscriptionAPIView.as_view(), name='inscription'),
    path('connexion/', views.ConnexionAPIView.as_view(), name='connexion'),
    path('deconnexion/', views.DeconnexionAPIView.as_view(), name='deconnexion'),
]

urlpatterns = [
    # Routes API principales
    path('', include(router.urls)),

    # Routes d'authentification
    path('auth/', include(auth_urls)),

    # Routes spéciales pour produits
    path('produits/<int:pk>/compositions/',
         views.ProduitViewSet.as_view({'get': 'compositions'}),
         name='produit-compositions'),
    path('produits/<int:pk>/avis/',
         views.ProduitViewSet.as_view({'get': 'avis'}),
         name='produit-avis'),

    # Routes spéciales panier
    path('panier/mon-panier/',
         views.PanierViewSet.as_view({'get': 'mon_panier', 'post': 'mon_panier', 'put': 'mon_panier', 'delete': 'mon_panier'}),
         name='mon-panier'),
    path('panier/mon-panier/articles/<int:produit_id>/',
         views.PanierViewSet.as_view({'delete': 'supprimer_article', 'patch': 'modifier_quantite'}),
         name='panier-article'),

    # Routes spéciales commandes
    path('commandes/<int:pk>/annuler/',
         views.CommandeViewSet.as_view({'post': 'annuler'}),
         name='commande-annuler'),
    path('commandes/<int:pk>/statut/',
         views.CommandeViewSet.as_view({'post': 'mettre_a_jour_statut'}),
         name='commande-statut'),

    # Routes spéciales avis
    path('avis/en-attente/',
         views.AvisViewSet.as_view({'get': 'en_attente_approbation'}),
         name='avis-en-attente'),
    path('avis/<int:pk>/approuver/',
         views.AvisViewSet.as_view({'post': 'approuver'}),
         name='avis-approuver'),

    # Routes spéciales produits
    path('produits-promotions/',
         views.ProduitViewSet.as_view({'get': 'promotions'}),
         name='produits-promotions'),
    path('produits-nouveautes/',
         views.ProduitViewSet.as_view({'get': 'nouveautes'}),
         name='produits-nouveautes'),
    path('produits-bestsellers/',
         views.ProduitViewSet.as_view({'get': 'bestsellers'}),
         name='produits-bestsellers'),
]

# Ajouter les URLs du router
urlpatterns += router.urls
