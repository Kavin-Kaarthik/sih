from rest_framework import serializers
from .models import Vendor, Offering


class OfferingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Offering
        fields = ['id', 'title', 'price', 'availability']


class VendorSerializer(serializers.ModelSerializer):
    offerings = OfferingSerializer(many=True, read_only=True)

    class Meta:
        model = Vendor
        fields = ['id', 'name', 'description', 'approved', 'offerings']

