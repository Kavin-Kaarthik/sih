from rest_framework.routers import DefaultRouter
from .views import PreferenceViewSet, RecommendationViewSet

router = DefaultRouter()
router.register(r'preferences', PreferenceViewSet)
router.register(r'', RecommendationViewSet, basename='recommendation')

urlpatterns = router.urls

