from rest_framework import serializers
from .models import Preference, Recommendation


class PreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Preference
        fields = ['id', 'user', 'likes_history', 'likes_culture', 'likes_food']


class RecommendationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Recommendation
        fields = ['id', 'user', 'title', 'reason']

