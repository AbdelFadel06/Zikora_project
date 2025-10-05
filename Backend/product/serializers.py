# serializers.py
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']

class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = ['id', 'nom', 'origine', 'bienfaits', 'est_naturel']

class CompositionSerializer(serializers.ModelSerializer):
    ingredient = IngredientSerializer(read_only=True)
    ingredient_id = serializers.PrimaryKeyRelatedField(
        queryset=Ingredient.objects.all(),
        source='ingredient',
        write_only=True
    )

    class Meta:
        model = Composition
        fields = ['id', 'ingredient', 'ingredient_id', 'pourcentage']

class ImageProduitSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImageProduit
        fields = ['id', 'image', 'alt_text', 'ordre']

class CategorieSerializer(serializers.ModelSerializer):
    nombre_produits = serializers.SerializerMethodField()

    class Meta:
        model = Categorie
        fields = ['id', 'nom', 'description', 'image', 'est_active', 'nombre_produits', 'created_at']

    def get_nombre_produits(self, obj):
        return obj.produit_set.count()

class ProduitListSerializer(serializers.ModelSerializer):
    categorie_nom = serializers.CharField(source='categorie.nom', read_only=True)
    moyenne_notes = serializers.SerializerMethodField()
    nombre_avis = serializers.SerializerMethodField()

    class Meta:
        model = Produit
        fields = [
            'id', 'nom', 'categorie', 'categorie_nom', 'type_produit',
            'prix', 'prix_promotion', 'prix_actuel', 'est_en_promotion',
            'image_principale', 'en_stock', 'est_bio', 'est_vegan',
            'sans_paraben', 'sans_sulfates', 'fait_main', 'pourcentage_karite',
            'moyenne_notes', 'nombre_avis', 'created_at'
        ]

    def get_moyenne_notes(self, obj):
        avis_approuves = obj.avis.filter(est_approuve=True)
        if avis_approuves.exists():
            return round(sum(avis.note for avis in avis_approuves) / avis_approuves.count(), 1)
        return 0

    def get_nombre_avis(self, obj):
        return obj.avis.filter(est_approuve=True).count()

class ProduitDetailSerializer(ProduitListSerializer):
    composition = CompositionSerializer(many=True, source='composition_set', read_only=True)
    images_secondaires = ImageProduitSerializer(many=True, read_only=True)
    ingredients_list = serializers.SerializerMethodField()

    class Meta:
        model = Produit
        fields = ProduitListSerializer.Meta.fields + [
            'description_longue', 'quantite_stock', 'sku',
            'composition', 'images_secondaires', 'ingredients_list'
        ]

    def get_ingredients_list(self, obj):
        return [comp.ingredient.nom for comp in obj.composition_set.all()]

class ProduitCreateSerializer(serializers.ModelSerializer):
    composition = CompositionSerializer(many=True, required=False)

    class Meta:
        model = Produit
        fields = [
            'id', 'categorie', 'nom', 'description', 'description_longue',
            'type_produit', 'prix', 'prix_promotion', 'quantite_stock', 'sku',
            'est_bio', 'est_vegan', 'sans_paraben', 'sans_sulfates',
            'fait_main', 'pourcentage_karite', 'image_principale', 'composition'
        ]

    def create(self, validated_data):
        composition_data = validated_data.pop('composition', [])
        produit = Produit.objects.create(**validated_data)

        for comp_data in composition_data:
            Composition.objects.create(produit=produit, **comp_data)

        return produit

    def update(self, instance, validated_data):
        composition_data = validated_data.pop('composition', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if composition_data is not None:
            # Mise à jour de la composition
            instance.composition_set.all().delete()
            for comp_data in composition_data:
                Composition.objects.create(produit=instance, **comp_data)

        return instance


# serializers.py (suite)
class ArticlePanierSerializer(serializers.ModelSerializer):
    produit = ProduitListSerializer(read_only=True)
    produit_id = serializers.PrimaryKeyRelatedField(
        queryset=Produit.objects.all(),
        source='produit',
        write_only=True
    )
    sous_total = serializers.ReadOnlyField()

    class Meta:
        model = ArticlePanier
        fields = ['id', 'produit', 'produit_id', 'quantite', 'sous_total', 'added_at']

class PanierSerializer(serializers.ModelSerializer):
    items = ArticlePanierSerializer(many=True, read_only=True)
    total = serializers.ReadOnlyField()
    nombre_articles = serializers.ReadOnlyField()

    class Meta:
        model = Panier
        fields = ['id', 'utilisateur', 'items', 'total', 'nombre_articles', 'created_at', 'updated_at']

class ArticlePanierCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArticlePanier
        fields = ['produit', 'quantite']

class ArticleCommandeSerializer(serializers.ModelSerializer):
    produit_nom = serializers.CharField(source='produit.nom', read_only=True)
    produit_image = serializers.ImageField(source='produit.image_principale', read_only=True)
    sous_total = serializers.ReadOnlyField()

    class Meta:
        model = ArticleCommande
        fields = ['id', 'produit', 'produit_nom', 'produit_image', 'quantite', 'prix_unitaire', 'sous_total']

class CommandeSerializer(serializers.ModelSerializer):
    articles = ArticleCommandeSerializer(many=True, read_only=True)
    utilisateur_nom = serializers.CharField(source='utilisateur.get_full_name', read_only=True)
    statut_display = serializers.CharField(source='get_statut_display', read_only=True)
    mode_paiement_display = serializers.CharField(source='get_mode_paiement_display', read_only=True)

    class Meta:
        model = Commande
        fields = [
            'id', 'numero_commande', 'utilisateur', 'utilisateur_nom', 'statut', 'statut_display',
            'mode_paiement', 'mode_paiement_display', 'nom_complet', 'email', 'telephone',
            'adresse', 'ville', 'code_postal', 'pays', 'sous_total', 'frais_livraison',
            'total', 'articles', 'created_at', 'updated_at'
        ]
        read_only_fields = ['numero_commande', 'utilisateur', 'sous_total', 'total']

class CommandeCreateSerializer(serializers.ModelSerializer):
    articles_data = serializers.ListField(
        child=serializers.DictField(),
        write_only=True,
        required=True
    )

    class Meta:
        model = Commande
        fields = [
            'mode_paiement', 'nom_complet', 'email', 'telephone',
            'adresse', 'ville', 'code_postal', 'pays', 'articles_data'
        ]

    def create(self, validated_data):
        articles_data = validated_data.pop('articles_data')
        commande = Commande.objects.create(**validated_data)

        # Calcul du sous-total
        sous_total = 0
        for article_data in articles_data:
            produit = Produit.objects.get(id=article_data['produit_id'])
            quantite = article_data['quantite']
            prix_unitaire = produit.prix_actuel

            ArticleCommande.objects.create(
                commande=commande,
                produit=produit,
                quantite=quantite,
                prix_unitaire=prix_unitaire
            )

            sous_total += prix_unitaire * quantite

        # Calcul des totaux
        commande.sous_total = sous_total
        commande.frais_livraison = 2000  # Exemple: 2000 FCFA
        commande.total = sous_total + commande.frais_livraison
        commande.save()

        return commande


# serializers.py (suite)
class AvisSerializer(serializers.ModelSerializer):
    utilisateur_nom = serializers.CharField(source='utilisateur.get_full_name', read_only=True)
    produit_nom = serializers.CharField(source='produit.nom', read_only=True)

    class Meta:
        model = Avis
        fields = [
            'id', 'produit', 'produit_nom', 'utilisateur', 'utilisateur_nom',
            'note', 'commentaire', 'est_approuve', 'created_at'
        ]
        read_only_fields = ['utilisateur', 'est_approuve']

class AvisCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Avis
        fields = ['produit', 'note', 'commentaire']

    def validate(self, data):
        user = self.context['request'].user
        produit = data['produit']

        if Avis.objects.filter(utilisateur=user, produit=produit).exists():
            raise serializers.ValidationError("Vous avez déjà donné votre avis sur ce produit.")

        return data

    def create(self, validated_data):
        validated_data['utilisateur'] = self.context['request'].user
        return super().create(validated_data)

class EngagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Engagement
        fields = ['id', 'titre', 'description', 'icone', 'ordre']



# serializers.py (suite)
class StatistiquesVentesSerializer(serializers.Serializer):
    total_ventes = serializers.DecimalField(max_digits=12, decimal_places=2)
    nombre_commandes = serializers.IntegerField()
    produits_populaires = serializers.ListField(child=serializers.DictField())
    ventes_par_mois = serializers.ListField(child=serializers.DictField())

class ProduitStatsSerializer(serializers.ModelSerializer):
    nombre_ventes = serializers.IntegerField()
    revenu_total = serializers.DecimalField(max_digits=12, decimal_places=2)

    class Meta:
        model = Produit
        fields = ['id', 'nom', 'nombre_ventes', 'revenu_total', 'prix']
