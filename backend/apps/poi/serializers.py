from rest_framework import serializers
from .models import POI


class POISerializer(serializers.ModelSerializer):
    class Meta:
        model = POI
        fields = ['id', 'name', 'description', 'latitude', 'longitude', 'category', 'facts']

