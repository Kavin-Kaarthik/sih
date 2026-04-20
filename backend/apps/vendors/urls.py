from rest_framework.routers import DefaultRouter
from .views import VendorViewSet, OfferingViewSet

router = DefaultRouter()
router.register(r'vendors', VendorViewSet, basename='vendor')
router.register(r'offerings', OfferingViewSet, basename='offering')

urlpatterns = router.urls

