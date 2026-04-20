from rest_framework import viewsets
from .models import Vendor, Offering
from .serializers import VendorSerializer, OfferingSerializer


class VendorViewSet(viewsets.ModelViewSet):
    queryset = Vendor.objects.all().order_by('id')
    serializer_class = VendorSerializer


class OfferingViewSet(viewsets.ModelViewSet):
    queryset = Offering.objects.all().order_by('id')
    serializer_class = OfferingSerializer

