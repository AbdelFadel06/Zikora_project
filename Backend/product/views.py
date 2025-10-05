# views.py
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q, Count, Avg
from .models import *
from .serializers import *

class CategorieViewSet(viewsets.ModelViewSet):
    queryset = Categorie.objects.filter(est_active=True)
    permission_classes = [AllowAny]

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return CategorieSerializer
        return CategorieSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

    @action(detail=True, methods=['get'])
    def produits(self, request, pk=None):
        categorie = self.get_object()
        produits = categorie.produit_set.filter(en_stock=True)
        serializer = ProduitListSerializer(produits, many=True)
        return Response(serializer.data)

class IngredientViewSet(viewsets.ModelViewSet):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    search_fields = ['nom', 'origine']

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

class ProduitViewSet(viewsets.ModelViewSet):
    queryset = Produit.objects.all()
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['nom', 'description', 'categorie__nom']
    filterset_fields = ['categorie', 'type_produit', 'est_bio', 'est_vegan', 'en_stock']
    ordering_fields = ['prix', 'created_at', 'nom']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return ProduitListSerializer
        elif self.action in ['retrieve', 'compositions']:
            return ProduitDetailSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return ProduitCreateSerializer
        return ProduitListSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

    def get_queryset(self):
        queryset = Produit.objects.all()

        # Filtres supplémentaires
        categorie = self.request.query_params.get('categorie', None)
        type_produit = self.request.query_params.get('type_produit', None)
        en_promotion = self.request.query_params.get('en_promotion', None)
        pourcentage_karite_min = self.request.query_params.get('pourcentage_karite_min', None)

        if categorie:
            queryset = queryset.filter(categorie__nom=categorie)
        if type_produit:
            queryset = queryset.filter(type_produit=type_produit)
        if en_promotion == 'true':
            queryset = queryset.filter(prix_promotion__isnull=False)
        if pourcentage_karite_min:
            queryset = queryset.filter(pourcentage_karite__gte=pourcentage_karite_min)

        return queryset

    @action(detail=True, methods=['get'])
    def compositions(self, request, pk=None):
        produit = self.get_object()
        compositions = produit.composition_set.all()
        serializer = CompositionSerializer(compositions, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def avis(self, request, pk=None):
        produit = self.get_object()
        avis = produit.avis.filter(est_approuve=True)
        serializer = AvisSerializer(avis, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def promotions(self, request):
        produits = Produit.objects.filter(prix_promotion__isnull=False, en_stock=True)
        serializer = ProduitListSerializer(produits, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def nouveautes(self, request):
        produits = Produit.objects.filter(en_stock=True).order_by('-created_at')[:10]
        serializer = ProduitListSerializer(produits, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def bestsellers(self, request):
        # Produits les plus vendus
        produits = Produit.objects.annotate(
            ventes_count=Count('articlecommande')
        ).filter(ventes_count__gt=0, en_stock=True).order_by('-ventes_count')[:10]
        serializer = ProduitListSerializer(produits, many=True)
        return Response(serializer.data)


  # views.py (suite)
class PanierViewSet(viewsets.ModelViewSet):
    serializer_class = PanierSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Panier.objects.filter(utilisateur=self.request.user)

    def get_object(self):
        return Panier.objects.get(utilisateur=self.request.user)

    @action(detail=False, methods=['get', 'post', 'put', 'delete'])
    def mon_panier(self, request):
        panier, created = Panier.objects.get_or_create(utilisateur=request.user)

        if request.method == 'GET':
            serializer = self.get_serializer(panier)
            return Response(serializer.data)

        elif request.method == 'POST':
            # Ajouter un article au panier
            serializer = ArticlePanierCreateSerializer(data=request.data)
            if serializer.is_valid():
                produit = serializer.validated_data['produit']
                quantite = serializer.validated_data['quantite']

                # Vérifier le stock
                if quantite > produit.quantite_stock:
                    return Response(
                        {'error': f'Stock insuffisant. Il reste {produit.quantite_stock} unités.'},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                article, created = ArticlePanier.objects.get_or_create(
                    panier=panier,
                    produit=produit,
                    defaults={'quantite': quantite}
                )

                if not created:
                    article.quantite += quantite
                    if article.quantite > produit.quantite_stock:
                        return Response(
                            {'error': f'Stock insuffisant. Il reste {produit.quantite_stock} unités.'},
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    article.save()

                return Response(ArticlePanierSerializer(article).data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        elif request.method == 'PUT':
            # Vider le panier
            panier.items.all().delete()
            return Response({'message': 'Panier vidé'})

        elif request.method == 'DELETE':
            # Supprimer le panier
            panier.delete()
            return Response({'message': 'Panier supprimé'})

    @action(detail=False, methods=['delete'], url_path='mon_panier/articles/(?P<produit_id>[^/.]+)')
    def supprimer_article(self, request, produit_id=None):
        panier = self.get_object()
        try:
            article = panier.items.get(produit_id=produit_id)
            article.delete()
            return Response({'message': 'Article supprimé du panier'})
        except ArticlePanier.DoesNotExist:
            return Response(
                {'error': 'Article non trouvé dans le panier'},
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=False, methods=['patch'], url_path='mon_panier/articles/(?P<produit_id>[^/.]+)')
    def modifier_quantite(self, request, produit_id=None):
        panier = self.get_object()
        try:
            article = panier.items.get(produit_id=produit_id)
            quantite = request.data.get('quantite')

            if not quantite or int(quantite) <= 0:
                return Response(
                    {'error': 'La quantité doit être supérieure à 0'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if int(quantite) > article.produit.quantite_stock:
                return Response(
                    {'error': f'Stock insuffisant. Il reste {article.produit.quantite_stock} unités.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            article.quantite = int(quantite)
            article.save()

            return Response(ArticlePanierSerializer(article).data)

        except ArticlePanier.DoesNotExist:
            return Response(
                {'error': 'Article non trouvé dans le panier'},
                status=status.HTTP_404_NOT_FOUND
            )



# views.py (suite)
class CommandeViewSet(viewsets.ModelViewSet):
    serializer_class = CommandeSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    ordering_fields = ['created_at', 'total']
    ordering = ['-created_at']

    def get_queryset(self):
        if self.request.user.is_staff:
            return Commande.objects.all()
        return Commande.objects.filter(utilisateur=self.request.user)

    def get_serializer_class(self):
        if self.action == 'create':
            return CommandeCreateSerializer
        return CommandeSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            # Vérifier le panier
            panier = Panier.objects.filter(utilisateur=request.user).first()
            if not panier or not panier.items.exists():
                return Response(
                    {'error': 'Le panier est vide'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Vérifier le stock avant de créer la commande
            for item in panier.items.all():
                if item.quantite > item.produit.quantite_stock:
                    return Response(
                        {'error': f'Stock insuffisant pour {item.produit.nom}. Il reste {item.produit.quantite_stock} unités.'},
                        status=status.HTTP_400_BAD_REQUEST
                    )

            # Préparer les données pour la commande
            commande_data = serializer.validated_data.copy()
            commande_data['utilisateur'] = request.user
            commande_data['numero_commande'] = self.generer_numero_commande()

            # Préparer les articles de la commande
            articles_data = []
            for item in panier.items.all():
                articles_data.append({
                    'produit_id': item.produit.id,
                    'quantite': item.quantite
                })

            commande_data['articles_data'] = articles_data

            # Créer la commande
            commande = Commande.objects.create(**commande_data)

            # Mettre à jour les stocks
            for item in panier.items.all():
                item.produit.quantite_stock -= item.quantite
                if item.produit.quantite_stock <= 0:
                    item.produit.en_stock = False
                item.produit.save()

            # Vider le panier
            panier.items.all().delete()

            return Response(
                CommandeSerializer(commande).data,
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def generer_numero_commande(self):
        import random
        import string
        from datetime import datetime

        date_part = datetime.now().strftime('%Y%m%d')
        random_part = ''.join(random.choices(string.digits, k=6))
        return f"ZK{date_part}{random_part}"

    @action(detail=True, methods=['post'])
    def annuler(self, request, pk=None):
        if not request.user.is_staff:
            return Response(
                {'error': 'Permission refusée'},
                status=status.HTTP_403_FORBIDDEN
            )

        commande = self.get_object()
        if commande.statut in ['livree', 'annulee']:
            return Response(
                {'error': 'Impossible d\'annuler cette commande'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Restaurer les stocks
        for article in commande.articles.all():
            article.produit.quantite_stock += article.quantite
            article.produit.en_stock = True
            article.produit.save()

        commande.statut = 'annulee'
        commande.save()

        return Response({'message': 'Commande annulée'})

    @action(detail=True, methods=['post'])
    def mettre_a_jour_statut(self, request, pk=None):
        if not request.user.is_staff:
            return Response(
                {'error': 'Permission refusée'},
                status=status.HTTP_403_FORBIDDEN
            )

        commande = self.get_object()
        nouveau_statut = request.data.get('statut')

        if nouveau_statut not in dict(Commande.STATUT_COMMANDE):
            return Response(
                {'error': 'Statut invalide'},
                status=status.HTTP_400_BAD_REQUEST
            )

        commande.statut = nouveau_statut
        commande.save()

        return Response({'message': f'Statut mis à jour: {nouveau_statut}'})



# views.py (suite)
class AvisViewSet(viewsets.ModelViewSet):
    queryset = Avis.objects.filter(est_approuve=True)
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['produit', 'note']

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return AvisCreateSerializer
        return AvisSerializer

    def get_permissions(self):
        if self.action in ['create']:
            return [IsAuthenticated()]
        elif self.action in ['update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)

    @action(detail=False, methods=['get'], permission_classes=[IsAdminUser])
    def en_attente_approbation(self, request):
        avis = Avis.objects.filter(est_approuve=False)
        serializer = self.get_serializer(avis, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approuver(self, request, pk=None):
        avis = self.get_object()
        avis.est_approuve = True
        avis.save()
        return Response({'message': 'Avis approuvé'})

class EngagementViewSet(viewsets.ModelViewSet):
    queryset = Engagement.objects.all()
    serializer_class = EngagementSerializer
    permission_classes = [AllowAny]

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

class StatistiquesViewSet(viewsets.ViewSet):
    permission_classes = [IsAdminUser]

    def list(self, request):
        # Statistiques générales
        total_ventes = Commande.objects.filter(statut='livree').aggregate(
            total=models.Sum('total')
        )['total'] or 0

        nombre_commandes = Commande.objects.count()
        nombre_clients = User.objects.filter(is_staff=False).count()
        nombre_produits = Produit.objects.count()

        # Produits les plus vendus
        produits_populaires = Produit.objects.annotate(
            ventes_count=Count('articlecommande')
        ).filter(ventes_count__gt=0).order_by('-ventes_count')[:5]

        produits_serializer = ProduitListSerializer(produits_populaires, many=True)

        data = {
            'total_ventes': total_ventes,
            'nombre_commandes': nombre_commandes,
            'nombre_clients': nombre_clients,
            'nombre_produits': nombre_produits,
            'produits_populaires': produits_serializer.data,
        }

        return Response(data)




# views.py (suite)
from django.contrib.auth import login, logout
from rest_framework import generics
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken

class InscriptionAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = User.objects.create_user(
                username=serializer.validated_data['username'],
                email=serializer.validated_data.get('email', ''),
                password=request.data.get('password'),
                first_name=serializer.validated_data.get('first_name', ''),
                last_name=serializer.validated_data.get('last_name', '')
            )

            # Créer un token pour l'utilisateur
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                'user': UserSerializer(user).data,
                'token': token.key
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ConnexionAPIView(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'user': UserSerializer(user).data,
            'token': token.key
        })

class DeconnexionAPIView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        try:
            request.user.auth_token.delete()
        except:
            pass

        logout(request)
        return Response({'message': 'Déconnexion réussie'})




