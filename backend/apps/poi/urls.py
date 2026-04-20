from rest_framework.routers import DefaultRouter
from .views import POIViewSet

router = DefaultRouter()
router.register(r'', POIViewSet, basename='poi')

urlpatterns = router.urls

